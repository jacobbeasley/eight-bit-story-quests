/**
 * 8-Bit Story Quests — 66 Illustrated Tiered-Epic Storybooks across 4 Shelves (Ages 6-10)
 * 753 chapters total (8-12 chapters for classic tales, 15-16 chapters for grand epics).
 */
import { BIBLE_STORIES } from "./stories-bible.js";
import { BIBLE_STORIES_2A } from "./stories-bible-2a.js";
import { BIBLE_STORIES_2B } from "./stories-bible-2b.js";
import { LEGENDS_STORIES } from "./stories-legends.js";
import { LEGENDS_STORIES_2A } from "./stories-legends-2a.js";
import { LEGENDS_STORIES_2B } from "./stories-legends-2b.js";
import { US_HISTORY_STORIES } from "./stories-us.js";
import { US_STORIES_2 } from "./stories-us-2.js";
import { WORLD_HISTORY_STORIES } from "./stories-world.js";
import { WORLD_STORIES_2 } from "./stories-world-2.js";

export const SHELVES = [
  { id: "bible", name: "Bible Adventures", icon: "📖", color: "#2563eb", bg: "#dbeafe" },
  { id: "legends", name: "Classic Legends", icon: "⚔️", color: "#7c3aed", bg: "#f3e8ff" },
  { id: "us_history", name: "American History", icon: "🦅", color: "#dc2626", bg: "#fee2e2" },
  { id: "world_history", name: "World History", icon: "🌍", color: "#059669", bg: "#d1fae5" }
];

export const STORIES = [
  ...BIBLE_STORIES,
  ...BIBLE_STORIES_2A,
  ...BIBLE_STORIES_2B,
  ...LEGENDS_STORIES,
  ...LEGENDS_STORIES_2A,
  ...LEGENDS_STORIES_2B,
  ...US_HISTORY_STORIES,
  ...US_STORIES_2,
  ...WORLD_HISTORY_STORIES,
  ...WORLD_STORIES_2
];

export function getStory(id) {
  return STORIES.find((s) => s.id === id) || STORIES[0];
}
