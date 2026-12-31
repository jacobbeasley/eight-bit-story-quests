/**
 * 8-Bit Story Quests — 30 Illustrated Tiered-Epic Storybooks across 4 Shelves (Ages 6-10)
 * 364 chapters total (8-10 chapters for shorter tales, 15-16 chapters for grand epics).
 */
import { BIBLE_STORIES } from "./stories-bible.js";
import { LEGENDS_STORIES } from "./stories-legends.js";
import { US_HISTORY_STORIES } from "./stories-us.js";
import { WORLD_HISTORY_STORIES } from "./stories-world.js";

export const SHELVES = [
  { id: "bible", name: "Bible Adventures", icon: "📖", color: "#2563eb", bg: "#dbeafe" },
  { id: "legends", name: "Classic Legends", icon: "⚔️", color: "#7c3aed", bg: "#f3e8ff" },
  { id: "us_history", name: "American History", icon: "🦅", color: "#dc2626", bg: "#fee2e2" },
  { id: "world_history", name: "World History", icon: "🌍", color: "#059669", bg: "#d1fae5" }
];

export const STORIES = [
  ...BIBLE_STORIES,
  ...LEGENDS_STORIES,
  ...US_HISTORY_STORIES,
  ...WORLD_HISTORY_STORIES
];

export function getStory(id) {
  return STORIES.find((s) => s.id === id) || STORIES[0];
}
