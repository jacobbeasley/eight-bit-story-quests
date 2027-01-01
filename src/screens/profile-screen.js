import { GAME_CONFIG } from "../config.js";
import { HEROES, FEATURED_HEROES, EXTRA_HEROES, getHero } from "../data/heroes.js";
import { STORIES } from "../data/stories.js";
import { gameAudio } from "../audio.js";
import { drawHeroSprite, assetUrl } from "../sprites.js";
import { createProfile, deleteProfile, selectProfile } from "../storage.js";
import { canShowMobileInstallButton,
  canShowArcadeReturnButton, hasNativeInstallPrompt, triggerPwaInstall, onPwaStateChange } from "../pwa.js";

function esc(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function renderProfileScreen(rootEl, ctx) {
  let state = ctx.getState();
  let creating = state.profiles.length === 0;
  let selectedHeroId = "thea";
  let previewMode = "walk";
  let draftName = "";
  let rafId = null;

  gameAudio.playBgm("./assets/music/menu.mp3");

  function drawAnimatedCanvases(ts) {
    const t = ts / 1000;
    const banner = rootEl.querySelector("#titleBannerCanvas");
    if (banner) {
      const bctx = banner.getContext("2d");
      const w = banner.width, h = banner.height;
      bctx.fillStyle = "#e0f2fe";
      bctx.fillRect(0, 0, w, h);
      bctx.fillStyle = "#86efac";
      bctx.fillRect(0, h - 18, w, 18);
      const cycle = ((t * 58) % (w + 120)) - 60;
      const hero = getHero(selectedHeroId);
      bctx.font = "28px sans-serif";
      bctx.fillText("📖", 90, h - 26);
      bctx.fillText("🏰", 260, h - 26);
      bctx.fillText("🚀", 420, h - 26);
      drawHeroSprite(bctx, hero, cycle, h - 12, 48, { time: t, mode: "walk", dir: "right" });
    }
    const prev = rootEl.querySelector("#heroPreviewCanvas");
    if (prev) {
      const pctx = prev.getContext("2d");
      pctx.clearRect(0, 0, prev.width, prev.height);
      const hero = getHero(selectedHeroId);
      drawHeroSprite(pctx, hero, prev.width / 2, prev.height - 12, 68, { time: t, mode: previewMode, dir: "down" });
    }
    rafId = requestAnimationFrame(drawAnimatedCanvases);
  }

  function render() {
    state = ctx.getState();
    const activeHero = getHero(selectedHeroId);
    const visibleHeroes = FEATURED_HEROES.some((h) => h.id === selectedHeroId)
      ? FEATURED_HEROES
      : [...FEATURED_HEROES.slice(0, 3), activeHero];

    const profilesHtml = state.profiles
      .map((p) => {
        const hero = getHero(p.heroId);
        return `
          <div class="profile-card">
            <div class="profile-card-info">
              <img class="sprite-avatar" src="${assetUrl(hero.sprite)}" alt="${esc(hero.name)}" />
              <div>
                <div class="profile-name">${esc(p.name)} <span style="font-size:11.5px;color:var(--ink-muted);">(${esc(hero.name)})</span></div>
                <div class="profile-meta">📚 ${(p.completedStoryIds || []).length}/${STORIES.length} Stories · ★ ${p.totalStars}</div>
              </div>
            </div>
            <div class="hud-group">
              <button type="button" class="btn btn-primary btn-sm" data-action="open" data-id="${esc(p.id)}">📖 Open Library</button>
              <button type="button" class="btn btn-sm" data-action="delete" data-id="${esc(p.id)}">🗑</button>
            </div>
          </div>
        `;
      })
      .join("");

    rootEl.innerHTML = `
      <div class="hud-bar">
        <div class="hud-group"><span class="hud-title">📚 ${esc(GAME_CONFIG.title)}</span></div>
        <div class="hud-group">
          <button type="button" class="btn btn-icon" id="btnToggleVoice">${state.settings.voiceEnabled !== false ? "🗣️ Voice:ON" : "🗣️ Voice:OFF"}</button>
          <button type="button" class="btn btn-icon" id="btnToggleSfx">${state.settings.sfxMuted ? "🔇 SFX" : "🔊 SFX"}</button>
          <button type="button" class="btn btn-icon" id="btnToggleBgm">${state.settings.bgmEnabled ? "🎵 BGM:ON" : "🎵 BGM:OFF"}</button>
        </div>
      </div>

      <div class="home-grid">
        <div>
          <div class="pixel-panel title-banner">
            <h1 class="game-logo">📚 ${esc(GAME_CONFIG.title)} 📚</h1>
            <p class="game-tagline">${esc(GAME_CONFIG.tagline)}</p>
            <canvas id="titleBannerCanvas" class="banner-canvas" width="520" height="76"></canvas>
            ${
              canShowMobileInstallButton() || canShowArcadeReturnButton()
                ? `<div style="margin-top:10px;display:flex;justify-content:center;gap:8px;flex-wrap:wrap;">
                     ${canShowMobileInstallButton() ? `<button type="button" class="btn btn-gold btn-sm" id="btnInstallPwa">📲 Install App</button>` : ""}
                     ${canShowArcadeReturnButton() ? `<a class="btn btn-sm" href="/family-quest-arcade/" style="text-decoration:none;">🕹️ All Apps</a>` : ""}
                   </div>`
                : ""
            }
          </div>

          <div class="pixel-panel" style="padding:14px;">
            ${
              creating
                ? `
                  <div class="section-head">
                    <h2>Choose Your Reader Hero</h2>
                    <div class="hud-group">
                      <button type="button" class="btn btn-gold btn-sm" id="btnMoreHeroes">✨ More Characters (+${EXTRA_HEROES.length})</button>
                      ${state.profiles.length ? `<button type="button" class="btn btn-sm" id="btnCancelCreate">◀ Back</button>` : ""}
                    </div>
                  </div>
                  <div class="name-input-row">
                    <label for="playerNameInput">READER NAME:</label>
                    <input id="playerNameInput" class="pixel-input" type="text" maxlength="18" value="${esc(draftName || activeHero.name)}" />
                  </div>
                  <div class="hero-grid">
                    ${visibleHeroes.map((h) => `
                      <button type="button" class="hero-card${h.id === selectedHeroId ? " is-selected" : ""}" data-hero="${h.id}">
                        ${h.id === selectedHeroId ? `<span class="hero-card-badge">★ SELECTED</span>` : ""}
                        <img src="${assetUrl(h.sprite)}" alt="${esc(h.name)}" />
                        <div class="hero-card-name">${esc(h.name)}</div>
                        <div class="hero-card-sub">${esc(h.subtitle)}</div>
                      </button>
                    `).join("")}
                  </div>
                  <div class="pixel-panel-soft preview-box">
                    <canvas id="heroPreviewCanvas" class="preview-canvas" width="120" height="96"></canvas>
                    <div style="flex:1;min-width:170px;">
                      <div style="font-family:var(--font-mono);font-weight:900;font-size:13px;margin-bottom:6px;">${esc(activeHero.name.toUpperCase())}</div>
                      <div style="font-size:12.5px;color:var(--ink-muted);">${esc(activeHero.description)}</div>
                    </div>
                  </div>
                  <div style="display:flex;justify-content:center;">
                    <button type="button" class="btn btn-primary" id="btnStartNewQuest" style="font-size:15px;padding:11px 22px;">📖 OPEN STORY LIBRARY ▶</button>
                  </div>
                `
                : `
                  <div class="section-head">
                    <h2>Saved Readers (${state.profiles.length})</h2>
                    <button type="button" class="btn btn-gold btn-sm" id="btnShowCreate">+ New Reader</button>
                  </div>
                  <div class="profile-card-list">${profilesHtml}</div>
                `
            }
          </div>
        </div>

        <aside class="pixel-panel hof-panel">
          <div class="section-head">
            <h2>🏆 Hall of Fame</h2>
            <button type="button" class="btn btn-sm" id="btnBrowseHof">Browse All</button>
          </div>
          <div style="font-size:12px;color:var(--ink-muted);margin-bottom:8px;">
            Read stories across Bible, Legends, American & World History to collect all ${STORIES.length} Story Badges!
          </div>
          <div class="hof-list">
            ${
              state.hallOfFame.length === 0
                ? `<div class="pixel-panel-soft" style="padding:12px;text-align:center;font-size:12.5px;color:var(--ink-muted);">No story legends yet—open a book and earn your first badge!</div>`
                : state.hallOfFame.slice(0, 7).map((e, i) => `
                  <div class="hof-row${i === 0 ? " hof-top1" : ""}">
                    <div class="hof-rank">${["🥇", "🥈", "🥉"][i] || `#${i + 1}`}</div>
                    <img class="sprite-avatar-sm" src="${assetUrl(getHero(e.heroId).sprite)}" alt="" />
                    <div class="hof-info"><div class="hof-name">${esc(e.name)}</div><div class="hof-sub">📚 ${e.storiesRead || 0} Stories</div></div>
                    <div class="hof-stars">★ ${e.stars}</div>
                  </div>
                `).join("")
            }
          </div>
        </aside>
      </div>
          <footer class="no-print" style="margin-top:16px;padding:10px 12px;text-align:center;font-family:var(--font-mono);font-size:12px;color:var(--ink-muted);">
      Open Source (Apache-2.0) · © 2026 Jacob Beasley ·
      <a href="https://github.com/jacobbeasley/eight-bit-story-quests" target="_blank" rel="noopener" style="color:var(--ink);font-weight:900;">🐙 GitHub Repo</a>
    </footer>
    `;

    rootEl.querySelector("#btnToggleVoice")?.addEventListener("click", () => { ctx.toggleVoice(); render(); });
    rootEl.querySelector("#btnToggleSfx")?.addEventListener("click", () => { ctx.toggleSfx(); render(); });
    rootEl.querySelector("#btnToggleBgm")?.addEventListener("click", () => { ctx.toggleBgm("./assets/music/menu.mp3"); render(); });
    rootEl.querySelector("#btnBrowseHof")?.addEventListener("click", () => { gameAudio.playClick(); ctx.openHallOfFameModal(); });
    rootEl.querySelector("#btnInstallPwa")?.addEventListener("click", async () => {
      gameAudio.playClick();
      if (hasNativeInstallPrompt()) { await triggerPwaInstall(); render(); }
    });
    rootEl.querySelector("#btnShowCreate")?.addEventListener("click", () => { gameAudio.playClick(); creating = true; draftName = ""; render(); });
    rootEl.querySelector("#btnCancelCreate")?.addEventListener("click", () => { gameAudio.playBack(); creating = false; render(); });
    rootEl.querySelector("#btnMoreHeroes")?.addEventListener("click", () => {
      gameAudio.playClick();
      const modalRoot = document.getElementById("modalRoot");
      modalRoot.innerHTML = `
        <div class="modal-backdrop" id="heroPickerBackdrop">
          <div class="modal-card" style="max-width:640px;">
            <div class="section-head"><h2>✨ All Characters (${HEROES.length})</h2><button type="button" class="btn btn-sm" id="btnCloseHeroPicker">✕ Close</button></div>
            <div class="hero-grid" style="grid-template-columns:repeat(auto-fill,minmax(130px,1fr));">
              ${HEROES.map((h) => `<button type="button" class="hero-card${h.id === selectedHeroId ? " is-selected" : ""}" data-modal-hero="${h.id}"><img src="${assetUrl(h.sprite)}" alt="${esc(h.name)}" /><div class="hero-card-name">${esc(h.name)}</div><div class="hero-card-sub">${esc(h.subtitle)}</div></button>`).join("")}
            </div>
          </div>
        </div>
      `;
      modalRoot.querySelector("#btnCloseHeroPicker")?.addEventListener("click", () => { modalRoot.innerHTML = ""; });
      modalRoot.querySelectorAll("[data-modal-hero]").forEach((b) => b.addEventListener("click", () => {
        selectedHeroId = b.dataset.modalHero;
        draftName = getHero(selectedHeroId).name;
        modalRoot.innerHTML = "";
        render();
      }));
    });
    rootEl.querySelector("#playerNameInput")?.addEventListener("input", (e) => { draftName = e.target.value; });
    rootEl.querySelectorAll("[data-hero]").forEach((btn) => btn.addEventListener("click", () => {
      gameAudio.playClick();
      selectedHeroId = btn.dataset.hero;
      draftName = getHero(selectedHeroId).name;
      render();
    }));
    rootEl.querySelector("#btnStartNewQuest")?.addEventListener("click", () => {
      const inp = rootEl.querySelector("#playerNameInput");
      const name = (inp ? inp.value : draftName) || getHero(selectedHeroId).name;
      gameAudio.playSave();
      createProfile(name, selectedHeroId);
      ctx.refreshState();
      ctx.goLibrary();
    });
    rootEl.querySelectorAll("[data-action]").forEach((btn) => btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      if (btn.dataset.action === "open") {
        gameAudio.playClick();
        selectProfile(id);
        ctx.refreshState();
        ctx.goLibrary();
      } else if (btn.dataset.action === "delete") {
        const target = ctx.getState().profiles.find((p) => p.id === id);
        if (!target) return;
        const modalRoot = document.getElementById("modalRoot");
        modalRoot.innerHTML = `
          <div class="modal-backdrop">
            <div class="modal-card" style="max-width:420px;text-align:center;">
              <h2 style="font-family:var(--font-mono);color:var(--coral);margin:0 0 8px;">🗑 DELETE READER?</h2>
              <p>Delete <strong>${esc(target.name)}</strong> and their ★ ${target.totalStars} Stars?</p>
              <div class="modal-actions" style="justify-content:center;">
                <button type="button" class="btn" id="btnCancelDel">Cancel</button>
                <button type="button" class="btn btn-danger" id="btnConfirmDel">🗑 Yes, Delete</button>
              </div>
            </div>
          </div>
        `;
        modalRoot.querySelector("#btnCancelDel").addEventListener("click", () => { modalRoot.innerHTML = ""; });
        modalRoot.querySelector("#btnConfirmDel").addEventListener("click", () => {
          modalRoot.innerHTML = "";
          deleteProfile(id);
          ctx.refreshState();
          if (ctx.getState().profiles.length === 0) creating = true;
          render();
        });
      }
    }));
  }

  const unsub = onPwaStateChange(() => render());
  render();
  rafId = requestAnimationFrame(drawAnimatedCanvases);
  return () => { unsub(); if (rafId) cancelAnimationFrame(rafId); };
}
