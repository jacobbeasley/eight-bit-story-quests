import { STORY_SPRITE_PATHS as S } from "./story-assets.js";

export const SCENES_BIBLE = {
  // ==================== BIBLE ADVENTURES (12) ====================
  "adam-and-eve": [
    { chapters: [0, 3], bg: "creation_cosmos", fx: "divine_rays", cam: "zoomIn", cast: [], heroX: 0.20 },
    { chapters: [4, 4], bg: "galilee_shore", fx: "birds", cast: [
      { sprite: S.sea_gulls_fish, x: 0.44, y: -64, lane: "back", size: 78, anim: "soar", phase: 0.0 },
      { sprite: S.bald_eagle, x: 0.64, y: -88, lane: "back", size: 76, anim: "soar", flip: true, phase: 1.5 },
      { sprite: S.giant_whale_fish, x: 0.76, y: 12, lane: "back", size: 118, anim: "swim", phase: 0.6 },
      { sprite: S.sea_gulls_fish, x: 0.38, y: 6, lane: "mid", size: 74, anim: "bob", phase: 1.1 },
      { sprite: S.white_dove, x: 0.50, y: -52, lane: "mid", size: 58, anim: "soar", phase: 2.3 }
    ], heroX: 0.20 },
    { chapters: [5, 5], bg: "garden_eden", fx: "sunbeams", cast: [
      { sprite: S.ark_animals, x: 0.36, lane: "back", size: 96, anim: "bob", phase: 0.4 },
      { sprite: S.zebra_pair, x: 0.52, lane: "back", size: 88, anim: "nod", phase: 1.6 },
      { sprite: S.wild_deer, x: 0.68, lane: "back", size: 84, anim: "bob", flip: true, phase: 2.7 },
      { sprite: S.brown_bear, x: 0.84, lane: "back", size: 86, anim: "nod", flip: true, phase: 0.9 },
      { sprite: S.lion, x: 0.44, lane: "mid", size: 86, anim: "nod", phase: 1.2 },
      { sprite: S.sheep_flock, x: 0.60, lane: "mid", size: 78, anim: "bob", phase: 2.2 },
      { sprite: S.baby_lambs, x: 0.76, lane: "mid", size: 70, anim: "bob", flip: true, phase: 3.1 }
    ], heroX: 0.18 },
    { chapters: [6, 7], bg: "garden_eden", fx: "sunbeams", cast: [
      { sprite: S.white_dove, x: 0.58, y: -84, lane: "back", size: 58, anim: "soar", phase: 0.4 },
      { sprite: S.wild_deer, x: 0.74, lane: "back", size: 82, anim: "nod", flip: true, phase: 1.2 },
      { sprite: S.villager_traveler, x: 0.46, lane: "mid", size: 88, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [8, 8], bg: "eden_waterfall_grove", fx: "birds", cast: [
      { sprite: S.ark_animals, x: 0.54, lane: "back", size: 96, anim: "walk", flip: true, phase: 0.6 },
      { sprite: S.zebra_pair, x: 0.70, lane: "back", size: 88, anim: "walk", flip: true, phase: 1.9 },
      { sprite: S.galloping_horse, x: 0.84, lane: "back", size: 90, anim: "gallop", flip: true, phase: 2.8 },
      { sprite: S.bald_eagle, x: 0.62, y: -88, lane: "back", size: 72, anim: "soar", flip: true, phase: 0.2 },
      { sprite: S.villager_traveler, x: 0.40, lane: "mid", size: 88, anim: "bob", phase: 0.0 },
      { sprite: S.cattle_ox, x: 0.58, lane: "mid", size: 84, anim: "walk", flip: true, phase: 1.3 },
      { sprite: S.baby_lambs, x: 0.74, lane: "mid", size: 72, anim: "bob", flip: true, phase: 2.4 }
    ], heroX: 0.18 },
    { chapters: [9, 9], bg: "garden_eden", fx: "sunbeams", cast: [
      { sprite: S.white_dove, x: 0.68, y: -84, lane: "back", size: 58, anim: "soar", phase: 0.5 },
      { sprite: S.baby_lambs, x: 0.80, lane: "back", size: 72, anim: "nod", flip: true, phase: 2.2 },
      { sprite: S.villager_traveler, x: 0.46, lane: "mid", size: 88, anim: "bob", phase: 0.0 },
      { sprite: S.biblical_woman, x: 0.62, lane: "mid", size: 88, anim: "bob", flip: true, phase: 1.4 }
    ], heroX: 0.22 },
    { chapters: [10, 12], bg: "garden_eden", fx: "clouds", tint: "rgba(30,41,59,0.34)", cast: [
      { sprite: S.villager_traveler, x: 0.40, lane: "back", size: 82, anim: "idle", phase: 0.7 },
      { sprite: S.biblical_woman, x: 0.54, lane: "mid", size: 86, anim: "idle", phase: 0.0 },
      { sprite: S.serpent_vine, x: 0.74, lane: "mid", size: 88, anim: "bob", flip: true, phase: 1.5 }
    ], heroX: 0.22 },
    { chapters: [13, 14], bg: "judean_hills_valley", fx: "embers", tint: "rgba(217,119,6,0.16)", cast: [
      { sprite: S.angel_radiant, x: 0.42, y: -14, lane: "back", size: 98, anim: "float", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.64, lane: "mid", size: 84, anim: "walk", phase: 0.8 },
      { sprite: S.biblical_woman, x: 0.78, lane: "mid", size: 84, anim: "walk", phase: 2.0 }
    ], heroX: 0.20 }
  ],
  "noahs-ark": [
    { chapters: [0, 0], bg: "judean_hills_valley", fx: "clouds", cast: [
      { sprite: S.villager_traveler, x: 0.54, lane: "back", size: 80, anim: "nod", phase: 0.5 },
      { sprite: S.campfire_brazier, x: 0.68, lane: "back", size: 64, anim: "bob", phase: 1.2 },
      { sprite: S.shepherd, x: 0.42, lane: "mid", size: 88, anim: "walk", phase: 0.0 }
    ], heroX: 0.18 },
    { chapters: [1, 2], bg: "judean_hills_valley", fx: "clouds", cast: [
      { sprite: S.noahs_ark_boat, x: 0.78, lane: "back", size: 138, anim: "idle" },
      { sprite: S.wooden_barrel_crates, x: 0.56, lane: "back", size: 68, anim: "idle" },
      { sprite: S.shepherd, x: 0.38, lane: "mid", size: 86, anim: "bob", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.50, lane: "mid", size: 82, anim: "bob", phase: 1.5 },
      { sprite: S.ancient_scroll, x: 0.44, y: -42, lane: "mid", size: 54, anim: "float", phase: 0.8 }
    ], heroX: 0.18 },
    { chapters: [3, 3], bg: "galilee_shore", fx: "clouds", tint: "rgba(51,65,85,0.16)", cast: [
      { sprite: S.noahs_ark_boat, x: 0.82, lane: "back", size: 134, anim: "idle" },
      { sprite: S.zebra_pair, x: 0.36, lane: "back", size: 88, anim: "walk", phase: 0.4 },
      { sprite: S.ark_animals, x: 0.50, lane: "back", size: 96, anim: "walk", phase: 1.6 },
      { sprite: S.brown_bear, x: 0.64, lane: "back", size: 86, anim: "walk", phase: 2.8 },
      { sprite: S.lion, x: 0.42, lane: "mid", size: 84, anim: "walk", phase: 0.9 },
      { sprite: S.baby_lambs, x: 0.56, lane: "mid", size: 74, anim: "walk", phase: 2.1 },
      { sprite: S.shepherd, x: 0.70, lane: "mid", size: 86, anim: "nod", flip: true, phase: 0.0 },
      { sprite: S.white_dove, x: 0.58, y: -92, lane: "back", size: 58, anim: "soar", phase: 0.3 }
    ], heroX: 0.16 },
    { chapters: [4, 4], bg: "ship_deck_view", fx: "rain", tint: "rgba(30,41,59,0.22)", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.84, lane: "back", size: 76, anim: "idle" },
      { sprite: S.cattle_ox, x: 0.68, lane: "back", size: 86, anim: "nod", flip: true, phase: 1.1 },
      { sprite: S.shepherd, x: 0.40, lane: "mid", size: 86, anim: "nod", phase: 0.0 },
      { sprite: S.biblical_woman, x: 0.52, lane: "mid", size: 86, anim: "nod", flip: true, phase: 1.7 },
      { sprite: S.baby_lambs, x: 0.62, lane: "mid", size: 70, anim: "bob", phase: 2.6 }
    ], heroX: 0.18 },
    { chapters: [5, 5], bg: "ocean_voyage", fx: "lightning", cam: "sway", tint: "rgba(15,23,42,0.34)", cast: [
      { sprite: S.noahs_ark_boat, x: 0.62, y: 10, lane: "back", size: 148, anim: "bob" }
    ], heroX: 0.18 },
    { chapters: [6, 6], bg: "ship_deck_view", fx: "rain", cam: "sway", tint: "rgba(30,41,59,0.18)", cast: [
      { sprite: S.galloping_horse, x: 0.78, lane: "back", size: 92, anim: "nod", flip: true, phase: 0.7 },
      { sprite: S.cattle_ox, x: 0.62, lane: "back", size: 86, anim: "nod", phase: 2.2 },
      { sprite: S.wooden_barrel_crates, x: 0.44, lane: "back", size: 70, anim: "idle" },
      { sprite: S.shepherd, x: 0.38, lane: "mid", size: 86, anim: "bob", phase: 0.0 },
      { sprite: S.biblical_woman, x: 0.52, lane: "mid", size: 84, anim: "nod", phase: 1.4 },
      { sprite: S.baby_lambs, x: 0.68, lane: "mid", size: 72, anim: "bob", phase: 3.1 }
    ], heroX: 0.18 },
    { chapters: [7, 8], bg: "galilee_shore", fx: "sunbeams", cast: [
      { sprite: S.noahs_ark_boat, x: 0.74, lane: "back", size: 128, anim: "idle" },
      { sprite: S.shepherd, x: 0.44, lane: "mid", size: 86, anim: "nod", phase: 0.0 },
      { sprite: S.biblical_woman, x: 0.56, lane: "mid", size: 84, anim: "nod", flip: true, phase: 1.4 },
      { sprite: S.white_dove, x: 0.50, y: -90, lane: "back", size: 62, anim: "soar", phase: 0.0 }
    ], heroX: 0.20 },
    { chapters: [9, 9], bg: "judean_hills_valley", fx: "rainbow", cast: [
      { sprite: S.noahs_ark_boat, x: 0.86, lane: "back", size: 118, anim: "idle" },
      { sprite: S.wild_deer, x: 0.34, lane: "back", size: 82, anim: "bob", phase: 0.5 },
      { sprite: S.zebra_pair, x: 0.48, lane: "back", size: 86, anim: "bob", phase: 1.8 },
      { sprite: S.ark_animals, x: 0.64, lane: "back", size: 96, anim: "bob", phase: 3.1 },
      { sprite: S.shepherd, x: 0.40, lane: "mid", size: 86, anim: "bob", phase: 0.0 },
      { sprite: S.biblical_woman, x: 0.54, lane: "mid", size: 84, anim: "bob", phase: 1.2 },
      { sprite: S.lion, x: 0.70, lane: "mid", size: 84, anim: "nod", phase: 2.4 },
      { sprite: S.galloping_horse, x: 0.84, lane: "mid", size: 90, anim: "gallop", flip: true, phase: 0.8 },
      { sprite: S.white_dove, x: 0.52, y: -92, lane: "back", size: 60, anim: "soar", phase: 0.2 }
    ], heroX: 0.16 }
  ],
  "josephs-coat": [
    { chapters: [0, 2], bg: "judean_hills_valley", fx: "sunbeams", cast: [
      { sprite: S.shepherd, x: 0.38, lane: "back", size: 86, anim: "nod", phase: 0.4 },
      { sprite: S.sheep_flock, x: 0.70, lane: "back", size: 80, anim: "nod", phase: 1.4 },
      { sprite: S.baby_lambs, x: 0.84, lane: "back", size: 70, anim: "bob", flip: true, phase: 2.6 },
      { sprite: S.joseph_colorful_coat, x: 0.52, lane: "mid", size: 90, anim: "bob", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.66, lane: "mid", size: 84, anim: "idle", flip: true, phase: 1.9 }
    ], heroX: 0.20 },
    { chapters: [3, 4], bg: "egypt_desert", fx: "desert_shimmer", cast: [
      { sprite: S.villager_traveler, x: 0.60, lane: "back", size: 84, anim: "nod", flip: true, phase: 0.6 },
      { sprite: S.sheep_flock, x: 0.82, lane: "back", size: 76, anim: "nod", phase: 1.1 },
      { sprite: S.joseph_colorful_coat, x: 0.44, lane: "mid", size: 88, anim: "walk", phase: 0.0 },
      { sprite: S.shepherd, x: 0.72, lane: "mid", size: 84, anim: "bob", flip: true, phase: 1.8 }
    ], heroX: 0.20 },
    { chapters: [5, 5], bg: "nile_riverbank", fx: "desert_shimmer", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.38, lane: "back", size: 68, anim: "idle" },
      { sprite: S.camel_caravan, x: 0.58, lane: "back", size: 108, anim: "walk", phase: 0.5 },
      { sprite: S.camel_caravan, x: 0.82, lane: "back", size: 104, anim: "walk", phase: 1.9 },
      { sprite: S.joseph_colorful_coat, x: 0.46, lane: "mid", size: 86, anim: "walk", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.68, lane: "mid", size: 84, anim: "walk", flip: true, phase: 1.3 },
      { sprite: S.treasure_chest, x: 0.80, lane: "mid", size: 64, anim: "idle" }
    ], heroX: 0.18 },
    { chapters: [6, 8], bg: "stone_dungeon", fx: "torch", tint: "rgba(15,23,42,0.28)", cast: [
      { sprite: S.ancient_scroll, x: 0.72, y: -22, lane: "back", size: 60, anim: "float", phase: 0.9 },
      { sprite: S.villager_traveler, x: 0.46, lane: "mid", size: 86, anim: "nod", phase: 0.0 },
      { sprite: S.egyptian_scribe, x: 0.64, lane: "mid", size: 84, anim: "nod", flip: true, phase: 1.6 }
    ], heroX: 0.22 },
    { chapters: [9, 10], bg: "persian_palace", fx: "sunbeams", cast: [
      { sprite: S.cattle_ox, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 2.3 },
      { sprite: S.egyptian_scribe, x: 0.54, lane: "back", size: 84, anim: "nod", flip: true, phase: 1.1 },
      { sprite: S.ancient_scroll, x: 0.66, y: -34, lane: "back", size: 58, anim: "float", phase: 0.4 },
      { sprite: S.villager_traveler, x: 0.44, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.pharaoh_ruler, x: 0.76, lane: "mid", size: 96, anim: "nod", flip: true, phase: 1.5 }
    ], heroX: 0.20 },
    { chapters: [11, 13], bg: "egypt_desert", fx: "sunbeams", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.36, lane: "back", size: 72, anim: "idle" },
      { sprite: S.egyptian_scribe, x: 0.54, lane: "back", size: 82, anim: "nod", phase: 1.3 },
      { sprite: S.donkey, x: 0.84, lane: "back", size: 82, anim: "nod", flip: true, phase: 2.5 },
      { sprite: S.joseph_colorful_coat, x: 0.44, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.loaves_and_fish_basket, x: 0.58, lane: "mid", size: 68, anim: "idle" },
      { sprite: S.shepherd, x: 0.72, lane: "mid", size: 86, anim: "nod", flip: true, phase: 1.7 }
    ], heroX: 0.18 },
    { chapters: [14, 15], bg: "persian_palace", fx: "fireflies", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 84, anim: "bob", phase: 0.5 },
      { sprite: S.banquet_table, x: 0.60, lane: "back", size: 96, anim: "idle" },
      { sprite: S.pharaoh_ruler, x: 0.74, lane: "back", size: 90, anim: "nod", flip: true, phase: 2.6 },
      { sprite: S.cheering_villager_b, x: 0.84, lane: "back", size: 84, anim: "bob", flip: true, phase: 1.8 },
      { sprite: S.joseph_colorful_coat, x: 0.46, lane: "mid", size: 92, anim: "bob", phase: 0.0 },
      { sprite: S.shepherd, x: 0.64, lane: "mid", size: 88, anim: "bob", flip: true, phase: 1.2 },
      { sprite: S.boy_shepherd, x: 0.78, lane: "mid", size: 80, anim: "bob", flip: true, phase: 2.1 }
    ], heroX: 0.18 }
  ],
  "david-goliath": [
    { chapters: [0, 0], bg: "judean_hills_valley", fx: "birds", cast: [
      { sprite: S.sheep_flock, x: 0.66, lane: "back", size: 82, anim: "nod", phase: 0.8 },
      { sprite: S.baby_lambs, x: 0.82, lane: "back", size: 72, anim: "bob", flip: true, phase: 2.0 },
      { sprite: S.boy_shepherd, x: 0.46, lane: "mid", size: 86, anim: "bob", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [1, 2], bg: "judean_hills_valley", fx: "clouds", cam: "shake", tint: "rgba(180,83,9,0.12)", cast: [
      { sprite: S.royal_banner_tent, x: 0.36, lane: "back", size: 96, anim: "idle" },
      { sprite: S.medieval_knight_b, x: 0.48, lane: "back", size: 84, anim: "bob", phase: 0.6 },
      { sprite: S.roman_guard, x: 0.64, lane: "back", size: 86, anim: "nod", flip: true, phase: 1.9 },
      { sprite: S.royal_banner_tent, x: 0.86, lane: "back", size: 96, anim: "idle", flip: true },
      { sprite: S.royal_king, x: 0.40, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.roman_guard, x: 0.56, lane: "mid", size: 82, anim: "idle", phase: 2.5 },
      { sprite: S.goliath_giant, x: 0.76, lane: "mid", size: 128, anim: "bob", flip: true, phase: 1.1 }
    ], heroX: 0.16 },
    { chapters: [3, 4], bg: "judean_hills_valley", fx: "clouds", tint: "rgba(180,83,9,0.10)", cast: [
      { sprite: S.royal_banner_tent, x: 0.36, lane: "back", size: 92, anim: "idle" },
      { sprite: S.loaves_and_fish_basket, x: 0.54, lane: "back", size: 68, anim: "idle" },
      { sprite: S.roman_guard, x: 0.66, lane: "back", size: 84, anim: "idle", phase: 1.4 },
      { sprite: S.boy_shepherd, x: 0.44, lane: "mid", size: 84, anim: "walk", phase: 0.0 },
      { sprite: S.goliath_giant, x: 0.78, lane: "mid", size: 126, anim: "bob", flip: true, phase: 0.9 }
    ], heroX: 0.18 },
    { chapters: [5, 6], bg: "ancient_town_courtyard", fx: "torch", cast: [
      { sprite: S.royal_banner_tent, x: 0.84, lane: "back", size: 90, anim: "idle" },
      { sprite: S.boy_shepherd, x: 0.46, lane: "mid", size: 84, anim: "nod", phase: 0.0 },
      { sprite: S.royal_king, x: 0.68, lane: "mid", size: 94, anim: "nod", flip: true, phase: 1.2 }
    ], heroX: 0.22 },
    { chapters: [7, 7], bg: "eden_waterfall_grove", fx: "sunbeams", cam: "zoomIn", cast: [
      { sprite: S.white_dove, x: 0.74, y: -78, lane: "back", size: 56, anim: "soar", phase: 0.7 },
      { sprite: S.boy_shepherd, x: 0.54, lane: "mid", size: 88, anim: "nod", phase: 0.0 }
    ], heroX: 0.24 },
    { chapters: [8, 9], bg: "judean_hills_valley", fx: "sparks", cam: "shake", cast: [
      { sprite: S.royal_banner_tent, x: 0.34, lane: "back", size: 90, anim: "idle" },
      { sprite: S.cheering_villager_a, x: 0.50, lane: "back", size: 82, anim: "bob", phase: 0.5 },
      { sprite: S.cheering_villager_b, x: 0.62, lane: "back", size: 82, anim: "bob", phase: 1.7 },
      { sprite: S.roman_guard, x: 0.86, lane: "back", size: 84, anim: "walk", flip: true, phase: 2.3 },
      { sprite: S.boy_shepherd, x: 0.42, lane: "mid", size: 88, anim: "bob", phase: 0.0 },
      { sprite: S.goliath_giant, x: 0.74, lane: "mid", size: 124, anim: "fall", flip: true, phase: 0.8 }
    ], heroX: 0.18 }
  ],
  "daniel-lions": [
    { chapters: [0, 2], bg: "persian_palace", fx: "torch", cast: [
      { sprite: S.villager_traveler, x: 0.36, lane: "back", size: 82, anim: "nod", phase: 1.2 },
      { sprite: S.ancient_scroll, x: 0.58, y: -36, lane: "back", size: 58, anim: "float", phase: 0.5 },
      { sprite: S.egyptian_scribe, x: 0.84, lane: "back", size: 82, anim: "nod", flip: true, phase: 2.4 },
      { sprite: S.shepherd, x: 0.48, lane: "mid", size: 86, anim: "nod", phase: 0.0 },
      { sprite: S.royal_king, x: 0.72, lane: "mid", size: 92, anim: "nod", flip: true, phase: 1.6 }
    ], heroX: 0.20 },
    { chapters: [3, 3], bg: "upper_room_table", fx: "sunbeams", cast: [
      { sprite: S.shepherd, x: 0.54, lane: "mid", size: 88, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [4, 4], bg: "ancient_town_courtyard", fx: "clouds", cast: [
      { sprite: S.shepherd, x: 0.44, lane: "back", size: 84, anim: "nod", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.66, lane: "mid", size: 84, anim: "walk", flip: true, phase: 0.8 },
      { sprite: S.roman_guard, x: 0.80, lane: "mid", size: 86, anim: "walk", flip: true, phase: 1.9 }
    ], heroX: 0.22 },
    { chapters: [5, 5], bg: "persian_palace", fx: "torch", tint: "rgba(194,65,12,0.20)", cast: [
      { sprite: S.shepherd, x: 0.40, lane: "back", size: 84, anim: "idle", phase: 0.4 },
      { sprite: S.roman_guard, x: 0.54, lane: "mid", size: 86, anim: "walk", phase: 1.3 },
      { sprite: S.royal_king, x: 0.74, lane: "mid", size: 92, anim: "idle", flip: true, phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [6, 7], bg: "stone_dungeon", fx: "divine_rays", tint: "rgba(15,23,42,0.25)", cast: [
      { sprite: S.lion, x: 0.56, lane: "back", size: 84, anim: "nod", flip: true, phase: 0.8 },
      { sprite: S.angel_radiant, x: 0.66, y: -22, lane: "back", size: 98, anim: "float", phase: 0.0 },
      { sprite: S.lion, x: 0.84, lane: "back", size: 82, anim: "nod", flip: true, phase: 2.3 },
      { sprite: S.shepherd, x: 0.42, lane: "mid", size: 86, anim: "idle", phase: 0.4 },
      { sprite: S.lion, x: 0.74, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.6 }
    ], heroX: 0.18 },
    { chapters: [8, 8], bg: "sunrise_tomb", fx: "sunbeams", tint: "rgba(251,146,60,0.16)", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 82, anim: "bob", phase: 0.6 },
      { sprite: S.lion, x: 0.74, lane: "back", size: 80, anim: "nod", flip: true, phase: 1.2 },
      { sprite: S.lion, x: 0.86, lane: "back", size: 78, anim: "nod", flip: true, phase: 2.5 },
      { sprite: S.shepherd, x: 0.48, lane: "mid", size: 88, anim: "bob", phase: 0.0 },
      { sprite: S.royal_king, x: 0.64, lane: "mid", size: 90, anim: "bob", flip: true, phase: 1.4 }
    ], heroX: 0.18 }
  ],
  "jonah-fish": [
    { chapters: [0, 0], bg: "ancient_town_courtyard", fx: "clouds", cast: [
      { sprite: S.ancient_scroll, x: 0.66, y: -26, lane: "back", size: 58, anim: "float", phase: 0.5 },
      { sprite: S.shepherd, x: 0.46, lane: "mid", size: 86, anim: "walk", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [1, 1], bg: "galilee_shore", fx: "clouds", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.56, lane: "back", size: 70, anim: "idle" },
      { sprite: S.sea_gulls_fish, x: 0.64, y: -84, lane: "back", size: 72, anim: "soar", phase: 0.8 },
      { sprite: S.ship, x: 0.78, y: 4, lane: "back", size: 128, anim: "bob", phase: 0.0 },
      { sprite: S.shepherd, x: 0.42, lane: "mid", size: 86, anim: "walk", phase: 0.3 },
      { sprite: S.villager_traveler, x: 0.64, lane: "mid", size: 82, anim: "bob", flip: true, phase: 1.6 }
    ], heroX: 0.18 },
    { chapters: [2, 2], bg: "ship_deck_view", fx: "lightning", cam: "sway", tint: "rgba(15,23,42,0.32)", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.44, lane: "back", size: 74, anim: "bob", phase: 0.4 },
      { sprite: S.wooden_barrel_crates, x: 0.82, lane: "back", size: 70, anim: "bob", phase: 1.9 },
      { sprite: S.shepherd, x: 0.40, lane: "mid", size: 84, anim: "idle", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.58, lane: "mid", size: 86, anim: "bob", flip: true, phase: 1.1 },
      { sprite: S.merry_man_friar, x: 0.74, lane: "mid", size: 84, anim: "bob", flip: true, phase: 2.3 }
    ], heroX: 0.18 },
    { chapters: [3, 3], bg: "ocean_voyage", fx: "lightning", cam: "sway", tint: "rgba(15,23,42,0.34)", cast: [
      { sprite: S.sea_gulls_fish, x: 0.42, y: -74, lane: "back", size: 68, anim: "soar", phase: 1.2 },
      { sprite: S.ship, x: 0.62, y: 12, lane: "back", size: 138, anim: "bob", phase: 0.0 }
    ], heroX: 0.18 },
    { chapters: [4, 4], bg: "ship_deck_view", fx: "rain", cam: "sway", tint: "rgba(15,23,42,0.26)", cast: [
      { sprite: S.villager_traveler, x: 0.52, lane: "back", size: 84, anim: "bob", phase: 0.7 },
      { sprite: S.wooden_barrel_crates, x: 0.82, lane: "back", size: 72, anim: "idle" },
      { sprite: S.villager_traveler, x: 0.42, lane: "mid", size: 86, anim: "nod", phase: 1.8 },
      { sprite: S.shepherd, x: 0.68, lane: "mid", size: 84, anim: "fall", phase: 0.0 }
    ], heroX: 0.18 },
    { chapters: [5, 6], bg: "underwater_deep", fx: "bubbles", cast: [
      { sprite: S.giant_whale_fish, x: 0.68, y: -20, lane: "back", size: 140, anim: "swim", phase: 0.0 },
      { sprite: S.sea_gulls_fish, x: 0.84, y: 16, lane: "back", size: 68, anim: "swim", flip: true, phase: 1.4 },
      { sprite: S.shepherd, x: 0.42, y: -10, lane: "mid", size: 78, anim: "float", phase: 0.6 }
    ], heroX: 0.18 },
    { chapters: [7, 7], bg: "galilee_shore", fx: "sunbeams", cast: [
      { sprite: S.sea_gulls_fish, x: 0.62, y: -82, lane: "back", size: 70, anim: "soar", phase: 1.6 },
      { sprite: S.giant_whale_fish, x: 0.78, y: 6, lane: "back", size: 112, anim: "bob", phase: 0.8 },
      { sprite: S.shepherd, x: 0.46, lane: "mid", size: 86, anim: "bob", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [8, 8], bg: "ancient_town_courtyard", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.54, lane: "back", size: 82, anim: "nod", flip: true, phase: 0.6 },
      { sprite: S.biblical_woman, x: 0.70, lane: "back", size: 82, anim: "nod", flip: true, phase: 2.7 },
      { sprite: S.cheering_villager_b, x: 0.84, lane: "back", size: 82, anim: "nod", flip: true, phase: 1.9 },
      { sprite: S.shepherd, x: 0.40, lane: "mid", size: 86, anim: "nod", phase: 0.0 },
      { sprite: S.royal_king, x: 0.62, lane: "mid", size: 90, anim: "nod", flip: true, phase: 1.2 },
      { sprite: S.villager_traveler, x: 0.78, lane: "mid", size: 84, anim: "bob", flip: true, phase: 2.1 }
    ], heroX: 0.18 }
  ],
  "queen-esther": [
    { chapters: [0, 1], bg: "persian_palace", fx: "sunbeams", cast: [
      { sprite: S.shepherd, x: 0.36, lane: "back", size: 84, anim: "nod", phase: 0.6 },
      { sprite: S.biblical_woman, x: 0.84, lane: "back", size: 82, anim: "nod", flip: true, phase: 1.9 },
      { sprite: S.queen_esther, x: 0.52, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.royal_king, x: 0.72, lane: "mid", size: 94, anim: "nod", flip: true, phase: 1.2 }
    ], heroX: 0.20 },
    { chapters: [2, 3], bg: "ancient_town_courtyard", fx: "clouds", cast: [
      { sprite: S.ancient_scroll, x: 0.60, y: -34, lane: "back", size: 58, anim: "float", phase: 0.4 },
      { sprite: S.roman_guard, x: 0.84, lane: "back", size: 84, anim: "idle", flip: true, phase: 1.7 },
      { sprite: S.villager_traveler, x: 0.44, lane: "mid", size: 86, anim: "idle", phase: 0.0 },
      { sprite: S.roman_guard, x: 0.70, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.1 }
    ], heroX: 0.22 },
    { chapters: [4, 5], bg: "upper_room_table", fx: "torch", tint: "rgba(30,27,75,0.22)", cast: [
      { sprite: S.villager_traveler, x: 0.74, lane: "back", size: 84, anim: "nod", flip: true, phase: 1.3 },
      { sprite: S.queen_esther, x: 0.52, lane: "mid", size: 90, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [6, 6], bg: "persian_palace", fx: "divine_rays", cam: "zoomIn", cast: [
      { sprite: S.roman_guard, x: 0.86, lane: "back", size: 84, anim: "idle", flip: true, phase: 1.4 },
      { sprite: S.queen_esther, x: 0.46, lane: "mid", size: 92, anim: "walk", phase: 0.0 },
      { sprite: S.royal_king, x: 0.72, lane: "mid", size: 94, anim: "nod", flip: true, phase: 0.9 }
    ], heroX: 0.22 },
    { chapters: [7, 9], bg: "persian_palace", fx: "fireflies", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 82, anim: "bob", phase: 0.5 },
      { sprite: S.galloping_horse, x: 0.48, lane: "back", size: 84, anim: "nod", phase: 2.5 },
      { sprite: S.banquet_table, x: 0.62, lane: "back", size: 96, anim: "idle" },
      { sprite: S.cheering_villager_b, x: 0.84, lane: "back", size: 82, anim: "bob", flip: true, phase: 1.8 },
      { sprite: S.queen_esther, x: 0.44, lane: "mid", size: 90, anim: "bob", phase: 0.0 },
      { sprite: S.shepherd, x: 0.62, lane: "mid", size: 86, anim: "bob", phase: 1.1 },
      { sprite: S.royal_king, x: 0.78, lane: "mid", size: 92, anim: "bob", flip: true, phase: 2.1 }
    ], heroX: 0.18 }
  ],
  "birth-of-jesus": [
    { chapters: [0, 3], bg: "ancient_town_courtyard", fx: "divine_rays", cast: [
      { sprite: S.angel_radiant, x: 0.70, y: -16, lane: "back", size: 98, anim: "float", flip: true, phase: 0.8 },
      { sprite: S.biblical_woman, x: 0.46, lane: "mid", size: 88, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [4, 6], bg: "bethlehem_night", fx: "stars", cast: [
      { sprite: S.donkey, x: 0.74, lane: "back", size: 82, anim: "walk", phase: 1.2 },
      { sprite: S.roman_guard, x: 0.86, lane: "back", size: 80, anim: "idle", flip: true, phase: 2.4 },
      { sprite: S.shepherd, x: 0.46, lane: "mid", size: 84, anim: "walk", phase: 0.0 },
      { sprite: S.biblical_woman, x: 0.60, lane: "mid", size: 84, anim: "walk", phase: 1.0 }
    ], heroX: 0.20 },
    { chapters: [7, 8], bg: "manger_stable", fx: "star_glow", cast: [
      { sprite: S.cattle_ox, x: 0.36, lane: "back", size: 84, anim: "nod", phase: 0.7 },
      { sprite: S.donkey, x: 0.82, lane: "back", size: 82, anim: "nod", flip: true, phase: 1.9 },
      { sprite: S.biblical_woman, x: 0.44, lane: "mid", size: 86, anim: "nod", phase: 0.0 },
      { sprite: S.manger_baby, x: 0.58, lane: "mid", size: 78, anim: "bob", phase: 0.5 },
      { sprite: S.shepherd, x: 0.72, lane: "mid", size: 86, anim: "nod", flip: true, phase: 1.4 }
    ], heroX: 0.18 },
    { chapters: [9, 11], bg: "bethlehem_night", fx: "divine_rays", cast: [
      { sprite: S.angel_radiant, x: 0.42, y: -88, lane: "back", size: 82, anim: "float", phase: 0.0 },
      { sprite: S.angel_radiant, x: 0.60, y: -96, lane: "back", size: 90, anim: "float", phase: 1.2 },
      { sprite: S.angel_radiant, x: 0.78, y: -86, lane: "back", size: 82, anim: "float", flip: true, phase: 2.4 },
      { sprite: S.sheep_flock, x: 0.50, lane: "back", size: 78, anim: "bob", phase: 0.7 },
      { sprite: S.campfire_brazier, x: 0.72, lane: "back", size: 66, anim: "bob", phase: 1.8 },
      { sprite: S.shepherd, x: 0.38, lane: "mid", size: 86, anim: "nod", phase: 0.3 },
      { sprite: S.boy_shepherd, x: 0.58, lane: "mid", size: 82, anim: "bob", flip: true, phase: 1.5 },
      { sprite: S.baby_lambs, x: 0.80, lane: "mid", size: 70, anim: "bob", flip: true, phase: 2.7 }
    ], heroX: 0.16 },
    { chapters: [12, 13], bg: "manger_stable", fx: "star_glow", cast: [
      { sprite: S.cattle_ox, x: 0.34, lane: "back", size: 82, anim: "nod", phase: 0.6 },
      { sprite: S.wise_man_magi, x: 0.64, lane: "back", size: 88, anim: "nod", flip: true, phase: 0.9 },
      { sprite: S.wise_man_magi, x: 0.76, lane: "back", size: 86, anim: "nod", flip: true, phase: 2.1 },
      { sprite: S.camel_caravan, x: 0.86, lane: "back", size: 98, anim: "idle", flip: true, phase: 1.8 },
      { sprite: S.donkey, x: 0.38, lane: "mid", size: 78, anim: "nod", phase: 1.4 },
      { sprite: S.manger_baby, x: 0.48, lane: "mid", size: 78, anim: "bob", phase: 0.0 },
      { sprite: S.treasure_chest, x: 0.58, lane: "mid", size: 60, anim: "idle" },
      { sprite: S.wise_man_magi, x: 0.70, lane: "mid", size: 92, anim: "nod", flip: true, phase: 0.4 }
    ], heroX: 0.16 },
    { chapters: [14, 14], bg: "egypt_desert", fx: "stars", tint: "rgba(15,23,42,0.34)", cast: [
      { sprite: S.donkey, x: 0.76, lane: "back", size: 82, anim: "walk", phase: 1.4 },
      { sprite: S.shepherd, x: 0.46, lane: "mid", size: 84, anim: "walk", phase: 0.0 },
      { sprite: S.biblical_woman, x: 0.62, lane: "mid", size: 84, anim: "walk", phase: 0.9 }
    ], heroX: 0.20 }
  ],
  "miracles-of-jesus": [
    { chapters: [0, 3], bg: "judean_hills_valley", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 82, anim: "bob", phase: 0.5 },
      { sprite: S.biblical_woman, x: 0.62, lane: "back", size: 82, anim: "nod", flip: true, phase: 1.7 },
      { sprite: S.loaves_and_fish_basket, x: 0.74, lane: "back", size: 66, anim: "idle" },
      { sprite: S.cheering_villager_b, x: 0.84, lane: "back", size: 82, anim: "bob", flip: true, phase: 2.8 },
      { sprite: S.jesus_robe, x: 0.46, lane: "mid", size: 92, anim: "nod", phase: 0.0 },
      { sprite: S.boy_shepherd, x: 0.60, lane: "mid", size: 80, anim: "bob", flip: true, phase: 1.1 },
      { sprite: S.loaves_and_fish_basket, x: 0.76, lane: "mid", size: 74, anim: "bob", phase: 2.0 }
    ], heroX: 0.18 },
    { chapters: [4, 4], bg: "ship_deck_view", fx: "clouds", tint: "rgba(30,41,59,0.22)", cast: [
      { sprite: S.shepherd, x: 0.64, lane: "back", size: 84, anim: "nod", flip: true, phase: 1.1 },
      { sprite: S.wooden_barrel_crates, x: 0.82, lane: "back", size: 72, anim: "idle" },
      { sprite: S.jesus_robe, x: 0.44, lane: "mid", size: 90, anim: "idle", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.58, lane: "mid", size: 84, anim: "bob", flip: true, phase: 1.8 }
    ], heroX: 0.18 },
    { chapters: [5, 5], bg: "ocean_voyage", fx: "lightning", cam: "sway", tint: "rgba(15,23,42,0.38)", cast: [
      { sprite: S.ship, x: 0.62, y: 12, lane: "back", size: 136, anim: "bob", phase: 0.0 },
      { sprite: S.jesus_robe, x: 0.58, y: -12, lane: "mid", size: 78, anim: "idle", phase: 0.6 }
    ], heroX: 0.18 },
    { chapters: [6, 6], bg: "ship_deck_view", fx: "divine_rays", tint: "rgba(30,58,138,0.18)", cast: [
      { sprite: S.sea_gulls_fish, x: 0.54, y: -82, lane: "back", size: 68, anim: "soar", phase: 1.4 },
      { sprite: S.shepherd, x: 0.62, lane: "back", size: 84, anim: "nod", flip: true, phase: 0.9 },
      { sprite: S.villager_traveler, x: 0.74, lane: "back", size: 82, anim: "nod", flip: true, phase: 2.1 },
      { sprite: S.wooden_barrel_crates, x: 0.84, lane: "back", size: 72, anim: "idle" },
      { sprite: S.jesus_robe, x: 0.44, lane: "mid", size: 92, anim: "nod", phase: 0.0 }
    ], heroX: 0.18 },
    { chapters: [7, 7], bg: "ancient_town_courtyard", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 82, anim: "bob", phase: 0.4 },
      { sprite: S.shepherd, x: 0.62, lane: "back", size: 84, anim: "nod", flip: true, phase: 1.1 },
      { sprite: S.biblical_woman, x: 0.84, lane: "back", size: 82, anim: "bob", flip: true, phase: 1.8 },
      { sprite: S.jesus_robe, x: 0.48, lane: "mid", size: 92, anim: "nod", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.72, lane: "mid", size: 88, anim: "bob", flip: true, phase: 2.2 }
    ], heroX: 0.18 },
    { chapters: [8, 9], bg: "ancient_town_courtyard", fx: "birds", cast: [
      { sprite: S.cheering_villager_b, x: 0.38, lane: "back", size: 82, anim: "bob", phase: 0.6 },
      { sprite: S.white_dove, x: 0.60, y: -86, lane: "back", size: 58, anim: "soar", phase: 0.3 },
      { sprite: S.cheering_villager_a, x: 0.84, lane: "back", size: 82, anim: "bob", flip: true, phase: 1.9 },
      { sprite: S.jesus_robe, x: 0.48, lane: "mid", size: 92, anim: "nod", phase: 0.0 },
      { sprite: S.shepherd, x: 0.70, lane: "mid", size: 88, anim: "bob", flip: true, phase: 1.3 }
    ], heroX: 0.20 }
  ],
  "resurrection-salvation": [
    { chapters: [0, 0], bg: "ancient_town_courtyard", fx: "petals_palms", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 84, anim: "bob", phase: 0.4 },
      { sprite: S.biblical_woman, x: 0.50, lane: "back", size: 84, anim: "bob", phase: 1.5 },
      { sprite: S.cheering_villager_b, x: 0.74, lane: "back", size: 84, anim: "bob", flip: true, phase: 2.4 },
      { sprite: S.boy_shepherd, x: 0.86, lane: "back", size: 78, anim: "bob", flip: true, phase: 0.9 },
      { sprite: S.jesus_robe, x: 0.46, lane: "mid", size: 92, anim: "walk", phase: 0.0 },
      { sprite: S.donkey, x: 0.60, lane: "mid", size: 82, anim: "bob", phase: 0.8 },
      { sprite: S.villager_traveler, x: 0.80, lane: "mid", size: 84, anim: "bob", flip: true, phase: 1.9 }
    ], heroX: 0.16 },
    { chapters: [1, 2], bg: "upper_room_table", fx: "torch", cast: [
      { sprite: S.villager_traveler, x: 0.38, lane: "back", size: 84, anim: "nod", phase: 0.6 },
      { sprite: S.banquet_table, x: 0.62, lane: "back", size: 98, anim: "idle" },
      { sprite: S.shepherd, x: 0.82, lane: "back", size: 84, anim: "nod", flip: true, phase: 1.8 },
      { sprite: S.jesus_robe, x: 0.48, lane: "mid", size: 92, anim: "nod", phase: 0.0 },
      { sprite: S.boy_shepherd, x: 0.64, lane: "mid", size: 82, anim: "nod", flip: true, phase: 1.2 },
      { sprite: S.villager_traveler, x: 0.76, lane: "mid", size: 84, anim: "nod", flip: true, phase: 2.3 }
    ], heroX: 0.18 },
    { chapters: [3, 3], bg: "olive_garden_night", fx: "fireflies", tint: "rgba(15,23,42,0.28)", cast: [
      { sprite: S.jesus_robe, x: 0.52, lane: "mid", size: 90, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [4, 5], bg: "stone_dungeon", fx: "torch", tint: "rgba(15,23,42,0.28)", cast: [
      { sprite: S.roman_guard, x: 0.82, lane: "back", size: 86, anim: "walk", flip: true, phase: 1.3 },
      { sprite: S.jesus_robe, x: 0.46, lane: "mid", size: 88, anim: "idle", phase: 0.0 },
      { sprite: S.roman_guard, x: 0.68, lane: "mid", size: 88, anim: "walk", flip: true, phase: 0.5 }
    ], heroX: 0.20 },
    { chapters: [6, 8], bg: "golgotha_hill", fx: "clouds", cam: "zoomIn", tint: "rgba(15,23,42,0.38)", cast: [
      { sprite: S.wooden_cross, x: 0.58, lane: "mid", size: 120, anim: "idle" }
    ], heroX: 0.24 },
    { chapters: [9, 11], bg: "sunrise_tomb", fx: "divine_rays", cast: [
      { sprite: S.angel_radiant, x: 0.46, y: -16, lane: "back", size: 96, anim: "float", phase: 0.0 },
      { sprite: S.white_dove, x: 0.68, y: -86, lane: "back", size: 58, anim: "soar", phase: 0.8 },
      { sprite: S.rolling_tomb_stone, x: 0.82, lane: "back", size: 86, anim: "idle" },
      { sprite: S.biblical_woman, x: 0.40, lane: "mid", size: 86, anim: "bob", phase: 1.2 },
      { sprite: S.jesus_robe, x: 0.62, lane: "mid", size: 94, anim: "bob", flip: true, phase: 0.4 }
    ], heroX: 0.18 },
    { chapters: [12, 15], bg: "galilee_shore", fx: "sunbeams", cast: [
      { sprite: S.sea_gulls_fish, x: 0.54, y: -84, lane: "back", size: 68, anim: "soar", phase: 0.4 },
      { sprite: S.campfire_brazier, x: 0.62, lane: "back", size: 68, anim: "bob", phase: 0.8 },
      { sprite: S.loaves_and_fish_basket, x: 0.74, lane: "back", size: 70, anim: "idle" },
      { sprite: S.shepherd, x: 0.84, lane: "back", size: 84, anim: "bob", flip: true, phase: 1.9 },
      { sprite: S.jesus_robe, x: 0.46, lane: "mid", size: 92, anim: "bob", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.66, lane: "mid", size: 84, anim: "bob", flip: true, phase: 1.1 }
    ], heroX: 0.18 }
  ],
  "adventures-of-paul": [
    { chapters: [0, 2], bg: "egypt_desert", fx: "divine_rays", cam: "shake", cast: [
      { sprite: S.angel_radiant, x: 0.72, y: -42, lane: "back", size: 88, anim: "float", flip: true, phase: 0.5 },
      { sprite: S.shepherd, x: 0.50, lane: "mid", size: 88, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [3, 4], bg: "galilee_shore", fx: "waves", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.60, lane: "back", size: 68, anim: "idle" },
      { sprite: S.ship, x: 0.80, y: 6, lane: "back", size: 122, anim: "bob", phase: 0.0 },
      { sprite: S.shepherd, x: 0.42, lane: "mid", size: 86, anim: "walk", phase: 0.4 },
      { sprite: S.villager_traveler, x: 0.54, lane: "mid", size: 84, anim: "walk", phase: 1.5 }
    ], heroX: 0.18 },
    { chapters: [5, 5], bg: "ship_deck_view", fx: "waves", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.42, lane: "back", size: 74, anim: "idle" },
      { sprite: S.sea_gulls_fish, x: 0.64, y: -82, lane: "back", size: 68, anim: "soar", phase: 0.6 },
      { sprite: S.wooden_barrel_crates, x: 0.82, lane: "back", size: 70, anim: "idle" },
      { sprite: S.shepherd, x: 0.48, lane: "mid", size: 86, anim: "nod", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.66, lane: "mid", size: 84, anim: "bob", flip: true, phase: 1.3 }
    ], heroX: 0.18 },
    { chapters: [6, 7], bg: "galilee_shore", fx: "sunbeams", cast: [
      { sprite: S.villager_traveler, x: 0.36, lane: "back", size: 82, anim: "nod", phase: 0.7 },
      { sprite: S.boy_shepherd, x: 0.82, lane: "back", size: 78, anim: "bob", flip: true, phase: 1.9 },
      { sprite: S.shepherd, x: 0.48, lane: "mid", size: 86, anim: "nod", phase: 0.0 },
      { sprite: S.biblical_woman, x: 0.68, lane: "mid", size: 86, anim: "nod", flip: true, phase: 1.2 }
    ], heroX: 0.20 },
    { chapters: [8, 9], bg: "stone_dungeon", fx: "sparks", cam: "shake", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.36, lane: "back", size: 66, anim: "idle" },
      { sprite: S.shepherd, x: 0.46, lane: "mid", size: 86, anim: "bob", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.60, lane: "mid", size: 84, anim: "bob", phase: 1.1 },
      { sprite: S.roman_guard, x: 0.78, lane: "mid", size: 88, anim: "nod", flip: true, phase: 2.0 }
    ], heroX: 0.18 },
    { chapters: [10, 12], bg: "upper_room_table", fx: "torch", cast: [
      { sprite: S.royal_banner_tent, x: 0.36, lane: "back", size: 88, anim: "idle" },
      { sprite: S.ancient_scroll, x: 0.56, y: -32, lane: "back", size: 60, anim: "float", phase: 0.4 },
      { sprite: S.roman_guard, x: 0.86, lane: "back", size: 84, anim: "idle", flip: true, phase: 1.7 },
      { sprite: S.shepherd, x: 0.48, lane: "mid", size: 86, anim: "nod", phase: 0.0 },
      { sprite: S.royal_king, x: 0.72, lane: "mid", size: 90, anim: "nod", flip: true, phase: 1.2 }
    ], heroX: 0.20 },
    { chapters: [13, 13], bg: "ocean_voyage", fx: "lightning", cam: "sway", tint: "rgba(15,23,42,0.34)", cast: [
      { sprite: S.angel_radiant, x: 0.44, y: -62, lane: "back", size: 82, anim: "float", phase: 0.9 },
      { sprite: S.ship, x: 0.64, y: 12, lane: "back", size: 138, anim: "bob", phase: 0.0 }
    ], heroX: 0.18 },
    { chapters: [14, 15], bg: "galilee_shore", fx: "embers", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 82, anim: "bob", phase: 0.8 },
      { sprite: S.cheering_villager_b, x: 0.72, lane: "back", size: 82, anim: "bob", flip: true, phase: 2.0 },
      { sprite: S.ship, x: 0.84, y: 6, lane: "back", size: 108, anim: "bob", phase: 0.5 },
      { sprite: S.shepherd, x: 0.46, lane: "mid", size: 86, anim: "bob", phase: 0.0 },
      { sprite: S.campfire_brazier, x: 0.60, lane: "mid", size: 70, anim: "bob", phase: 1.2 },
      { sprite: S.roman_guard, x: 0.78, lane: "mid", size: 84, anim: "nod", flip: true, phase: 2.4 }
    ], heroX: 0.18 }
  ],
  "good-samaritan": [
    { chapters: [0, 0], bg: "ancient_town_courtyard", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 82, anim: "nod", phase: 0.8 },
      { sprite: S.biblical_woman, x: 0.60, lane: "back", size: 82, anim: "nod", flip: true, phase: 1.9 },
      { sprite: S.ancient_scroll, x: 0.82, y: -28, lane: "back", size: 56, anim: "float", phase: 0.5 },
      { sprite: S.jesus_robe, x: 0.48, lane: "mid", size: 92, anim: "nod", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.72, lane: "mid", size: 86, anim: "nod", flip: true, phase: 1.2 }
    ], heroX: 0.20 },
    { chapters: [1, 2], bg: "judean_hills_valley", fx: "clouds", tint: "rgba(180,83,9,0.14)", cast: [
      { sprite: S.shepherd, x: 0.56, lane: "mid", size: 86, anim: "walk", phase: 0.0 }
    ], heroX: 0.24 },
    { chapters: [3, 4], bg: "judean_hills_valley", fx: "clouds", cast: [
      { sprite: S.villager_traveler, x: 0.78, lane: "back", size: 84, anim: "walk", flip: true, phase: 1.0 },
      { sprite: S.shepherd, x: 0.46, lane: "mid", size: 82, anim: "idle", phase: 0.0 }
    ], heroX: 0.20 },
    { chapters: [5, 7], bg: "ancient_town_courtyard", fx: "sunbeams", cast: [
      { sprite: S.shepherd, x: 0.36, lane: "back", size: 82, anim: "nod", phase: 1.6 },
      { sprite: S.donkey, x: 0.62, lane: "back", size: 84, anim: "bob", phase: 0.8 },
      { sprite: S.villager_traveler, x: 0.48, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.jesus_robe, x: 0.78, lane: "mid", size: 90, anim: "bob", flip: true, phase: 1.2 }
    ], heroX: 0.20 }
  ]
};
