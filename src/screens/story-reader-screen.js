import { getStory } from "../data/stories.js";
import { getChapterScene, BACKDROP_PATHS } from "../data/story-scenes.js";
import { getHero } from "../data/heroes.js";
import { gameAudio } from "../audio.js";
import { gameTts } from "../tts.js";
import { drawHeroSprite, loadSpriteImage, preloadSprites } from "../sprites.js";
import { updateProfile } from "../storage.js";
import { launchConfettiShower, launchFlyingStar } from "../effects.js";

function esc(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function shuffle(arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const SCENE_THEMES = {
  garden: { skyA: "#7dd3fc", skyB: "#e0f2fe", ground: "#4ade80" },
  meadow: { skyA: "#60a5fa", skyB: "#dbeafe", ground: "#86efac" },
  sea: { skyA: "#38bdf8", skyB: "#bae6fd", ground: "#0284c7" },
  desert: { skyA: "#fdba74", skyB: "#fef3c7", ground: "#f59e0b" },
  castle: { skyA: "#a78bfa", skyB: "#ede9fe", ground: "#94a3b8" },
  night: { skyA: "#1e1b4b", skyB: "#312e81", ground: "#334155" },
  space: { skyA: "#0f172a", skyB: "#1e293b", ground: "#cbd5e1" }
};

export function renderStoryReaderScreen(rootEl, ctx, storyId) {
  const profile = ctx.getActiveProfile();
  if (!profile) { ctx.goHome(); return () => {}; }
  const story = getStory(storyId);
  const hero = getHero(profile.heroId);
  const theme = SCENE_THEMES[story.scene] || SCENE_THEMES.meadow;

  // Preload all backdrops & cast sprites used across every chapter of this story
  const storyAssets = new Set();
  for (let i = 0; i < story.pages.length; i++) {
    const sc = getChapterScene(story.id, i, story.pages.length);
    if (BACKDROP_PATHS[sc.bg]) storyAssets.add(BACKDROP_PATHS[sc.bg]);
    for (const c of sc.cast || []) {
      if (c.sprite) storyAssets.add(c.sprite);
    }
  }
  preloadSprites([...storyAssets]);

  gameAudio.playBgm("./assets/music/nursery.mp3");

  const savedBookmark = Number(profile.storyProgress?.[story.id] || 0);
  let pageIdx = Number.isFinite(savedBookmark) && savedBookmark >= 0 && savedBookmark < story.pages.length ? savedBookmark : 0;
  let quizIdx = 0;
  let rafId = null;
  let completed = false;
  let autoPlay = false;
  let autoPlayTimer = null;
  let lastSceneKey = "";
  let sceneChangedAt = performance.now();

  function saveBookmark(idx) {
    updateProfile(profile.id, (p) => {
      if (!p.storyProgress) p.storyProgress = {};
      if (idx >= story.pages.length) delete p.storyProgress[story.id];
      else p.storyProgress[story.id] = idx;
    });
    ctx.refreshState();
  }

  function clearAutoTimer() {
    if (autoPlayTimer) {
      clearTimeout(autoPlayTimer);
      autoPlayTimer = null;
    }
  }

  function render({ speak = true } = {}) {
    const state = ctx.getState();
    const prof = ctx.getActiveProfile();
    const inQuiz = pageIdx >= story.pages.length;

    rootEl.innerHTML = `
      <div class="hud-bar">
        <div class="hud-group">
          <button type="button" class="btn btn-sm" id="btnBackLib">◀ Library</button>
          <span class="hud-title">${story.icon} ${esc(story.title.toUpperCase())}</span>
        </div>
        <div class="hud-group">
          <span class="hud-pill hud-star-pill" id="hudStarCounter">★ ${prof.totalStars}</span>
          <button type="button" class="btn btn-icon" id="btnVoice">${state.settings.voiceEnabled !== false ? "🗣️ON" : "🗣️OFF"}</button>
          <button type="button" class="btn btn-icon" id="btnSfx">${state.settings.sfxMuted ? "🔇" : "🔊"}</button>
          <button type="button" class="btn btn-icon" id="btnBgm">${state.settings.bgmEnabled ? "🎵ON" : "🎵OFF"}</button>
        </div>
      </div>

      <div class="pixel-panel chase-arena-wrap">
        <canvas id="storyCanvas" class="story-stage-canvas" width="800" height="360"></canvas>
      </div>

      <div class="pixel-panel" style="padding:16px;margin-bottom:10px;" id="storyBody"></div>
    `;

    rootEl.querySelector("#btnBackLib")?.addEventListener("click", () => { clearAutoTimer(); autoPlay = false; gameTts.stop(); gameAudio.playBack(); ctx.goLibrary(); });
    rootEl.querySelector("#btnVoice")?.addEventListener("click", () => {
      ctx.toggleVoice();
      const b = rootEl.querySelector("#btnVoice");
      if (b) b.textContent = ctx.getState().settings.voiceEnabled !== false ? "🗣️ON" : "🗣️OFF";
    });
    rootEl.querySelector("#btnSfx")?.addEventListener("click", () => {
      ctx.toggleSfx();
      const b = rootEl.querySelector("#btnSfx");
      if (b) b.textContent = ctx.getState().settings.sfxMuted ? "🔇" : "🔊";
    });
    rootEl.querySelector("#btnBgm")?.addEventListener("click", () => {
      ctx.toggleBgm("./assets/music/nursery.mp3");
      const b = rootEl.querySelector("#btnBgm");
      if (b) b.textContent = ctx.getState().settings.bgmEnabled ? "🎵ON" : "🎵OFF";
    });

    const body = rootEl.querySelector("#storyBody");
    if (!inQuiz) {
      const p = story.pages[pageIdx];
      const pct = Math.round(((pageIdx + 1) / story.pages.length) * 100);
      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <h2 style="font-family:var(--font-mono);margin:0;font-size:clamp(15px,2.8vw,18px);">Chapter ${pageIdx + 1}/${story.pages.length}: ${esc(p.heading)}</h2>
          <div class="hud-group" style="gap:6px;">
            <select id="selChapterJump" class="pixel-input" style="padding:4px 6px;font-size:12px;max-width:165px;" title="Jump to Chapter">
              ${story.pages.map((pg, idx) => `<option value="${idx}"${idx === pageIdx ? " selected" : ""}>Ch.${idx + 1}: ${esc(pg.heading.slice(0, 20))}</option>`).join("")}
            </select>
            <button type="button" class="btn btn-gold btn-sm" id="btnReadAloud">🔊 Read Aloud</button>
            <button type="button" class="btn btn-sm${autoPlay ? " btn-primary" : ""}" id="btnAutoPlay" title="Auto-read and turn pages">${autoPlay ? "⏸ Pause Auto" : "▶ Auto-Play"}</button>
          </div>
        </div>
        <div style="width:100%;height:7px;background:#e2e8f0;border:2px solid #1b2a4a;border-radius:99px;overflow:hidden;margin-bottom:10px;">
          <div style="width:${pct}%;height:100%;background:var(--teal);transition:width 0.25s ease;"></div>
        </div>
        <p style="font-size:clamp(15px,2.8vw,18px);line-height:1.7;margin:8px 0 16px;color:var(--ink);white-space:pre-line;">${esc(p.text)}</p>
        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn" id="btnPrevPage" ${pageIdx === 0 ? "disabled" : ""}>◀ Previous</button>
          <button type="button" class="btn btn-primary" id="btnNextPage" style="font-size:15px;">
            ${pageIdx === story.pages.length - 1 ? "✨ Story Quest Quiz ▶" : "Next Chapter ▶"}
          </button>
        </div>
      `;
      const speakCurrent = (force = false) => {
        clearAutoTimer();
        gameTts.speak(`Chapter ${pageIdx + 1}: ${p.heading}. ${p.text}`, {
          force,
          onDone: () => {
            if (!autoPlay) return;
            autoPlayTimer = setTimeout(() => {
              if (!autoPlay) return;
              if (pageIdx < story.pages.length - 1) {
                pageIdx++;
                saveBookmark(pageIdx);
                render({ speak: true });
              } else {
                autoPlay = false;
                render({ speak: false });
              }
            }, 850);
          }
        });
      };
      body.querySelector("#selChapterJump").addEventListener("change", (e) => {
        clearAutoTimer();
        gameAudio.playClick();
        pageIdx = Number(e.target.value);
        saveBookmark(pageIdx);
        render({ speak: true });
      });
      body.querySelector("#btnReadAloud").addEventListener("click", () => { gameAudio.playClick(); speakCurrent(true); });
      body.querySelector("#btnAutoPlay").addEventListener("click", () => {
        gameAudio.playClick();
        autoPlay = !autoPlay;
        if (!autoPlay) {
          clearAutoTimer();
          gameTts.stop();
          render({ speak: false });
        } else {
          render({ speak: true });
        }
      });
      body.querySelector("#btnPrevPage").addEventListener("click", () => {
        if (pageIdx > 0) { clearAutoTimer(); gameAudio.playClick(); pageIdx--; saveBookmark(pageIdx); render({ speak: true }); }
      });
      body.querySelector("#btnNextPage").addEventListener("click", () => {
        clearAutoTimer(); gameAudio.playClick(); pageIdx++; saveBookmark(pageIdx); render({ speak: true });
      });
      if (speak) {
        if (autoPlay) speakCurrent(true);
        else speakCurrent(false);
      }
    } else {
      const qObj = story.quiz[quizIdx];
      const choices = shuffle([qObj.a, ...qObj.wrong]);
      body.innerHTML = `
        <div style="text-align:center;">
          <div style="font-family:var(--font-mono);font-size:13px;color:var(--teal-dark);font-weight:900;margin-bottom:6px;">
            ✨ STORY QUEST QUESTION ${quizIdx + 1} / ${story.quiz.length}
          </div>
          <div style="font-family:var(--font-mono);font-size:clamp(16px,3vw,20px);font-weight:900;margin-bottom:12px;">
            ${esc(qObj.q)}
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;max-width:600px;margin:0 auto;">
            ${choices
              .map((c) => `<button type="button" class="btn btn-gold" data-ans="${esc(c)}" style="justify-content:center;padding:12px;font-size:14.5px;font-weight:900;">${esc(c)}</button>`)
              .join("")}
          </div>
        </div>
      `;
      if (speak) gameTts.speak(qObj.q);
      body.querySelectorAll("[data-ans]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.ans === qObj.a) {
            gameAudio.playKeyHit(quizIdx + 1);
            if (quizIdx + 1 < story.quiz.length) {
              quizIdx++;
              render({ speak: true });
            } else {
              finishStory();
            }
          } else {
            gameAudio.playKeyMiss();
            btn.style.background = "var(--coral)";
            btn.style.color = "#fff";
            gameTts.speak("Not quite! Try another choice!");
          }
        });
      });
    }
  }

  function finishStory() {
    if (completed) return;
    completed = true;
    gameAudio.playLevelComplete();
    launchConfettiShower(50);

    let alreadyDone = false;
    updateProfile(profile.id, (p) => {
      if (!p.completedStoryIds) p.completedStoryIds = [];
      if (!p.badges) p.badges = [];
      alreadyDone = p.completedStoryIds.includes(story.id);
      if (!alreadyDone) {
        p.completedStoryIds.push(story.id);
        if (!p.badges.includes(story.badge)) p.badges.push(story.badge);
      }
    });
    ctx.refreshState();

    const starCounter = rootEl.querySelector("#hudStarCounter");
    const c = rootEl.querySelector("#storyCanvas");
    if (c && starCounter && !alreadyDone) {
      const cr = c.getBoundingClientRect(), sr = starCounter.getBoundingClientRect();
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          launchFlyingStar(cr.left + cr.width * 0.5, cr.top + cr.height * 0.5, sr.left + sr.width / 2, sr.top + sr.height / 2, () => {
            starCounter.textContent = `★ ${ctx.getActiveProfile()?.totalStars ?? 0}`;
          });
        }, i * 160);
      }
    }

    gameTts.speak(`Hooray! You finished ${story.title} and earned the ${story.badge} badge!`);
    const modalRoot = document.getElementById("modalRoot");
    modalRoot.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card" style="text-align:center;">
          <h2 style="font-family:var(--font-mono);color:var(--teal-dark);margin:0 0 6px;">★★★ STORY COMPLETE! ★★★</h2>
          <div style="font-size:40px;margin:6px 0;">${story.icon}</div>
          <p style="font-size:15px;font-weight:800;margin:0 0 6px;">${esc(story.title)}</p>
          <div class="pixel-panel-soft" style="padding:10px;font-family:var(--font-mono);font-size:14px;font-weight:900;margin-bottom:12px;">
            BADGE UNLOCKED: ${esc(story.badge)} ${alreadyDone ? "(Already Earned!)" : "· +3 ★ STARS!"}
          </div>
          <div class="modal-actions" style="justify-content:center;">
            <button type="button" class="btn btn-primary" id="btnBackToShelf" style="font-size:15px;">📚 Back to Library</button>
          </div>
        </div>
      </div>
    `;
    const backBtn = modalRoot.querySelector("#btnBackToShelf");
    const closeAndReturn = () => {
      gameAudio.playClick();
      modalRoot.innerHTML = "";
      ctx.goLibrary();
    };
    backBtn?.addEventListener("click", closeAndReturn);
    setTimeout(() => backBtn?.focus(), 60);
  }

  function drawAtmosphereFx(gctx, fx, W, H, groundY, t) {
    if (!fx) return;
    gctx.save();
    if (fx === "snow") {
      gctx.fillStyle = "rgba(255, 255, 255, 0.9)";
      for (let i = 0; i < 40; i++) {
        const sx = ((i * 73 + t * (22 + (i % 4) * 8) + Math.sin(t * 2 + i) * 14) % (W + 20)) - 10;
        const sy = ((i * 41 + t * (34 + (i % 5) * 9)) % (H + 10)) - 5;
        const sz = 2 + (i % 3);
        gctx.fillRect(Math.round(sx), Math.round(sy), sz, sz);
      }
    } else if (fx === "rain" || fx === "lightning") {
      gctx.strokeStyle = "rgba(186, 230, 253, 0.65)";
      gctx.lineWidth = 2;
      for (let i = 0; i < 38; i++) {
        const rx = ((i * 59 - t * 145) % (W + 40) + W + 40) % (W + 40) - 20;
        const ry = ((i * 37 + t * 270) % (H + 30)) - 15;
        gctx.beginPath();
        gctx.moveTo(rx, ry);
        gctx.lineTo(rx - 6, ry + 14);
        gctx.stroke();
      }
      if (fx === "lightning" && Math.sin(t * 2.1) > 0.96) {
        gctx.fillStyle = "rgba(255, 255, 255, 0.35)";
        gctx.fillRect(0, 0, W, H);
      }
    } else if (fx === "rainbow") {
      const colors = ["rgba(239,68,68,0.45)", "rgba(249,115,22,0.45)", "rgba(234,179,8,0.45)", "rgba(34,197,94,0.45)", "rgba(59,130,246,0.45)", "rgba(168,85,247,0.45)"];
      colors.forEach((col, i) => {
        gctx.strokeStyle = col;
        gctx.lineWidth = 6;
        gctx.beginPath();
        gctx.arc(W * 0.52, groundY + 42, 220 - i * 7, Math.PI * 1.08, Math.PI * 1.92);
        gctx.stroke();
      });
    } else if (fx === "stars" || fx === "star_glow") {
      for (let i = 0; i < 28; i++) {
        const alpha = 0.35 + 0.65 * Math.abs(Math.sin(t * 2.4 + i * 1.3));
        gctx.fillStyle = `rgba(254, 240, 138, ${alpha.toFixed(2)})`;
        const x = (i * 97 + 23) % W;
        const y = (i * 31 + 12) % Math.floor(groundY * 0.62);
        gctx.fillRect(x, y, 3, 3);
      }
      if (fx === "star_glow") {
        const sx = W * 0.58, sy = 38;
        const pulse = 22 + Math.sin(t * 3.2) * 6;
        const grad = gctx.createRadialGradient(sx, sy, 2, sx, sy, pulse * 2.2);
        grad.addColorStop(0, "rgba(254, 249, 195, 0.95)");
        grad.addColorStop(0.4, "rgba(253, 224, 71, 0.35)");
        grad.addColorStop(1, "rgba(253, 224, 71, 0)");
        gctx.fillStyle = grad;
        gctx.beginPath();
        gctx.arc(sx, sy, pulse * 2.2, 0, Math.PI * 2);
        gctx.fill();
        gctx.fillStyle = "#fef9c3";
        gctx.fillRect(sx - 2, sy - 14, 4, 28);
        gctx.fillRect(sx - 14, sy - 2, 28, 4);
      }
    } else if (fx === "sunbeams" || fx === "divine_rays") {
      const alpha = fx === "divine_rays" ? 0.22 : 0.14;
      gctx.fillStyle = `rgba(254, 243, 199, ${alpha})`;
      for (let i = 0; i < 5; i++) {
        const bx = 110 + i * 165 + Math.sin(t * 0.7 + i) * 18;
        gctx.beginPath();
        gctx.moveTo(bx - 18, 0);
        gctx.lineTo(bx + 28, 0);
        gctx.lineTo(bx + 96, groundY + 24);
        gctx.lineTo(bx + 12, groundY + 24);
        gctx.closePath();
        gctx.fill();
      }
    } else if (fx === "clouds") {
      gctx.fillStyle = "rgba(255, 255, 255, 0.38)";
      for (let i = 0; i < 5; i++) {
        const cx = ((i * 195 + t * (10 + (i % 3) * 4)) % (W + 140)) - 70;
        const cy = 26 + (i % 3) * 24;
        gctx.fillRect(Math.round(cx), cy, 56, 12);
        gctx.fillRect(Math.round(cx + 12), cy - 8, 32, 10);
      }
    } else if (fx === "waves" || fx === "ocean_swells") {
      gctx.strokeStyle = "rgba(224, 242, 254, 0.55)";
      gctx.lineWidth = 3;
      for (let r = 0; r < 3; r++) {
        const wy = groundY - 4 + r * 12;
        gctx.beginPath();
        for (let x = 0; x <= W; x += 24) {
          const y = wy + Math.sin(x * 0.04 + t * (3.2 + r * 0.6) + r) * 4;
          if (x === 0) gctx.moveTo(x, y);
          else gctx.lineTo(x, y);
        }
        gctx.stroke();
      }
    } else if (fx === "fireflies") {
      for (let i = 0; i < 18; i++) {
        const fxX = (i * 61 + Math.sin(t * 1.4 + i) * 26 + W) % W;
        const fxY = groundY - 20 - ((i * 29) % 115) + Math.cos(t * 2 + i) * 10;
        const a = 0.4 + 0.6 * Math.abs(Math.sin(t * 3 + i));
        gctx.fillStyle = `rgba(253, 224, 71, ${a.toFixed(2)})`;
        gctx.beginPath();
        gctx.arc(fxX, fxY, 3.2, 0, Math.PI * 2);
        gctx.fill();
      }
    } else if (fx === "torch" || fx === "glow") {
      const a = 0.10 + 0.06 * Math.sin(t * 7);
      gctx.fillStyle = fx === "torch" ? `rgba(251, 146, 60, ${a.toFixed(2)})` : `rgba(56, 189, 248, ${a.toFixed(2)})`;
      gctx.fillRect(0, 0, W, H);
    } else if (fx === "radium_aura") {
      const cx = W * 0.64, cy = groundY - 38;
      const r = 68 + Math.sin(t * 3.5) * 12;
      const grad = gctx.createRadialGradient(cx, cy, 4, cx, cy, r);
      grad.addColorStop(0, "rgba(56, 189, 248, 0.52)");
      grad.addColorStop(0.55, "rgba(34, 211, 238, 0.22)");
      grad.addColorStop(1, "rgba(34, 211, 238, 0)");
      gctx.fillStyle = grad;
      gctx.beginPath();
      gctx.arc(cx, cy, r, 0, Math.PI * 2);
      gctx.fill();
      for (let i = 0; i < 14; i++) {
        const px = cx + Math.sin(t * 2.1 + i * 1.9) * 58;
        const py = cy + 20 - ((t * 32 + i * 17) % 88);
        gctx.fillStyle = "rgba(125, 211, 252, 0.85)";
        gctx.fillRect(Math.round(px), Math.round(py), 3, 3);
      }
    } else if (fx === "aurora_borealis") {
      const colors = ["rgba(52, 211, 153, 0.26)", "rgba(56, 189, 248, 0.22)", "rgba(167, 139, 250, 0.20)"];
      colors.forEach((col, band) => {
        gctx.fillStyle = col;
        gctx.beginPath();
        gctx.moveTo(0, 0);
        for (let x = 0; x <= W; x += 40) {
          const y = 44 + band * 24 + Math.sin(x * 0.012 + t * 1.4 + band) * 18;
          gctx.lineTo(x, y);
        }
        gctx.lineTo(W, 0);
        gctx.closePath();
        gctx.fill();
      });
    } else if (fx === "mist_drift") {
      for (let i = 0; i < 4; i++) {
        const mx = ((i * 250 + t * (16 + i * 5)) % (W + 240)) - 120;
        const my = groundY - 38 - i * 18;
        gctx.fillStyle = "rgba(226, 232, 240, 0.24)";
        gctx.fillRect(Math.round(mx), my, 180, 18);
      }
    } else if (fx === "wind_streaks") {
      gctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
      gctx.lineWidth = 2;
      for (let i = 0; i < 10; i++) {
        const wx = ((i * 115 + t * 240) % (W + 100)) - 50;
        const wy = 28 + (i * 23) % (groundY - 40);
        gctx.beginPath();
        gctx.moveTo(wx, wy);
        gctx.lineTo(wx + 38, wy);
        gctx.stroke();
      }
    } else if (fx === "bubbles") {
      gctx.strokeStyle = "rgba(186, 230, 253, 0.78)";
      gctx.lineWidth = 2;
      for (let i = 0; i < 20; i++) {
        const bx = (i * 47 + Math.sin(t * 2 + i) * 10 + W) % W;
        const by = H - ((t * (28 + (i % 4) * 8) + i * 29) % H);
        gctx.beginPath();
        gctx.arc(bx, by, 3 + (i % 4), 0, Math.PI * 2);
        gctx.stroke();
      }
    } else if (fx === "falling_leaves" || fx === "petals_palms") {
      const palette = fx === "petals_palms"
        ? ["#22c55e", "#4ade80", "#16a34a"]
        : ["#f97316", "#eab308", "#dc2626", "#f59e0b"];
      for (let i = 0; i < 20; i++) {
        const lx = ((i * 63 + t * 26 + Math.sin(t * 2.5 + i) * 18) % (W + 30)) - 15;
        const ly = ((i * 39 + t * 34) % (groundY + 10));
        gctx.fillStyle = palette[i % palette.length];
        gctx.fillRect(Math.round(lx), Math.round(ly), 7, 4);
      }
    } else if (fx === "steam_puffs" || fx === "signal_smoke") {
      const baseX = fx === "signal_smoke" ? W * 0.72 : W * 0.68;
      for (let i = 0; i < 12; i++) {
        const p = ((t * 0.65 + i / 12) % 1);
        const sx = baseX + Math.sin(t * 2 + i) * 14 + p * 26;
        const sy = groundY - 46 - p * 125;
        gctx.fillStyle = `rgba(241, 245, 249, ${(0.65 * (1 - p)).toFixed(2)})`;
        gctx.beginPath();
        gctx.arc(sx, sy, 6 + p * 16, 0, Math.PI * 2);
        gctx.fill();
      }
    } else if (fx === "dragon_fire") {
      for (let i = 0; i < 18; i++) {
        const p = ((t * 1.6 + i / 18) % 1);
        const fxX = W * 0.68 - p * 160;
        const fxY = groundY - 56 + Math.sin(p * 8 + i) * 12;
        gctx.fillStyle = p < 0.4 ? "rgba(254, 240, 138, 0.9)" : p < 0.75 ? "rgba(249, 115, 22, 0.85)" : "rgba(220, 38, 38, 0.65)";
        gctx.fillRect(Math.round(fxX), Math.round(fxY), 8 + p * 6, 8 + p * 6);
      }
    } else if (fx === "arrow_flight") {
      const p = (t * 0.9) % 1;
      const ax = W * 0.36 + p * (W * 0.38);
      const ay = groundY - 52 - Math.sin(p * Math.PI) * 16;
      gctx.fillStyle = "#f59e0b";
      gctx.fillRect(Math.round(ax), Math.round(ay), 22, 3);
      gctx.fillStyle = "#e2e8f0";
      gctx.fillRect(Math.round(ax + 20), Math.round(ay - 2), 6, 7);
    } else if (fx === "rocket_exhaust" || fx === "launch") {
      const cx = W * 0.62;
      for (let i = 0; i < 24; i++) {
        const p = ((t * 1.4 + i / 24) % 1);
        const ex = cx + Math.sin(i * 3.1 + t * 6) * (18 + p * 64);
        const ey = groundY - 10 + p * 22;
        gctx.fillStyle = p < 0.35 ? "rgba(251, 146, 60, 0.88)" : `rgba(248, 250, 252, ${(0.8 * (1 - p)).toFixed(2)})`;
        gctx.beginPath();
        gctx.arc(ex, ey, 8 + p * 18, 0, Math.PI * 2);
        gctx.fill();
      }
    } else if (fx === "desert_shimmer") {
      gctx.fillStyle = "rgba(254, 215, 170, 0.22)";
      for (let i = 0; i < 16; i++) {
        const dx = ((i * 64 + t * 55) % (W + 30)) - 15;
        const dy = groundY - 12 - ((i * 19) % 70);
        gctx.fillRect(Math.round(dx), Math.round(dy), 5, 2);
      }
    } else if (fx === "birds") {
      gctx.strokeStyle = "#1b2a4a";
      gctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        const bx = ((i * 220 + t * 38) % (W + 60)) - 30;
        const by = 28 + (i % 3) * 22 + Math.sin(t * 4 + i) * 5;
        const flap = Math.sin(t * 9 + i) * 4;
        gctx.beginPath();
        gctx.moveTo(bx - 7, by - flap);
        gctx.lineTo(bx, by);
        gctx.lineTo(bx + 7, by - flap);
        gctx.stroke();
      }
    } else if (fx === "sparks" || fx === "embers") {
      const col = fx === "embers" ? "rgba(251, 146, 60, 0.9)" : "rgba(253, 224, 71, 0.9)";
      for (let i = 0; i < 18; i++) {
        const px = W * 0.54 + Math.sin(t * 4.5 + i * 2.1) * 120;
        const py = groundY - ((t * 68 + i * 23) % 140);
        gctx.fillStyle = col;
        gctx.fillRect(Math.round(px), Math.round(py), 4, 4);
      }
    }
    gctx.restore();
  }

  function drawBackdropCover(gctx, img, W, H, anchorY = 0.72) {
    const iw = img.naturalWidth || W;
    const ih = img.naturalHeight || H;
    const scale = Math.max(W / iw, H / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (W - dw) / 2;
    const dy = (H - dh) * anchorY;
    gctx.imageSmoothingEnabled = false;
    gctx.drawImage(img, Math.round(dx), Math.round(dy), Math.round(dw), Math.round(dh));
  }

  function animateScene(ts) {
    const t = ts / 1000;
    const canvas = rootEl.querySelector("#storyCanvas");
    if (canvas) {
      const gctx = canvas.getContext("2d");
      const W = canvas.width, H = canvas.height;
      // 2.5D RPG Theater Depth Lanes inside the flat bottom 40% stage floor
      const LANE_Y = {
        back: Math.round(H * 0.77),
        mid: Math.round(H * 0.85),
        front: Math.round(H * 0.92)
      };
      const groundY = LANE_Y.mid;
      const activeIdx = Math.min(pageIdx, story.pages.length - 1);
      const scene = getChapterScene(story.id, activeIdx, story.pages.length);

      const sceneKey = `${story.id}:${activeIdx}:${scene.bg}:${scene.fx || ""}`;
      if (sceneKey !== lastSceneKey) {
        lastSceneKey = sceneKey;
        sceneChangedAt = ts;
      }

      gctx.save();
      // Subtle camera motion (sway / shake / gentle zoom)
      if (scene.cam === "sway") {
        gctx.translate(W / 2, H / 2);
        gctx.rotate(Math.sin(t * 2.1) * 0.015);
        gctx.scale(1.04, 1.04);
        gctx.translate(-W / 2, -H / 2);
      } else if (scene.cam === "shake") {
        const sx = Math.sin(t * 36) * 2.4;
        const sy = Math.cos(t * 42) * 1.8;
        gctx.translate(sx, sy);
      } else if (scene.cam === "zoomIn") {
        const z = 1 + Math.min(0.05, ((ts - sceneChangedAt) / 1000) * 0.008);
        gctx.translate(W / 2, H / 2);
        gctx.scale(z, z);
        gctx.translate(-W / 2, -H / 2);
      }

      // 1. Panoramic 8-bit backdrop (bottom-anchored cover-crop preserves flat ground plane without squashing!)
      const bgImg = loadSpriteImage(BACKDROP_PATHS[scene.bg]);
      if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
        drawBackdropCover(gctx, bgImg, W, H, 0.72);
      } else {
        const grad = gctx.createLinearGradient(0, 0, 0, Math.round(H * 0.6));
        grad.addColorStop(0, theme.skyA);
        grad.addColorStop(1, theme.skyB);
        gctx.fillStyle = grad;
        gctx.fillRect(0, 0, W, Math.round(H * 0.6));
        gctx.fillStyle = theme.ground;
        gctx.fillRect(0, Math.round(H * 0.6), W, H - Math.round(H * 0.6));
      }

      // 2. Optional time-of-day / mood lighting tint wash
      if (scene.tint) {
        gctx.fillStyle = scene.tint;
        gctx.fillRect(0, 0, W, H);
      }

      // 3. Live atmosphere FX
      drawAtmosphereFx(gctx, scene.fx, W, H, groundY, t);

      // 4. Exterior ocean scenes: draw a detailed 8-bit wooden pier/dock on left so hero never stands on open water!
      const isExteriorOcean = scene.bg === "ocean_voyage";
      if (isExteriorOcean) {
        const pierW = Math.round(W * 0.34);
        const pierY = LANE_Y.front - 16;
        // Support pilings into the water
        gctx.fillStyle = "#451a03";
        for (let px = 18; px < pierW - 8; px += 48) {
          gctx.fillRect(px, pierY + 12, 10, 42);
          gctx.fillStyle = "#78350f";
          gctx.fillRect(px + 2, pierY + 12, 4, 42);
          gctx.fillStyle = "#451a03";
        }
        // Horizontal wooden deck planks with top highlight & plank seams
        gctx.fillStyle = "#78350f";
        gctx.fillRect(0, pierY, pierW, 20);
        gctx.fillStyle = "#b45309";
        gctx.fillRect(0, pierY, pierW, 5);
        gctx.fillStyle = "#92400e";
        gctx.fillRect(0, pierY + 5, pierW, 8);
        gctx.fillStyle = "#451a03";
        gctx.fillRect(0, pierY + 18, pierW, 3);
        for (let px = 20; px < pierW; px += 24) {
          gctx.fillRect(px, pierY, 2, 18);
        }
        // Mooring bollard post at end of pier
        gctx.fillStyle = "#451a03";
        gctx.fillRect(pierW - 14, pierY - 12, 12, 16);
        gctx.fillStyle = "#d97706";
        gctx.fillRect(pierW - 12, pierY - 10, 6, 10);
      }

      // 5. Build Y-depth sorted renderables (Painter's Algorithm across Back / Mid / Front lanes)
      const isShipDeck = scene.bg === "ship_deck_view";
      const LANE_SCALE = { back: 0.88, mid: 1.0, front: 1.06 };
      const renderables = [];
      for (let i = 0; i < (scene.cast || []).length; i++) {
        const actor = scene.cast[i];
        // Avoid drawing an exterior full-ship sprite on top of the interior ship deck!
        if (isShipDeck && /wooden_ship|noahs_ark_boat|viking_longship/.test(actor.sprite || "")) continue;
        const lane = actor.lane || ((actor.size || 96) >= 112 ? "back" : "mid");
        const baseY = LANE_Y[lane] ?? LANE_Y.mid;
        const railNudge = /steam_locomotive/.test(actor.sprite || "") ? 10 : 0;
        const footY = baseY + (actor.y || 0) + railNudge;
        const laneScale = (actor.size || 96) >= 112 ? 1.0 : (LANE_SCALE[lane] ?? 1.0);
        renderables.push({ kind: "actor", actor, i, laneScale, baseY, footY, sortY: baseY + (actor.y || 0) * 0.05 });
      }
      const hx = (scene.heroX ?? 0.20) * W + Math.sin(t * 1.2) * 10;
      renderables.push({ kind: "hero", hx, footY: LANE_Y.front, sortY: LANE_Y.front + 1 });
      renderables.sort((a, b) => a.sortY - b.sortY);

      for (const item of renderables) {
        if (item.kind === "hero") {
          drawHeroSprite(gctx, hero, item.hx, item.footY, 86, {
            time: t,
            mode: pageIdx >= story.pages.length ? "cheer" : "walk",
            dir: pageIdx >= story.pages.length ? "down" : "right"
          });
          continue;
        }
        const { actor, i, laneScale, footY } = item;
        const spImg = loadSpriteImage(actor.sprite);
        if (!spImg || !spImg.complete || spImg.naturalWidth === 0) continue;
        const sz = Math.round((actor.size || 96) * 1.14 * laneScale);
        const ph = actor.phase ?? i * 1.7;
        let ax = actor.x * W;
        let ay = footY;
        let rot = 0;

        if (actor.anim === "bob") ay += Math.sin(t * 3.2 + ph) * 4;
        else if (actor.anim === "float") ay += Math.sin(t * 2.2 + ph) * 8;
        else if (actor.anim === "nod") ay += Math.abs(Math.sin(t * 2.6 + ph)) * -3.5;
        else if (actor.anim === "walk") ax += Math.sin(t * 1.4 + ph) * 16;
        else if (actor.anim === "gallop") {
          ax += Math.sin(t * 2.2 + ph) * 28;
          ay += Math.abs(Math.sin(t * 9.5 + ph)) * -8;
        } else if (actor.anim === "soar" || actor.anim === "glide_takeoff") {
          const p = (t * 0.22 + (ph * 0.17)) % 1;
          ax = W * 0.20 + p * (W * 0.64);
          ay = H * 0.44 - Math.sin(p * Math.PI) * 68;
        } else if (actor.anim === "liftoff") {
          const p = (t * 0.18) % 1;
          ay = LANE_Y.back - p * p * 145;
          ax += Math.sin(t * 35) * 1.5;
        } else if (actor.anim === "moon_hop") {
          ay += Math.abs(Math.sin(t * 2.0 + ph)) * -20;
        } else if (actor.anim === "swim") {
          ax += Math.sin(t * 1.2 + ph) * 26;
          ay = H * 0.56 + Math.sin(t * 2.6 + ph) * 8;
        } else if (actor.anim === "parachute_descent") {
          const p = (t * 0.18) % 1;
          ay = 82 + p * (LANE_Y.back - 88);
          ax += Math.sin(t * 2.4) * 14;
        } else if (actor.anim === "fall") {
          rot = 0.28;
        }

        const airborne = ["soar", "glide_takeoff", "float", "swim", "parachute_descent", "liftoff"].includes(actor.anim) || (actor.y || 0) < -18;
        if (!airborne && !isExteriorOcean) {
          gctx.fillStyle = "rgba(15, 23, 42, 0.32)";
          gctx.beginPath();
          gctx.ellipse(ax, footY + 2, sz * 0.30, 6, 0, 0, Math.PI * 2);
          gctx.fill();
        }

        gctx.save();
        gctx.imageSmoothingEnabled = false;
        gctx.translate(Math.round(ax), Math.round(ay - sz / 2 + 6));
        if (actor.flip) gctx.scale(-1, 1);
        if (rot) gctx.rotate(rot);
        gctx.drawImage(spImg, Math.round(-sz / 2), Math.round(-sz / 2), sz, sz);
        gctx.restore();
      }

      // 6. Foreground wave crest on exterior ocean scenes so boats sit IN the water!
      if (isExteriorOcean) {
        gctx.strokeStyle = "rgba(224, 242, 254, 0.62)";
        gctx.lineWidth = 4;
        gctx.beginPath();
        for (let wx = Math.round(W * 0.32); wx <= W; wx += 22) {
          const wy = LANE_Y.mid + 8 + Math.sin(wx * 0.045 + t * 3.8) * 4;
          if (wx === Math.round(W * 0.32)) gctx.moveTo(wx, wy);
          else gctx.lineTo(wx, wy);
        }
        gctx.stroke();
      }

      gctx.restore();

      // 7. Crisp 260ms fade-in when switching chapters/backdrops
      const fadeElapsed = ts - sceneChangedAt;
      if (fadeElapsed < 260) {
        const a = 1 - fadeElapsed / 260;
        gctx.fillStyle = `rgba(15, 23, 42, ${(a * 0.38).toFixed(2)})`;
        gctx.fillRect(0, 0, W, H);
      }
    }
    rafId = requestAnimationFrame(animateScene);
  }

  render({ speak: true });
  rafId = requestAnimationFrame(animateScene);
  return () => {
    clearAutoTimer();
    autoPlay = false;
    gameTts.stop();
    if (rafId) cancelAnimationFrame(rafId);
  };
}
