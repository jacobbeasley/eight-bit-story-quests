import { STORY_SPRITE_PATHS as S } from "./story-assets.js";

export const SCENES_WORLD = {
  // ==================== WORLD HISTORY (6) ====================
  "egypt-pyramids": [
    { chapters: [0, 0], bg: "nile_riverbank", fx: "sunbeams", cast: [
      { sprite: S.wooden_rowboat, x: 0.82, y: 6, lane: "back", size: 108, anim: "bob", phase: 0.4 },
      { sprite: S.cattle_ox, x: 0.56, lane: "back", size: 84, anim: "nod", phase: 1.7 },
      { sprite: S.sea_gulls_fish, x: 0.68, y: -82, lane: "back", size: 64, anim: "soar", phase: 0.9 },
      { sprite: S.villager_traveler, x: 0.42, lane: "mid", size: 86, anim: "walk", phase: 0.0 },
      { sprite: S.egyptian_scribe, x: 0.66, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.3 }
    ], heroX: 0.20 },
    { chapters: [1, 1], bg: "nile_riverbank", fx: "birds", cast: [
      { sprite: S.egyptian_scribe, x: 0.68, lane: "back", size: 84, anim: "nod", flip: true, phase: 1.3 },
      { sprite: S.ancient_scroll, x: 0.58, y: -38, lane: "mid", size: 58, anim: "float", phase: 0.6 },
      { sprite: S.egyptian_scribe, x: 0.44, lane: "mid", size: 88, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [2, 3], bg: "egypt_desert", fx: "stars", tint: "rgba(30,27,75,0.30)", cast: [
      { sprite: S.royal_banner_tent, x: 0.80, lane: "back", size: 112, anim: "idle" },
      { sprite: S.ancient_scroll, x: 0.56, y: -38, lane: "back", size: 58, anim: "float", phase: 0.9 },
      { sprite: S.pharaoh_ruler, x: 0.44, lane: "mid", size: 94, anim: "nod", phase: 0.0 },
      { sprite: S.egyptian_scribe, x: 0.66, lane: "mid", size: 86, anim: "nod", flip: true, phase: 1.5 }
    ], heroX: 0.20 },
    { chapters: [4, 4], bg: "nile_riverbank", fx: "sunbeams", cast: [
      { sprite: S.ship, x: 0.78, y: 6, lane: "back", size: 124, anim: "bob", phase: 0.5 },
      { sprite: S.wooden_barrel_crates, x: 0.52, lane: "back", size: 70, anim: "idle" },
      { sprite: S.sea_gulls_fish, x: 0.64, y: -84, lane: "back", size: 64, anim: "soar", phase: 1.8 },
      { sprite: S.villager_traveler, x: 0.40, lane: "mid", size: 86, anim: "bob", phase: 0.0 },
      { sprite: S.egyptian_scribe, x: 0.62, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.3 }
    ], heroX: 0.18 },
    { chapters: [5, 6], bg: "pyramid_construction", fx: "desert_shimmer", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.46, lane: "back", size: 68, anim: "idle" },
      { sprite: S.cattle_ox, x: 0.62, lane: "back", size: 86, anim: "walk", phase: 0.8 },
      { sprite: S.camel_caravan, x: 0.80, lane: "back", size: 104, anim: "walk", phase: 2.1 },
      { sprite: S.egyptian_scribe, x: 0.38, lane: "mid", size: 86, anim: "nod", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.54, lane: "mid", size: 84, anim: "walk", phase: 1.3 },
      { sprite: S.villager_traveler, x: 0.70, lane: "mid", size: 84, anim: "bob", flip: true, phase: 2.6 }
    ], heroX: 0.18 },
    { chapters: [7, 7], bg: "stone_dungeon", fx: "torch", tint: "rgba(180,83,9,0.16)", cast: [
      { sprite: S.treasure_chest, x: 0.76, lane: "back", size: 70, anim: "idle" },
      { sprite: S.campfire_brazier, x: 0.58, lane: "back", size: 68, anim: "bob", phase: 1.1 },
      { sprite: S.egyptian_scribe, x: 0.44, lane: "mid", size: 88, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [8, 9], bg: "egypt_desert", fx: "sunbeams", tint: "rgba(249,115,22,0.14)", cast: [
      { sprite: S.camel_caravan, x: 0.40, lane: "back", size: 96, anim: "walk", phase: 0.7 },
      { sprite: S.great_sphinx, x: 0.72, lane: "back", size: 128, anim: "idle" },
      { sprite: S.pharaoh_ruler, x: 0.46, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.egyptian_scribe, x: 0.60, lane: "mid", size: 84, anim: "nod", flip: true, phase: 1.4 },
      { sprite: S.camel_caravan, x: 0.84, lane: "mid", size: 104, anim: "walk", flip: true, phase: 2.6 }
    ], heroX: 0.18 }
  ],
  "great-wall": [
    { chapters: [0, 1], bg: "great_wall", fx: "mist_drift", cast: [
      { sprite: S.chinese_guard, x: 0.42, lane: "back", size: 86, anim: "nod", phase: 0.6 },
      { sprite: S.chinese_guard, x: 0.62, lane: "back", size: 86, anim: "nod", flip: true, phase: 1.9 },
      { sprite: S.royal_banner_tent, x: 0.82, lane: "back", size: 112, anim: "idle" },
      { sprite: S.chinese_emperor, x: 0.50, lane: "mid", size: 94, anim: "nod", phase: 0.0 },
      { sprite: S.ancient_scroll, x: 0.68, y: -34, lane: "mid", size: 58, anim: "float", phase: 1.2 }
    ], heroX: 0.18 },
    { chapters: [2, 2], bg: "great_wall_construction", fx: "sparks", cast: [
      { sprite: S.cattle_ox, x: 0.58, lane: "back", size: 84, anim: "walk", phase: 0.9 },
      { sprite: S.wooden_barrel_crates, x: 0.82, lane: "back", size: 70, anim: "idle" },
      { sprite: S.chinese_guard, x: 0.40, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.54, lane: "mid", size: 84, anim: "bob", phase: 1.3 },
      { sprite: S.villager_traveler, x: 0.70, lane: "mid", size: 84, anim: "walk", flip: true, phase: 2.6 }
    ], heroX: 0.18 },
    { chapters: [3, 4], bg: "great_wall_watchtower", fx: "signal_smoke", tint: "rgba(30,41,59,0.20)", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.46, lane: "back", size: 68, anim: "idle" },
      { sprite: S.campfire_brazier, x: 0.78, lane: "back", size: 72, anim: "bob", phase: 0.8 },
      { sprite: S.chinese_guard, x: 0.44, lane: "mid", size: 90, anim: "walk", phase: 0.0 },
      { sprite: S.chinese_guard, x: 0.64, lane: "mid", size: 90, anim: "bob", flip: true, phase: 1.5 }
    ], heroX: 0.20 },
    { chapters: [5, 5], bg: "great_wall", fx: "snow", tint: "rgba(30,41,59,0.22)", cast: [
      { sprite: S.galloping_horse, x: 0.46, lane: "back", size: 90, anim: "walk", phase: 0.7 },
      { sprite: S.campfire_brazier, x: 0.64, lane: "back", size: 68, anim: "bob", phase: 1.9 },
      { sprite: S.royal_banner_tent, x: 0.84, lane: "back", size: 112, anim: "idle" },
      { sprite: S.chinese_guard, x: 0.40, lane: "mid", size: 90, anim: "walk", phase: 0.0 },
      { sprite: S.chinese_guard, x: 0.68, lane: "mid", size: 90, anim: "nod", flip: true, phase: 1.3 }
    ], heroX: 0.18 },
    { chapters: [6, 6], bg: "silk_road_gate", fx: "sunbeams", cast: [
      { sprite: S.chinese_guard, x: 0.34, lane: "back", size: 86, anim: "nod", phase: 0.5 },
      { sprite: S.wooden_barrel_crates, x: 0.46, lane: "back", size: 68, anim: "idle" },
      { sprite: S.camel_caravan, x: 0.64, lane: "back", size: 100, anim: "walk", flip: true, phase: 1.8 },
      { sprite: S.royal_banner_tent, x: 0.86, lane: "back", size: 110, anim: "idle" },
      { sprite: S.chinese_emperor, x: 0.40, lane: "mid", size: 92, anim: "nod", phase: 0.0 },
      { sprite: S.chinese_guard, x: 0.52, lane: "mid", size: 88, anim: "bob", phase: 1.3 },
      { sprite: S.chinese_guard, x: 0.64, lane: "mid", size: 88, anim: "nod", flip: true, phase: 2.6 },
      { sprite: S.camel_caravan, x: 0.80, lane: "mid", size: 106, anim: "walk", flip: true, phase: 3.2 }
    ], heroX: 0.16 },
    { chapters: [7, 9], bg: "great_wall", fx: "birds", tint: "rgba(251,191,36,0.14)", cast: [
      { sprite: S.chinese_guard, x: 0.48, lane: "back", size: 86, anim: "nod", phase: 0.7 },
      { sprite: S.cheering_villager_a, x: 0.66, lane: "back", size: 82, anim: "bob", flip: true, phase: 2.0 },
      { sprite: S.royal_banner_tent, x: 0.84, lane: "back", size: 110, anim: "idle" },
      { sprite: S.chinese_emperor, x: 0.42, lane: "mid", size: 92, anim: "nod", phase: 0.0 },
      { sprite: S.chinese_guard, x: 0.60, lane: "mid", size: 88, anim: "bob", flip: true, phase: 1.4 }
    ], heroX: 0.18 }
  ],
  "viking-explorers": [
    { chapters: [0, 1], bg: "nordic_fjord", fx: "snow", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.46, lane: "back", size: 68, anim: "idle" },
      { sprite: S.sea_gulls_fish, x: 0.60, y: -84, lane: "back", size: 64, anim: "soar", phase: 0.8 },
      { sprite: S.viking_longship, x: 0.78, y: 6, lane: "back", size: 126, anim: "bob", phase: 1.9 },
      { sprite: S.viking_explorer, x: 0.40, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.viking_explorer, x: 0.58, lane: "mid", size: 88, anim: "bob", flip: true, phase: 1.3 }
    ], heroX: 0.18 },
    { chapters: [2, 3], bg: "ship_deck_view", fx: "aurora_borealis", cam: "sway", tint: "rgba(15,23,42,0.28)", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.44, lane: "back", size: 66, anim: "idle" },
      { sprite: S.sea_gulls_fish, x: 0.62, y: -84, lane: "back", size: 64, anim: "soar", phase: 0.9 },
      { sprite: S.wooden_barrel_crates, x: 0.82, lane: "back", size: 74, anim: "idle" },
      { sprite: S.viking_explorer, x: 0.42, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.viking_explorer, x: 0.64, lane: "mid", size: 88, anim: "walk", flip: true, phase: 1.5 }
    ], heroX: 0.18 },
    { chapters: [4, 4], bg: "ocean_voyage", fx: "aurora_borealis", cam: "sway", tint: "rgba(15,23,42,0.34)", cast: [
      { sprite: S.sea_gulls_fish, x: 0.44, y: -82, lane: "back", size: 60, anim: "soar", phase: 0.4 },
      { sprite: S.viking_longship, x: 0.62, y: 12, lane: "back", size: 138, anim: "bob", phase: 0.0 },
      { sprite: S.sea_gulls_fish, x: 0.78, y: -70, lane: "back", size: 58, anim: "soar", flip: true, phase: 1.8 }
    ], heroX: 0.18 },
    { chapters: [5, 6], bg: "iceland_volcano_glacier", fx: "steam_puffs", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.38, lane: "back", size: 66, anim: "idle" },
      { sprite: S.campfire_brazier, x: 0.56, lane: "back", size: 68, anim: "bob", phase: 0.9 },
      { sprite: S.sheep_flock, x: 0.78, lane: "back", size: 82, anim: "bob", phase: 2.1 },
      { sprite: S.viking_explorer, x: 0.46, lane: "mid", size: 90, anim: "walk", phase: 0.0 },
      { sprite: S.viking_explorer, x: 0.68, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.4 }
    ], heroX: 0.18 },
    { chapters: [7, 8], bg: "nordic_fjord", fx: "sunbeams", tint: "rgba(245,158,11,0.12)", cast: [
      { sprite: S.wild_deer, x: 0.52, lane: "back", size: 82, anim: "bob", flip: true, phase: 0.8 },
      { sprite: S.campfire_brazier, x: 0.66, lane: "back", size: 68, anim: "bob", phase: 2.0 },
      { sprite: S.viking_longship, x: 0.82, y: 6, lane: "back", size: 124, anim: "bob", phase: 1.2 },
      { sprite: S.viking_explorer, x: 0.40, lane: "mid", size: 90, anim: "bob", phase: 0.0 },
      { sprite: S.viking_explorer, x: 0.58, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.5 }
    ], heroX: 0.18 },
    { chapters: [9, 9], bg: "medieval_great_hall", fx: "torch", cast: [
      { sprite: S.campfire_brazier, x: 0.52, lane: "back", size: 70, anim: "bob", phase: 0.9 },
      { sprite: S.ancient_scroll, x: 0.66, y: -44, lane: "back", size: 58, anim: "float", phase: 1.8 },
      { sprite: S.banquet_table, x: 0.78, lane: "back", size: 98, anim: "idle" },
      { sprite: S.viking_explorer, x: 0.40, lane: "mid", size: 92, anim: "nod", phase: 0.0 },
      { sprite: S.viking_explorer, x: 0.62, lane: "mid", size: 88, anim: "bob", flip: true, phase: 1.3 }
    ], heroX: 0.18 }
  ],
  "marco-polo": [
    { chapters: [0, 1], bg: "venice_canals", fx: "birds", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.56, lane: "back", size: 68, anim: "idle" },
      { sprite: S.sea_gulls_fish, x: 0.66, y: -86, lane: "back", size: 62, anim: "soar", phase: 0.7 },
      { sprite: S.ship, x: 0.80, y: 8, lane: "back", size: 122, anim: "bob", phase: 1.6 },
      { sprite: S.marco_polo, x: 0.42, lane: "mid", size: 90, anim: "walk", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.60, lane: "mid", size: 86, anim: "nod", flip: true, phase: 1.3 }
    ], heroX: 0.18 },
    { chapters: [2, 2], bg: "ship_deck_view", fx: "sunbeams", cam: "sway", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.46, lane: "back", size: 66, anim: "idle" },
      { sprite: S.sea_gulls_fish, x: 0.64, y: -84, lane: "back", size: 64, anim: "soar", phase: 0.8 },
      { sprite: S.wooden_barrel_crates, x: 0.82, lane: "back", size: 74, anim: "idle" },
      { sprite: S.marco_polo, x: 0.40, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.62, lane: "mid", size: 86, anim: "bob", flip: true, phase: 1.5 }
    ], heroX: 0.18 },
    { chapters: [3, 5], bg: "egypt_desert", fx: "desert_shimmer", cast: [
      { sprite: S.camel_caravan, x: 0.42, lane: "back", size: 96, anim: "walk", phase: 0.6 },
      { sprite: S.camel_caravan, x: 0.64, lane: "back", size: 100, anim: "walk", phase: 1.9 },
      { sprite: S.marco_polo, x: 0.38, lane: "mid", size: 88, anim: "walk", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.56, lane: "mid", size: 84, anim: "walk", phase: 1.3 },
      { sprite: S.camel_caravan, x: 0.82, lane: "mid", size: 108, anim: "walk", phase: 2.8 }
    ], heroX: 0.16 },
    { chapters: [6, 8], bg: "xanadu_palace", fx: "sunbeams", cast: [
      { sprite: S.chinese_guard, x: 0.44, lane: "back", size: 86, anim: "nod", phase: 0.7 },
      { sprite: S.chinese_guard, x: 0.64, lane: "back", size: 86, anim: "nod", flip: true, phase: 2.0 },
      { sprite: S.banquet_table, x: 0.82, lane: "back", size: 96, anim: "idle" },
      { sprite: S.marco_polo, x: 0.38, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.treasure_chest, x: 0.54, lane: "mid", size: 68, anim: "idle" },
      { sprite: S.chinese_emperor, x: 0.72, lane: "mid", size: 94, anim: "nod", flip: true, phase: 1.4 }
    ], heroX: 0.16 },
    { chapters: [9, 11], bg: "silk_road_gate", fx: "sunbeams", cast: [
      { sprite: S.chinese_guard, x: 0.38, lane: "back", size: 86, anim: "nod", phase: 0.6 },
      { sprite: S.wooden_barrel_crates, x: 0.54, lane: "back", size: 68, anim: "idle" },
      { sprite: S.galloping_horse, x: 0.78, lane: "back", size: 92, anim: "gallop", flip: true, phase: 1.7 },
      { sprite: S.marco_polo, x: 0.44, lane: "mid", size: 88, anim: "walk", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.64, lane: "mid", size: 84, anim: "bob", flip: true, phase: 1.3 }
    ], heroX: 0.18 },
    { chapters: [12, 12], bg: "ocean_voyage", fx: "rain", cam: "sway", cast: [
      { sprite: S.ship, x: 0.64, y: 12, lane: "back", size: 134, anim: "bob", phase: 0.0 },
      { sprite: S.sea_gulls_fish, x: 0.78, y: -78, lane: "back", size: 60, anim: "soar", phase: 1.4 },
      { sprite: S.marco_polo, x: 0.42, lane: "mid", size: 84, anim: "nod", phase: 0.7 }
    ], heroX: 0.18 },
    { chapters: [13, 13], bg: "venice_canals", fx: "sparks", cast: [
      { sprite: S.cheering_villager_a, x: 0.44, lane: "back", size: 84, anim: "bob", phase: 0.6 },
      { sprite: S.cheering_villager_b, x: 0.62, lane: "back", size: 84, anim: "bob", flip: true, phase: 1.9 },
      { sprite: S.banquet_table, x: 0.80, lane: "back", size: 96, anim: "idle" },
      { sprite: S.marco_polo, x: 0.40, lane: "mid", size: 90, anim: "bob", phase: 0.0 },
      { sprite: S.treasure_chest, x: 0.62, lane: "mid", size: 74, anim: "idle" }
    ], heroX: 0.16 },
    { chapters: [14, 14], bg: "stone_dungeon", fx: "torch", tint: "rgba(30,27,75,0.22)", cast: [
      { sprite: S.ancient_scroll, x: 0.72, y: -26, lane: "back", size: 64, anim: "float", phase: 0.8 },
      { sprite: S.marco_polo, x: 0.44, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.64, lane: "mid", size: 86, anim: "nod", flip: true, phase: 1.4 }
    ], heroX: 0.22 }
  ],
  "leonardo-da-vinci": [
    { chapters: [0, 0], bg: "tuscan_hills", fx: "birds", cast: [
      { sprite: S.white_dove, x: 0.56, y: -88, lane: "back", size: 58, anim: "soar", phase: 0.6 },
      { sprite: S.wild_deer, x: 0.76, lane: "back", size: 82, anim: "bob", flip: true, phase: 1.8 },
      { sprite: S.leonardo_da_vinci, x: 0.46, lane: "mid", size: 90, anim: "nod", phase: 0.0 }
    ], heroX: 0.20 },
    { chapters: [1, 2], bg: "renaissance_studio", fx: "sunbeams", cast: [
      { sprite: S.ancient_scroll, x: 0.60, y: -36, lane: "back", size: 58, anim: "float", phase: 0.8 },
      { sprite: S.wooden_barrel_crates, x: 0.80, lane: "back", size: 68, anim: "idle" },
      { sprite: S.leonardo_da_vinci, x: 0.44, lane: "mid", size: 92, anim: "nod", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.68, lane: "mid", size: 86, anim: "nod", flip: true, phase: 1.4 }
    ], heroX: 0.18 },
    { chapters: [3, 6], bg: "renaissance_studio", fx: "sunbeams", cast: [
      { sprite: S.ancient_scroll, x: 0.58, y: -28, lane: "back", size: 60, anim: "float", phase: 0.9 },
      { sprite: S.white_dove, x: 0.74, y: -74, lane: "back", size: 58, anim: "soar", phase: 1.9 },
      { sprite: S.leonardo_da_vinci, x: 0.46, lane: "mid", size: 92, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [7, 9], bg: "tuscan_hills", fx: "wind_streaks", cast: [
      { sprite: S.bald_eagle, x: 0.48, y: -88, lane: "back", size: 64, anim: "soar", phase: 0.7 },
      { sprite: S.ornithopter_glider, x: 0.72, y: -40, lane: "back", size: 118, anim: "float", phase: 1.6 },
      { sprite: S.leonardo_da_vinci, x: 0.44, lane: "mid", size: 90, anim: "bob", phase: 0.0 }
    ], heroX: 0.20 },
    { chapters: [10, 10], bg: "medieval_great_hall", fx: "sparks", cast: [
      { sprite: S.cheering_villager_a, x: 0.46, lane: "back", size: 84, anim: "bob", phase: 0.6 },
      { sprite: S.royal_king, x: 0.64, lane: "back", size: 90, anim: "nod", flip: true, phase: 1.9 },
      { sprite: S.medieval_knight_b, x: 0.82, lane: "back", size: 88, anim: "nod", flip: true, phase: 2.8 },
      { sprite: S.leonardo_da_vinci, x: 0.40, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.lion, x: 0.62, lane: "mid", size: 92, anim: "walk", flip: true, phase: 1.3 }
    ], heroX: 0.16 },
    { chapters: [11, 12], bg: "renaissance_studio", fx: "sunbeams", tint: "rgba(251,191,36,0.10)", cast: [
      { sprite: S.ancient_scroll, x: 0.72, y: -24, lane: "back", size: 60, anim: "float", phase: 0.9 },
      { sprite: S.leonardo_da_vinci, x: 0.48, lane: "mid", size: 92, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [13, 14], bg: "renaissance_studio", fx: "fireflies", tint: "rgba(251,191,36,0.12)", cast: [
      { sprite: S.cheering_villager_a, x: 0.56, lane: "back", size: 84, anim: "nod", flip: true, phase: 1.3 },
      { sprite: S.ornithopter_glider, x: 0.76, y: -16, lane: "back", size: 98, anim: "float", phase: 2.2 },
      { sprite: S.leonardo_da_vinci, x: 0.44, lane: "mid", size: 92, anim: "nod", phase: 0.0 },
      { sprite: S.ancient_scroll, x: 0.64, y: -34, lane: "mid", size: 58, anim: "float", phase: 0.7 }
    ], heroX: 0.18 }
  ],
  "marie-curie": [
    { chapters: [0, 2], bg: "paris_attic_study", fx: "snow", tint: "rgba(30,58,138,0.20)", cast: [
      { sprite: S.ancient_scroll, x: 0.70, y: -24, lane: "back", size: 56, anim: "float", phase: 0.9 },
      { sprite: S.marie_curie, x: 0.50, lane: "mid", size: 92, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [3, 4], bg: "vintage_workshop", fx: "sparks", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.78, lane: "back", size: 66, anim: "idle" },
      { sprite: S.marie_curie, x: 0.46, lane: "mid", size: 92, anim: "nod", phase: 0.0 },
      { sprite: S.wright_inventor, x: 0.66, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.4 }
    ], heroX: 0.20 },
    { chapters: [5, 6], bg: "radium_shed_night", fx: "radium_aura", cast: [
      { sprite: S.wright_inventor, x: 0.70, lane: "back", size: 86, anim: "nod", flip: true, phase: 1.3 },
      { sprite: S.marie_curie, x: 0.48, lane: "mid", size: 94, anim: "bob", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [7, 8], bg: "nobel_hall", fx: "sparks", cast: [
      { sprite: S.cheering_villager_a, x: 0.40, lane: "back", size: 84, anim: "bob", phase: 0.6 },
      { sprite: S.ancient_scroll, x: 0.60, y: -40, lane: "back", size: 58, anim: "float", phase: 1.8 },
      { sprite: S.cheering_villager_b, x: 0.82, lane: "back", size: 84, anim: "bob", flip: true, phase: 2.6 },
      { sprite: S.marie_curie, x: 0.48, lane: "mid", size: 94, anim: "bob", phase: 0.0 },
      { sprite: S.wright_inventor, x: 0.68, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.3 }
    ], heroX: 0.16 },
    { chapters: [9, 9], bg: "colonial_meadow_dawn", fx: "sunbeams", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.50, lane: "back", size: 66, anim: "idle" },
      { sprite: S.little_curie_van, x: 0.76, lane: "back", size: 118, anim: "bob", phase: 0.9 },
      { sprite: S.marie_curie, x: 0.42, lane: "mid", size: 90, anim: "bob", phase: 0.0 },
      { sprite: S.cheering_villager_a, x: 0.60, lane: "mid", size: 84, anim: "nod", flip: true, phase: 1.5 }
    ], heroX: 0.18 }
  ]
};
