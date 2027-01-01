import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { GAME_CONFIG } from "../src/config.js";
import { SHELVES, STORIES } from "../src/data/stories.js";
import { BACKDROP_PATHS, STORY_SPRITE_PATHS, getChapterScene } from "../src/data/story-scenes.js";
import { createProfile, loadState, updateProfile, addHallOfFameEntry, STORAGE_KEY } from "../src/storage.js";

function makeMemStorage() {
  const map = new Map();
  return { getItem: (k) => (map.has(k) ? map.get(k) : null), setItem: (k, v) => map.set(k, String(v)), removeItem: (k) => map.delete(k) };
}

test("same-origin isolation guard: unique storageKey, cachePrefix, and manifest id", () => {
  assert.equal(GAME_CONFIG.storageKey, "sbq_game_state_v1");
  assert.equal(STORAGE_KEY, "sbq_game_state_v1");
  assert.equal(GAME_CONFIG.cachePrefix, "sbq-pwa-");
  const manifest = JSON.parse(fs.readFileSync(path.resolve("manifest.webmanifest"), "utf8"));
  assert.equal(manifest.id, "/eight-bit-story-quests/");
  const sw = fs.readFileSync(path.resolve("sw.js"), "utf8");
  assert.ok(sw.includes('const CACHE_PREFIX = "sbq-pwa-"'));
});

test("all 4 shelves and all 66 stories (22 Bible, 16 Legends, 14 US, 14 World) have valid chapters & quizzes", () => {
  assert.equal(SHELVES.length, 4);
  assert.equal(STORIES.length, 66);
  assert.equal(STORIES.filter((s) => s.shelf === "bible").length, 22);
  assert.equal(STORIES.filter((s) => s.shelf === "legends").length, 16);
  assert.equal(STORIES.filter((s) => s.shelf === "us_history").length, 14);
  assert.equal(STORIES.filter((s) => s.shelf === "world_history").length, 14);
  const seenIds = new Set();
  let epicCount = 0;
  let totalChapters = 0;
  for (const st of STORIES) {
    assert.ok(!seenIds.has(st.id), `Duplicate story id: ${st.id}`);
    seenIds.add(st.id);
    assert.ok(st.pages.length >= 8, `${st.id} needs >= 8 chapters`);
    if (st.pages.length >= 15) epicCount++;
    totalChapters += st.pages.length;
    for (let i = 0; i < st.pages.length; i++) {
      assert.ok(st.pages[i].text.includes("\n\n"), `${st.id} ch.${i + 1} should have multi-paragraph fairytale prose`);
    }
    assert.ok(st.quiz.length >= 4, `${st.id} needs >= 4 quiz questions`);
    for (const q of st.quiz) {
      assert.ok(q.q && q.a && q.wrong.length === 3);
    }
  }
  assert.ok(epicCount >= 15, `Expected >= 15 grand epics (15+ chapters), got ${epicCount}`);
  assert.ok(totalChapters >= 750, `Expected >= 750 total chapters, got ${totalChapters}`);
});

test("profile, completed stories star tally, and Hall of Fame persistence", () => {
  const mem = makeMemStorage();
  const { profile } = createProfile("Thea", "thea", mem);
  updateProfile(profile.id, (p) => { p.completedStoryIds.push("adam-and-eve", "queen-esther"); }, mem);
  assert.equal(loadState(mem).profiles[0].totalStars, 6);
  addHallOfFameEntry({ name: "Thea", heroId: "thea", stars: 6, storiesRead: 2 }, mem);
  assert.equal(loadState(mem).hallOfFame[0].stars, 6);
});

test("every chapter of all 66 stories maps to an existing 8-bit backdrop and valid story sprites", () => {
  for (const [k, rel] of Object.entries(BACKDROP_PATHS)) {
    assert.ok(fs.existsSync(path.resolve(rel)), `Missing backdrop ${k}: ${rel}`);
  }
  for (const [k, rel] of Object.entries(STORY_SPRITE_PATHS)) {
    assert.ok(fs.existsSync(path.resolve(rel)), `Missing story sprite ${k}: ${rel}`);
  }
  for (const st of STORIES) {
    const seenBgs = [];
    for (let i = 0; i < st.pages.length; i++) {
      const sc = getChapterScene(st.id, i, st.pages.length);
      assert.ok(BACKDROP_PATHS[sc.bg], `Invalid backdrop ${sc.bg} on ${st.id} ch.${i + 1}`);
      if (i > 0) {
        assert.notEqual(sc.bg, seenBgs[i - 1], `Consecutive duplicate backdrop "${sc.bg}" on ${st.id} ch.${i} -> ch.${i + 1}!`);
      }
      if (i >= 3) {
        const isAbab = sc.bg === seenBgs[i - 2] && seenBgs[i - 1] === seenBgs[i - 3];
        assert.ok(!isAbab, `A-B-A-B backdrop ping-pong "${seenBgs[i - 3]}/${seenBgs[i - 2]}" on ${st.id} ch.${i - 2}..${i + 1}!`);
      }
      seenBgs.push(sc.bg);
      for (const actor of sc.cast || []) {
        assert.ok(fs.existsSync(path.resolve(actor.sprite)), `Missing cast sprite ${actor.sprite} on ${st.id} ch.${i + 1}`);
      }
    }
  }
});
