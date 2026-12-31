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
  garden: { skyA: "#7dd3fc", skyB: "#e0f2fe", ground: "#4ade80", prop: "🌳" },
  meadow: { skyA: "#60a5fa", skyB: "#dbeafe", ground: "#86efac", prop: "🌼" },
  sea: { skyA: "#38bdf8", skyB: "#bae6fd", ground: "#0284c7", prop: "🌊" },
  desert: { skyA: "#fdba74", skyB: "#fef3c7", ground: "#f59e0b", prop: "🏜️" },
  castle: { skyA: "#a78bfa", skyB: "#ede9fe", ground: "#94a3b8", prop: "🏰" },
  night: { skyA: "#1e1b4b", skyB: "#312e81", ground: "#334155", prop: "✨" },
  space: { skyA: "#0f172a", skyB: "#1e293b", ground: "#cbd5e1", prop: "🪐" }
};

export function renderStoryReaderScreen(rootEl, ctx, storyId) {
  const profile = ctx.getActiveProfile();
  if (!profile) { ctx.goHome(); return () => {}; }
  const story = getStory(storyId);
  const hero = getHero(profile.heroId);
  const theme = SCENE_THEMES[story.scene] || SCENE_THEMES.meadow;

  // Preload all backdrops & cast sprites used by this story's chapters
  const storyAssets = [];
  for (let i = 0; i < story.pages.length; i++) {
    const sc = getChapterScene(story.id, i, story.pages.length);
    if (BACKDROP_PATHS[sc.bg]) storyAssets.push(BACKDROP_PATHS[sc.bg]);
    for (const c of sc.cast || []) storyAssets.push(c.sprite);
  }
  preloadSprites(storyAssets);

  gameAudio.playBgm("./assets/music/nursery.mp3");

  const savedBookmark = Number(profile.storyProgress?.[story.id] || 0);
  let pageIdx = Number.isFinite(savedBookmark) && savedBookmark >= 0 && savedBookmark < story.pages.length ? savedBookmark : 0;
  let quizIdx = 0;
  let rafId = null;
  let completed = false;
  let autoPlay = false;
  let autoPlayTimer = null;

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

  function render() {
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
        <canvas id="storyCanvas" class="chase-canvas" width="840" height="240"></canvas>
      </div>

      <div class="pixel-panel" style="padding:16px;margin-bottom:10px;" id="storyBody"></div>
    `;

    rootEl.querySelector("#btnBackLib")?.addEventListener("click", () => { clearAutoTimer(); autoPlay = false; gameTts.stop(); gameAudio.playBack(); ctx.goLibrary(); });
    rootEl.querySelector("#btnVoice")?.addEventListener("click", () => { ctx.toggleVoice(); render(); });
    rootEl.querySelector("#btnSfx")?.addEventListener("click", () => { ctx.toggleSfx(); render(); });
    rootEl.querySelector("#btnBgm")?.addEventListener("click", () => { ctx.toggleBgm("./assets/music/nursery.mp3"); render(); });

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
                render();
              } else {
                autoPlay = false;
                render();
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
        render();
      });
      body.querySelector("#btnReadAloud").addEventListener("click", () => { gameAudio.playClick(); speakCurrent(true); });
      body.querySelector("#btnAutoPlay").addEventListener("click", () => {
        gameAudio.playClick();
        autoPlay = !autoPlay;
        if (!autoPlay) { clearAutoTimer(); gameTts.stop(); render(); }
        else { render(); speakCurrent(true); }
      });
      body.querySelector("#btnPrevPage").addEventListener("click", () => { if (pageIdx > 0) { clearAutoTimer(); gameAudio.playClick(); pageIdx--; saveBookmark(pageIdx); render(); } });
      body.querySelector("#btnNextPage").addEventListener("click", () => { clearAutoTimer(); gameAudio.playClick(); pageIdx++; saveBookmark(pageIdx); render(); });
      if (autoPlay) speakCurrent(true);
      else speakCurrent(false);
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
      gameTts.speak(qObj.q);
      body.querySelectorAll("[data-ans]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.ans === qObj.a) {
            gameAudio.playKeyHit(quizIdx + 1);
            if (quizIdx + 1 < story.quiz.length) {
              quizIdx++;
              render();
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
    modalRoot.querySelector("#btnBackToShelf").addEventListener("click", () => {
      gameAudio.playClick();
      modalRoot.innerHTML = "";
      ctx.goLibrary();
    });
  }

  function drawAtmosphereFx(gctx, fx, W, H, groundY, t) {
    gctx.save();
    if (fx === "snow") {
      gctx.fillStyle = "rgba(255, 255, 255, 0.9)";
      for (let i = 0; i < 38; i++) {
        const sx = ((i * 73 + t * (22 + (i % 4) * 8) + Math.sin(t * 2 + i) * 14) % (W + 20)) - 10;
        const sy = ((i * 41 + t * (34 + (i % 5) * 9)) % (H + 10)) - 5;
        const sz = 2 + (i % 3);
        gctx.fillRect(Math.round(sx), Math.round(sy), sz, sz);
      }
    } else if (fx === "rain") {
      gctx.strokeStyle = "rgba(186, 230, 253, 0.65)";
      gctx.lineWidth = 2;
      for (let i = 0; i < 36; i++) {
        const rx = ((i * 59 - t * 140) % (W + 40) + W + 40) % (W + 40) - 20;
        const ry = ((i * 37 + t * 260) % (H + 30)) - 15;
        gctx.beginPath();
        gctx.moveTo(rx, ry);
        gctx.lineTo(rx - 6, ry + 14);
        gctx.stroke();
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
    } else if (fx === "stars") {
      for (let i = 0; i < 24; i++) {
        const alpha = 0.35 + 0.65 * Math.abs(Math.sin(t * 2.4 + i * 1.3));
        gctx.fillStyle = `rgba(254, 240, 138, ${alpha.toFixed(2)})`;
        const x = (i * 97 + 23) % W;
        const y = (i * 31 + 12) % Math.floor(groundY * 0.65);
        gctx.fillRect(x, y, 3, 3);
      }
    } else if (fx === "sunbeams") {
      gctx.fillStyle = "rgba(254, 243, 199, 0.14)";
      for (let i = 0; i < 5; i++) {
        const bx = 120 + i * 165 + Math.sin(t * 0.7 + i) * 18;
        gctx.beginPath();
        gctx.moveTo(bx - 18, 0);
        gctx.lineTo(bx + 26, 0);
        gctx.lineTo(bx + 90, groundY + 20);
        gctx.lineTo(bx + 15, groundY + 20);
        gctx.closePath();
        gctx.fill();
      }
    } else if (fx === "fireflies") {
      for (let i = 0; i < 16; i++) {
        const fxX = (i * 61 + Math.sin(t * 1.4 + i) * 26 + W) % W;
        const fxY = groundY - 20 - ((i * 29) % 110) + Math.cos(t * 2 + i) * 10;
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
    } else if (fx === "sparks" || fx === "launch") {
      for (let i = 0; i < 18; i++) {
        const px = W * 0.52 + Math.sin(t * 5 + i * 2.1) * (fx === "launch" ? 80 : 120);
        const py = groundY - ((t * 70 + i * 23) % 140);
        gctx.fillStyle = fx === "launch" ? "rgba(255,255,255,0.75)" : "rgba(253,224,71,0.9)";
        gctx.fillRect(Math.round(px), Math.round(py), fx === "launch" ? 7 : 4, fx === "launch" ? 7 : 4);
      }
    }
    gctx.restore();
  }

  function animateScene(ts) {
    const t = ts / 1000;
    const canvas = rootEl.querySelector("#storyCanvas");
    if (canvas) {
      const gctx = canvas.getContext("2d");
      const W = canvas.width, H = canvas.height, groundY = H - 34;
      const activeIdx = Math.min(pageIdx, story.pages.length - 1);
      const scene = getChapterScene(story.id, activeIdx, story.pages.length);

      // 1. Draw real 8-bit panoramic backdrop (fallback to theme gradient while loading)
      const bgImg = loadSpriteImage(BACKDROP_PATHS[scene.bg]);
      if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
        gctx.imageSmoothingEnabled = false;
        gctx.drawImage(bgImg, 0, 0, W, H);
      } else {
        const grad = gctx.createLinearGradient(0, 0, 0, groundY);
        grad.addColorStop(0, theme.skyA);
        grad.addColorStop(1, theme.skyB);
        gctx.fillStyle = grad;
        gctx.fillRect(0, 0, W, groundY);
        gctx.fillStyle = theme.ground;
        gctx.fillRect(0, groundY, W, H - groundY);
      }

      // 2. Draw live chapter atmosphere effects (snow, rain, rainbow, sunbeams, stars, birds, etc.)
      drawAtmosphereFx(gctx, scene.fx, W, H, groundY, t);

      // 3. Draw chapter-specific props & objects
      gctx.textAlign = "center";
      gctx.textBaseline = "middle";
      for (let i = 0; i < (scene.props || []).length; i++) {
        const pr = scene.props[i];
        let px = pr.x * W;
        let py = pr.y * H;
        if (pr.anim === "float") py += Math.sin(t * 2.4 + i) * 6;
        else if (pr.anim === "bob") py += Math.sin(t * 3.8 + i) * 3.5;
        else if (pr.anim === "fly") {
          px = ((pr.x * W + t * 28) % (W + 40)) - 20;
          py += Math.sin(t * 4 + i) * 7;
        }
        gctx.font = `${pr.size || 32}px sans-serif`;
        gctx.fillText(pr.icon, Math.round(px), Math.round(py));
      }

      // 4. Draw transparent 8-bit story character & object sprites
      for (let i = 0; i < (scene.cast || []).length; i++) {
        const actor = scene.cast[i];
        const spImg = loadSpriteImage(actor.sprite);
        if (!spImg || !spImg.complete || spImg.naturalWidth === 0) continue;
        const sz = actor.size || 86;
        let ax = actor.x * W;
        let ay = groundY + (actor.y || 0);
        if (actor.anim === "bob") ay += Math.sin(t * 3.2 + i) * 4;
        else if (actor.anim === "float") ay += Math.sin(t * 2.2 + i) * 7;
        else if (actor.anim === "nod") ay += Math.abs(Math.sin(t * 2.6 + i)) * -3;
        else if (actor.anim === "walk") ax += Math.sin(t * 1.4 + i) * 16;

        // Grounded contact shadow
        gctx.fillStyle = "rgba(15, 23, 42, 0.28)";
        gctx.beginPath();
        gctx.ellipse(ax, groundY + 4, sz * 0.28, 5, 0, 0, Math.PI * 2);
        gctx.fill();

        gctx.imageSmoothingEnabled = false;
        gctx.drawImage(spImg, Math.round(ax - sz / 2), Math.round(ay - sz + 6), sz, sz);
      }

      // 5. Draw the player's animated hero sprite
      const baseHeroX = (scene.heroX ?? 0.25) * W;
      const walkX = completed ? baseHeroX : baseHeroX + Math.sin(t * 1.6) * 14;
      drawHeroSprite(gctx, hero, Math.min(W - 80, Math.max(60, walkX)), groundY + 6, 74, {
        time: t,
        mode: completed ? "cheer" : "walk",
        dir: completed ? "down" : "right"
      });
    }
    rafId = requestAnimationFrame(animateScene);
  }

  render();
  rafId = requestAnimationFrame(animateScene);
  return () => { clearAutoTimer(); autoPlay = false; if (rafId) cancelAnimationFrame(rafId); };
}
