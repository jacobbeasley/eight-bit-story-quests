import { getStory } from "../data/stories.js";
import { getHero } from "../data/heroes.js";
import { gameAudio } from "../audio.js";
import { gameTts } from "../tts.js";
import { drawHeroSprite } from "../sprites.js";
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

  gameAudio.playBgm("./assets/music/nursery.mp3");

  let pageIdx = 0; // 0..pages.length-1 = story pages; >= pages.length = quiz
  let quizIdx = 0;
  let rafId = null;
  let completed = false;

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
        <canvas id="storyCanvas" class="chase-canvas" width="840" height="175"></canvas>
      </div>

      <div class="pixel-panel" style="padding:16px;margin-bottom:10px;" id="storyBody"></div>
    `;

    rootEl.querySelector("#btnBackLib")?.addEventListener("click", () => { gameAudio.playBack(); ctx.goLibrary(); });
    rootEl.querySelector("#btnVoice")?.addEventListener("click", () => { ctx.toggleVoice(); render(); });
    rootEl.querySelector("#btnSfx")?.addEventListener("click", () => { ctx.toggleSfx(); render(); });
    rootEl.querySelector("#btnBgm")?.addEventListener("click", () => { ctx.toggleBgm("./assets/music/nursery.mp3"); render(); });

    const body = rootEl.querySelector("#storyBody");
    if (!inQuiz) {
      const p = story.pages[pageIdx];
      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <h2 style="font-family:var(--font-mono);margin:0;font-size:18px;">Chapter ${pageIdx + 1}/${story.pages.length}: ${esc(p.heading)}</h2>
          <button type="button" class="btn btn-gold btn-sm" id="btnReadAloud">🔊 Read Aloud</button>
        </div>
        <p style="font-size:clamp(15px,2.8vw,18px);line-height:1.65;margin:8px 0 16px;color:var(--ink);">${esc(p.text)}</p>
        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn" id="btnPrevPage" ${pageIdx === 0 ? "disabled" : ""}>◀ Previous</button>
          <button type="button" class="btn btn-primary" id="btnNextPage" style="font-size:15px;">
            ${pageIdx === story.pages.length - 1 ? "✨ Story Quest Quiz ▶" : "Next Page ▶"}
          </button>
        </div>
      `;
      body.querySelector("#btnReadAloud").addEventListener("click", () => { gameAudio.playClick(); gameTts.speak(`${p.heading}. ${p.text}`); });
      body.querySelector("#btnPrevPage").addEventListener("click", () => { if (pageIdx > 0) { gameAudio.playClick(); pageIdx--; render(); } });
      body.querySelector("#btnNextPage").addEventListener("click", () => { gameAudio.playClick(); pageIdx++; render(); });
      gameTts.speak(`${p.heading}. ${p.text}`);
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

  function animateScene(ts) {
    const t = ts / 1000;
    const canvas = rootEl.querySelector("#storyCanvas");
    if (canvas) {
      const gctx = canvas.getContext("2d");
      const W = canvas.width, H = canvas.height, groundY = H - 38;
      const grad = gctx.createLinearGradient(0, 0, 0, groundY);
      grad.addColorStop(0, theme.skyA);
      grad.addColorStop(1, theme.skyB);
      gctx.fillStyle = grad;
      gctx.fillRect(0, 0, W, groundY);
      gctx.fillStyle = theme.ground;
      gctx.fillRect(0, groundY, W, H - groundY);

      gctx.font = "34px sans-serif";
      gctx.textAlign = "center";
      for (let i = 0; i < 4; i++) {
        const px = 110 + i * 200;
        gctx.fillText(i === 2 ? story.icon : theme.prop, px, groundY - 16 + Math.sin(t * 2 + i) * 4);
      }
      const walkX = 180 + ((pageIdx + 1) * 140) + Math.sin(t * 1.8) * 18;
      drawHeroSprite(gctx, hero, Math.min(W - 90, walkX), groundY + 4, 70, {
        time: t,
        mode: completed ? "cheer" : "walk",
        dir: completed ? "down" : "right"
      });
    }
    rafId = requestAnimationFrame(animateScene);
  }

  render();
  rafId = requestAnimationFrame(animateScene);
  return () => { if (rafId) cancelAnimationFrame(rafId); };
}
