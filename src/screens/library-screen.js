import { SHELVES, STORIES } from "../data/stories.js";
import { getHero } from "../data/heroes.js";
import { gameAudio } from "../audio.js";
import { assetUrl } from "../sprites.js";
import { updateProfile } from "../storage.js";

function esc(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function renderLibraryScreen(rootEl, ctx) {
  const prof0 = ctx.getActiveProfile();
  if (!prof0) { ctx.goHome(); return () => {}; }
  let activeShelf = prof0.lastShelf || "bible";
  let searchQuery = "";
  let unreadOnly = false;
  gameAudio.playBgm("./assets/music/menu.mp3");

  function render() {
    const state = ctx.getState();
    const prof = ctx.getActiveProfile();
    if (!prof) return ctx.goHome();
    const hero = getHero(prof.heroId);
    const doneSet = new Set(prof.completedStoryIds || []);
    const q = searchQuery.trim().toLowerCase();
    const shelfStories = STORIES.filter((s) => {
      if (!q && s.shelf !== activeShelf) return false;
      if (unreadOnly && doneSet.has(s.id)) return false;
      if (q && !s.title.toLowerCase().includes(q) && !s.badge.toLowerCase().includes(q)) return false;
      return true;
    });
    const shelfObj = SHELVES.find((s) => s.id === activeShelf) || SHELVES[0];

    rootEl.innerHTML = `
      <div class="hud-bar">
        <div class="hud-group">
          <button type="button" class="btn btn-sm" id="btnBackHome">◀ Profiles</button>
          <img class="sprite-avatar-sm" src="${assetUrl(hero.sprite)}" alt="${esc(hero.name)}" />
          <span class="hud-title">${esc(prof.name)}</span>
        </div>
        <div class="hud-group">
          <span class="hud-pill">📚 ${doneSet.size}/${STORIES.length}</span>
          <span class="hud-pill hud-star-pill" id="hudStarCounter">★ ${prof.totalStars}</span>
          <button type="button" class="btn btn-icon" id="btnLibVoice">${state.settings.voiceEnabled !== false ? "🗣️ON" : "🗣️OFF"}</button>
          <button type="button" class="btn btn-icon" id="btnLibSfx">${state.settings.sfxMuted ? "🔇" : "🔊"}</button>
          <button type="button" class="btn btn-icon" id="btnLibBgm">${state.settings.bgmEnabled ? "🎵ON" : "🎵OFF"}</button>
        </div>
      </div>

      <div class="pixel-panel" style="padding:14px;margin-bottom:12px;">
        <div class="section-head" style="margin-bottom:10px;">
          <h2>📚 Story Library — Choose a Shelf!</h2>
          <div class="hud-group">
            ${doneSet.size >= 3 ? `<button type="button" class="btn btn-gold btn-sm" id="btnStoryCelebration">👑 Victory Cutscene</button>` : ""}
            <button type="button" class="btn btn-sm" id="btnOpenHof">🏆 Hall of Fame</button>
          </div>
        </div>

        <div class="hud-group" style="margin-bottom:10px;flex-wrap:wrap;">
          ${SHELVES.map((sh) => {
            const count = STORIES.filter((s) => s.shelf === sh.id).length;
            const done = STORIES.filter((s) => s.shelf === sh.id && doneSet.has(s.id)).length;
            return `<button type="button" class="btn btn-sm${sh.id === activeShelf && !q ? " btn-primary" : ""}" data-shelf="${sh.id}">
              ${sh.icon} ${esc(sh.name)} (${done}/${count})
            </button>`;
          }).join("")}
        </div>

        <div class="hud-group" style="margin-bottom:14px;flex-wrap:wrap;gap:8px;">
          <input id="inpLibSearch" type="search" class="pixel-input" placeholder="🔍 Search all ${STORIES.length} books..." value="${esc(searchQuery)}" style="flex:1 1 200px;max-width:340px;padding:6px 10px;font-size:13px;" />
          <button type="button" class="btn btn-sm${unreadOnly ? " btn-gold" : ""}" id="btnUnreadOnly">${unreadOnly ? "✨ Showing Unread Only" : "📖 Unread Only"}</button>
        </div>

        <div class="world-grid">
          ${shelfStories.length === 0 ? `<div style="grid-column:1/-1;text-align:center;padding:24px;color:var(--ink-muted);font-family:var(--font-mono);">No matching books found — try clearing your filter!</div>` : shelfStories.map((st) => {
            const stShelf = SHELVES.find((sh) => sh.id === st.shelf) || shelfObj;
            const isDone = doneSet.has(st.id);
            const chCount = st.pages.length;
            const isEpic = chCount >= 14;
            const bm = Number(prof.storyProgress?.[st.id] || 0);
            const inProgress = !isDone && bm > 0 && bm < chCount;
            const bmPct = isDone ? 100 : inProgress ? Math.round(((bm + 1) / chCount) * 100) : 0;
            return `
              <div class="world-card${isDone ? " is-selected" : ""}" data-story="${st.id}" style="cursor:pointer;">
                <span class="world-num" style="background:${stShelf.bg};color:${stShelf.color};">${st.icon} ${isDone ? "★★★ READ!" : isEpic ? `EPIC · ${chCount} CH.` : `${chCount} CHAPTERS`}</span>
                <div class="world-name">${esc(st.title)}</div>
                <div class="world-meta" style="margin-top:4px;">Badge: <strong>${esc(st.badge)}</strong></div>
                ${inProgress ? `<div style="margin-top:6px;font-family:var(--font-mono);font-size:11px;font-weight:900;color:var(--teal-dark);">🔖 Bookmark: Ch. ${bm + 1}/${chCount}</div><div style="width:100%;height:6px;background:#e2e8f0;border:1.5px solid #1b2a4a;border-radius:99px;overflow:hidden;margin-top:3px;"><div style="width:${bmPct}%;height:100%;background:var(--teal);"></div></div>` : ""}
                <div style="margin-top:8px;">
                  <span class="btn btn-primary btn-sm" style="display:inline-flex;">${isDone ? "📖 Read Again" : inProgress ? `▶ Continue Ch.${bm + 1}` : "▶ Open Book"}</span>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;

    rootEl.querySelector("#btnBackHome")?.addEventListener("click", () => { gameAudio.playBack(); ctx.goHome(); });
    rootEl.querySelector("#btnLibVoice")?.addEventListener("click", () => { ctx.toggleVoice(); render(); });
    rootEl.querySelector("#btnLibSfx")?.addEventListener("click", () => { ctx.toggleSfx(); render(); });
    rootEl.querySelector("#btnLibBgm")?.addEventListener("click", () => { ctx.toggleBgm("./assets/music/menu.mp3"); render(); });
    rootEl.querySelector("#btnOpenHof")?.addEventListener("click", () => { gameAudio.playClick(); ctx.openHallOfFameModal(); });
    rootEl.querySelector("#btnStoryCelebration")?.addEventListener("click", () => { gameAudio.playClick(); ctx.goCutscene(); });
    rootEl.querySelector("#inpLibSearch")?.addEventListener("input", (e) => {
      const pos = e.target.selectionStart ?? e.target.value.length;
      searchQuery = e.target.value;
      render();
      const restored = rootEl.querySelector("#inpLibSearch");
      if (restored) { restored.focus(); restored.setSelectionRange(pos, pos); }
    });
    rootEl.querySelector("#btnUnreadOnly")?.addEventListener("click", () => {
      gameAudio.playClick();
      unreadOnly = !unreadOnly;
      render();
    });
    rootEl.querySelectorAll("[data-shelf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        gameAudio.playClick();
        searchQuery = "";
        activeShelf = btn.dataset.shelf;
        updateProfile(prof.id, (p) => { p.lastShelf = activeShelf; });
        ctx.refreshState();
        render();
      });
    });
    rootEl.querySelectorAll("[data-story]").forEach((card) => {
      card.addEventListener("click", () => {
        gameAudio.playClick();
        ctx.goStory(card.dataset.story);
      });
    });
  }

  render();
  return () => {};
}
