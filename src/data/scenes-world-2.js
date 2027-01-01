import { STORY_SPRITE_PATHS as S } from "./story-assets.js";

export const SCENES_WORLD_2 = {
  // ==================== WORLD HISTORY WAVE 2 (8) ====================
  "ancient-greece-olympics": [
    { chapters: [0, 1], bg: "tuscan_hills", fx: "birds", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 0.5 },
      { sprite: S.villager_traveler, x: 0.66, lane: "back", size: 82, anim: "walk", flip: true, phase: 1.8 },
      { sprite: S.olympic_runner, x: 0.46, lane: "mid", size: 88, anim: "walk", phase: 0.0 },
      { sprite: S.ancient_scroll, x: 0.78, y: -32, lane: "mid", size: 58, anim: "float", phase: 1.1 }
    ], heroX: 0.18 },
    { chapters: [2, 2], bg: "ancient_town_courtyard", fx: "torch", tint: "rgba(251,191,36,0.14)", cast: [
      { sprite: S.campfire_brazier, x: 0.60, lane: "mid", size: 78, anim: "bob", phase: 0.7 },
      { sprite: S.olympic_runner, x: 0.42, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.odysseus, x: 0.78, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.5 }
    ], heroX: 0.20 },
    { chapters: [3, 5], bg: "ancient_greek_stadium", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.34, lane: "back", size: 78, anim: "bob", phase: 0.4 },
      { sprite: S.cheering_villager_b, x: 0.48, lane: "back", size: 78, anim: "bob", flip: true, phase: 1.5 },
      { sprite: S.galloping_horse, x: 0.70, lane: "back", size: 92, anim: "gallop", flip: true, phase: 2.3 },
      { sprite: S.royal_banner_tent, x: 0.86, lane: "back", size: 108, anim: "idle" },
      { sprite: S.olympic_runner, x: 0.42, lane: "mid", size: 92, anim: "walk", phase: 0.0 },
      { sprite: S.olympic_runner, x: 0.60, lane: "mid", size: 88, anim: "bob", phase: 1.1 },
      { sprite: S.odysseus, x: 0.78, lane: "mid", size: 86, anim: "nod", flip: true, phase: 2.4 }
    ], heroX: 0.16 },
    { chapters: [6, 7], bg: "troy_city_square", fx: "torch", tint: "rgba(245,158,11,0.12)", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 0.6 },
      { sprite: S.banquet_table, x: 0.58, lane: "back", size: 98, anim: "idle" },
      { sprite: S.cheering_villager_b, x: 0.82, lane: "back", size: 78, anim: "bob", flip: true, phase: 2.0 },
      { sprite: S.olympic_runner, x: 0.46, lane: "mid", size: 92, anim: "bob", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.72, lane: "mid", size: 84, anim: "nod", flip: true, phase: 1.3 }
    ], heroX: 0.18 },
    { chapters: [8, 9], bg: "ancient_greek_stadium", fx: "sparks", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 80, anim: "bob", phase: 0.3 },
      { sprite: S.cheering_villager_b, x: 0.52, lane: "back", size: 80, anim: "bob", flip: true, phase: 1.6 },
      { sprite: S.campfire_brazier, x: 0.68, lane: "back", size: 74, anim: "bob", phase: 2.5 },
      { sprite: S.royal_banner_tent, x: 0.84, lane: "back", size: 110, anim: "idle" },
      { sprite: S.olympic_runner, x: 0.48, lane: "mid", size: 94, anim: "bob", phase: 0.0 },
      { sprite: S.white_dove, x: 0.72, y: -76, lane: "mid", size: 58, anim: "soar", phase: 1.2 }
    ], heroX: 0.16 }
  ],

  "ancient-rome-aqueducts": [
    { chapters: [0, 1], bg: "troy_city_square", fx: "sunbeams", cast: [
      { sprite: S.roman_guard, x: 0.36, lane: "back", size: 84, anim: "nod", phase: 0.7 },
      { sprite: S.cheering_villager_a, x: 0.54, lane: "back", size: 78, anim: "bob", phase: 1.9 },
      { sprite: S.roman_guard, x: 0.82, lane: "back", size: 84, anim: "nod", flip: true, phase: 2.7 },
      { sprite: S.leonardo_da_vinci, x: 0.46, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.ancient_scroll, x: 0.66, y: -34, lane: "mid", size: 58, anim: "float", phase: 1.2 }
    ], heroX: 0.18 },
    { chapters: [2, 3], bg: "tuscan_hills", fx: "birds", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.62, lane: "back", size: 68, anim: "idle" },
      { sprite: S.leonardo_da_vinci, x: 0.44, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.76, lane: "mid", size: 84, anim: "walk", flip: true, phase: 1.4 }
    ], heroX: 0.20 },
    { chapters: [4, 5], bg: "pyramid_construction", fx: "sparks", cast: [
      { sprite: S.cattle_ox, x: 0.40, lane: "back", size: 86, anim: "walk", phase: 0.6 },
      { sprite: S.wooden_barrel_crates, x: 0.58, lane: "back", size: 70, anim: "idle" },
      { sprite: S.roman_guard, x: 0.84, lane: "back", size: 86, anim: "nod", flip: true, phase: 2.2 },
      { sprite: S.villager_traveler, x: 0.46, lane: "mid", size: 84, anim: "bob", phase: 0.0 },
      { sprite: S.leonardo_da_vinci, x: 0.66, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.3 },
      { sprite: S.cheering_villager_b, x: 0.78, lane: "mid", size: 80, anim: "bob", flip: true, phase: 2.5 }
    ], heroX: 0.16 },
    { chapters: [6, 7], bg: "ancient_town_courtyard", fx: "sunbeams", cast: [
      { sprite: S.galloping_horse, x: 0.36, lane: "back", size: 88, anim: "walk", phase: 0.5 },
      { sprite: S.covered_wagon, x: 0.64, lane: "back", size: 108, anim: "idle" },
      { sprite: S.roman_guard, x: 0.84, lane: "back", size: 86, anim: "nod", flip: true, phase: 1.9 },
      { sprite: S.villager_traveler, x: 0.46, lane: "mid", size: 84, anim: "walk", phase: 0.0 },
      { sprite: S.cheering_villager_a, x: 0.72, lane: "mid", size: 80, anim: "bob", flip: true, phase: 1.4 }
    ], heroX: 0.18 },
    { chapters: [8, 9], bg: "troy_city_square", fx: "sunbeams", tint: "rgba(251,191,36,0.12)", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 80, anim: "bob", phase: 0.4 },
      { sprite: S.cheering_villager_b, x: 0.54, lane: "back", size: 80, anim: "bob", flip: true, phase: 1.7 },
      { sprite: S.roman_guard, x: 0.82, lane: "back", size: 86, anim: "nod", flip: true, phase: 2.6 },
      { sprite: S.leonardo_da_vinci, x: 0.46, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.white_dove, x: 0.68, y: -76, lane: "mid", size: 58, anim: "soar", phase: 1.2 }
    ], heroX: 0.18 }
  ],

  "gutenberg-press": [
    { chapters: [0, 1], bg: "paris_attic_study", fx: "torch", tint: "rgba(245,158,11,0.12)", cast: [
      { sprite: S.ancient_scroll, x: 0.68, y: -32, lane: "back", size: 58, anim: "float", phase: 1.1 },
      { sprite: S.leonardo_da_vinci, x: 0.48, lane: "mid", size: 88, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [2, 3], bg: "vintage_workshop", fx: "sparks", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.40, lane: "back", size: 68, anim: "idle" },
      { sprite: S.campfire_brazier, x: 0.78, lane: "back", size: 70, anim: "bob", phase: 1.3 },
      { sprite: S.leonardo_da_vinci, x: 0.48, lane: "mid", size: 88, anim: "bob", phase: 0.0 },
      { sprite: S.gutenberg_press, x: 0.68, lane: "mid", size: 104, anim: "idle" }
    ], heroX: 0.18 },
    { chapters: [4, 5], bg: "renaissance_studio", fx: "torch", tint: "rgba(251,191,36,0.14)", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.36, lane: "back", size: 66, anim: "idle" },
      { sprite: S.ancient_scroll, x: 0.56, y: -36, lane: "back", size: 58, anim: "float", phase: 1.6 },
      { sprite: S.villager_traveler, x: 0.82, lane: "back", size: 82, anim: "bob", flip: true, phase: 2.3 },
      { sprite: S.leonardo_da_vinci, x: 0.44, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.gutenberg_press, x: 0.66, lane: "mid", size: 108, anim: "bob", phase: 0.9 }
    ], heroX: 0.18 },
    { chapters: [6, 7], bg: "medieval_great_hall", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.34, lane: "back", size: 78, anim: "bob", phase: 0.5 },
      { sprite: S.cheering_villager_b, x: 0.50, lane: "back", size: 78, anim: "bob", flip: true, phase: 1.8 },
      { sprite: S.merry_man_friar, x: 0.84, lane: "back", size: 84, anim: "nod", flip: true, phase: 2.6 },
      { sprite: S.leonardo_da_vinci, x: 0.44, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.gutenberg_press, x: 0.66, lane: "mid", size: 106, anim: "idle" }
    ], heroX: 0.16 },
    { chapters: [8, 9], bg: "nobel_hall", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 0.4 },
      { sprite: S.ancient_scroll, x: 0.56, y: -38, lane: "back", size: 58, anim: "float", phase: 1.5 },
      { sprite: S.cheering_villager_b, x: 0.84, lane: "back", size: 78, anim: "bob", flip: true, phase: 2.4 },
      { sprite: S.leonardo_da_vinci, x: 0.44, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.gutenberg_press, x: 0.68, lane: "mid", size: 106, anim: "bob", phase: 1.1 }
    ], heroX: 0.18 }
  ],

  "galileo-telescope": [
    { chapters: [0, 1], bg: "renaissance_studio", fx: "sunbeams", cast: [
      { sprite: S.ancient_scroll, x: 0.72, y: -32, lane: "back", size: 58, anim: "float", phase: 1.2 },
      { sprite: S.leonardo_da_vinci, x: 0.46, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.galileo_telescope, x: 0.66, lane: "mid", size: 96, anim: "idle" }
    ], heroX: 0.20 },
    { chapters: [2, 3], bg: "venice_canals", fx: "stars", tint: "rgba(15,23,42,0.28)", cast: [
      { sprite: S.ship, x: 0.82, y: 6, lane: "back", size: 112, anim: "bob", phase: 0.8 },
      { sprite: S.leonardo_da_vinci, x: 0.44, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.galileo_telescope, x: 0.64, lane: "mid", size: 100, anim: "bob", phase: 1.3 }
    ], heroX: 0.20 },
    { chapters: [4, 5], bg: "bethlehem_night", fx: "stars", tint: "rgba(30,27,75,0.24)", cast: [
      { sprite: S.leonardo_da_vinci, x: 0.48, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.galileo_telescope, x: 0.68, lane: "mid", size: 104, anim: "idle" }
    ], heroX: 0.22 },
    { chapters: [6, 7], bg: "nobel_hall", fx: "torch", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 0.6 },
      { sprite: S.ancient_scroll, x: 0.56, y: -36, lane: "back", size: 58, anim: "float", phase: 1.7 },
      { sprite: S.merry_man_friar, x: 0.82, lane: "back", size: 84, anim: "nod", flip: true, phase: 2.5 },
      { sprite: S.leonardo_da_vinci, x: 0.46, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.galileo_telescope, x: 0.68, lane: "mid", size: 98, anim: "idle" }
    ], heroX: 0.18 },
    { chapters: [8, 9], bg: "deep_space_orbit", fx: "stars", cast: [
      { sprite: S.leonardo_da_vinci, x: 0.44, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.galileo_telescope, x: 0.64, lane: "mid", size: 102, anim: "bob", phase: 1.2 },
      { sprite: S.apollo_capsule, x: 0.84, y: -56, lane: "back", size: 76, anim: "float", phase: 2.1 }
    ], heroX: 0.20 }
  ],

  "florence-nightingale": [
    { chapters: [0, 1], bg: "colonial_meadow_dawn", fx: "birds", cast: [
      { sprite: S.baby_lambs, x: 0.72, lane: "back", size: 74, anim: "nod", flip: true, phase: 1.4 },
      { sprite: S.marie_curie, x: 0.48, lane: "mid", size: 88, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [2, 3], bg: "ship_deck_view", fx: "mist_drift", tint: "rgba(30,41,59,0.22)", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.54, lane: "back", size: 68, anim: "idle" },
      { sprite: S.sea_gulls_fish, x: 0.78, y: -80, lane: "back", size: 64, anim: "soar", phase: 1.5 },
      { sprite: S.marie_curie, x: 0.44, lane: "mid", size: 88, anim: "walk", phase: 0.0 },
      { sprite: S.biblical_woman, x: 0.68, lane: "mid", size: 84, anim: "nod", flip: true, phase: 1.2 }
    ], heroX: 0.18 },
    { chapters: [4, 5], bg: "radium_shed_night", fx: "fireflies", tint: "rgba(251,191,36,0.16)", cast: [
      { sprite: S.campfire_brazier, x: 0.72, lane: "back", size: 68, anim: "bob", phase: 1.1 },
      { sprite: S.marie_curie, x: 0.48, lane: "mid", size: 90, anim: "walk", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [6, 7], bg: "paris_attic_study", fx: "sunbeams", cast: [
      { sprite: S.ancient_scroll, x: 0.66, y: -34, lane: "back", size: 58, anim: "float", phase: 1.3 },
      { sprite: S.marie_curie, x: 0.44, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.royal_king, x: 0.80, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.9 }
    ], heroX: 0.20 },
    { chapters: [8, 9], bg: "nobel_hall", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 0.5 },
      { sprite: S.biblical_woman, x: 0.54, lane: "back", size: 82, anim: "nod", phase: 1.7 },
      { sprite: S.cheering_villager_b, x: 0.84, lane: "back", size: 78, anim: "bob", flip: true, phase: 2.5 },
      { sprite: S.marie_curie, x: 0.46, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.white_dove, x: 0.70, y: -74, lane: "mid", size: 58, anim: "soar", phase: 1.1 }
    ], heroX: 0.18 }
  ],

  "machu-picchu": [
    { chapters: [0, 1], bg: "machu_picchu_clouds", fx: "mist_drift", cast: [
      { sprite: S.bald_eagle, x: 0.72, y: -82, lane: "back", size: 74, anim: "soar", phase: 0.8 },
      { sprite: S.native_guide, x: 0.44, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.68, lane: "mid", size: 84, anim: "walk", flip: true, phase: 1.5 }
    ], heroX: 0.20 },
    { chapters: [2, 3], bg: "rocky_mountains_pass", fx: "sparks", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.42, lane: "back", size: 68, anim: "idle" },
      { sprite: S.sheep_flock, x: 0.78, lane: "back", size: 86, anim: "nod", flip: true, phase: 1.7 },
      { sprite: S.native_guide, x: 0.48, lane: "mid", size: 88, anim: "bob", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.66, lane: "mid", size: 84, anim: "walk", flip: true, phase: 1.3 }
    ], heroX: 0.18 },
    { chapters: [4, 5], bg: "machu_picchu_clouds", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.34, lane: "back", size: 78, anim: "bob", phase: 0.4 },
      { sprite: S.sheep_flock, x: 0.50, lane: "back", size: 84, anim: "nod", phase: 1.6 },
      { sprite: S.cheering_villager_b, x: 0.68, lane: "back", size: 78, anim: "bob", flip: true, phase: 2.3 },
      { sprite: S.bald_eagle, x: 0.82, y: -80, lane: "back", size: 72, anim: "soar", phase: 0.9 },
      { sprite: S.native_guide, x: 0.42, lane: "mid", size: 90, anim: "bob", phase: 0.0 },
      { sprite: S.sacagawea_guide, x: 0.60, lane: "mid", size: 86, anim: "nod", flip: true, phase: 1.2 },
      { sprite: S.campfire_brazier, x: 0.80, lane: "mid", size: 72, anim: "bob", phase: 2.1 }
    ], heroX: 0.16 },
    { chapters: [6, 7], bg: "eden_waterfall_grove", fx: "mist_drift", cast: [
      { sprite: S.native_guide, x: 0.46, lane: "mid", size: 88, anim: "walk", phase: 0.0 },
      { sprite: S.sacagawea_guide, x: 0.72, lane: "mid", size: 86, anim: "nod", flip: true, phase: 1.4 }
    ], heroX: 0.20 },
    { chapters: [8, 9], bg: "machu_picchu_clouds", fx: "sunbeams", tint: "rgba(251,191,36,0.12)", cast: [
      { sprite: S.sheep_flock, x: 0.36, lane: "back", size: 84, anim: "nod", phase: 0.6 },
      { sprite: S.bald_eagle, x: 0.76, y: -82, lane: "back", size: 74, anim: "soar", phase: 1.7 },
      { sprite: S.frontier_explorer, x: 0.46, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.native_guide, x: 0.66, lane: "mid", size: 88, anim: "bob", flip: true, phase: 1.3 },
      { sprite: S.cheering_villager_a, x: 0.84, lane: "mid", size: 80, anim: "bob", flip: true, phase: 2.4 }
    ], heroX: 0.18 }
  ],

  "mansa-musa-timbuktu": [
    { chapters: [0, 1], bg: "nile_riverbank", fx: "sunbeams", cast: [
      { sprite: S.wooden_rowboat, x: 0.82, y: 6, lane: "back", size: 106, anim: "bob", phase: 0.6 },
      { sprite: S.treasure_chest, x: 0.56, lane: "back", size: 68, anim: "idle" },
      { sprite: S.pharaoh_ruler, x: 0.44, lane: "mid", size: 94, anim: "nod", phase: 0.0 },
      { sprite: S.camel_caravan, x: 0.70, lane: "mid", size: 102, anim: "walk", flip: true, phase: 1.4 }
    ], heroX: 0.18 },
    { chapters: [2, 3], bg: "egypt_desert", fx: "desert_shimmer", cast: [
      { sprite: S.camel_caravan, x: 0.36, lane: "back", size: 98, anim: "walk", phase: 0.5 },
      { sprite: S.treasure_chest, x: 0.52, lane: "back", size: 68, anim: "idle" },
      { sprite: S.camel_caravan, x: 0.70, lane: "back", size: 98, anim: "walk", phase: 1.8 },
      { sprite: S.royal_banner_tent, x: 0.86, lane: "back", size: 110, anim: "idle" },
      { sprite: S.pharaoh_ruler, x: 0.44, lane: "mid", size: 94, anim: "nod", phase: 0.0 },
      { sprite: S.wise_man_magi, x: 0.62, lane: "mid", size: 88, anim: "bob", flip: true, phase: 1.2 },
      { sprite: S.cheering_villager_a, x: 0.80, lane: "mid", size: 80, anim: "bob", flip: true, phase: 2.4 }
    ], heroX: 0.16 },
    { chapters: [4, 5], bg: "persian_palace", fx: "sunbeams", tint: "rgba(251,191,36,0.14)", cast: [
      { sprite: S.ancient_scroll, x: 0.58, y: -36, lane: "back", size: 58, anim: "float", phase: 0.9 },
      { sprite: S.treasure_chest, x: 0.78, lane: "back", size: 70, anim: "idle" },
      { sprite: S.pharaoh_ruler, x: 0.44, lane: "mid", size: 94, anim: "nod", phase: 0.0 },
      { sprite: S.egyptian_scribe, x: 0.68, lane: "mid", size: 86, anim: "nod", flip: true, phase: 1.4 }
    ], heroX: 0.18 },
    { chapters: [6, 7], bg: "timbuktu_library", fx: "sunbeams", cast: [
      { sprite: S.ancient_scroll, x: 0.36, y: -34, lane: "back", size: 58, anim: "float", phase: 0.7 },
      { sprite: S.cheering_villager_a, x: 0.52, lane: "back", size: 78, anim: "bob", phase: 1.8 },
      { sprite: S.camel_caravan, x: 0.82, lane: "back", size: 100, anim: "walk", flip: true, phase: 2.6 },
      { sprite: S.pharaoh_ruler, x: 0.42, lane: "mid", size: 92, anim: "nod", phase: 0.0 },
      { sprite: S.egyptian_scribe, x: 0.58, lane: "mid", size: 86, anim: "nod", phase: 1.1 },
      { sprite: S.wise_man_magi, x: 0.74, lane: "mid", size: 88, anim: "bob", flip: true, phase: 2.2 }
    ], heroX: 0.16 },
    { chapters: [8, 9], bg: "timbuktu_library", fx: "fireflies", tint: "rgba(245,158,11,0.12)", cast: [
      { sprite: S.ancient_scroll, x: 0.58, y: -34, lane: "back", size: 60, anim: "float", phase: 1.0 },
      { sprite: S.egyptian_scribe, x: 0.46, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.wise_man_magi, x: 0.72, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.6 }
    ], heroX: 0.20 }
  ],

  "everest-hillary-tenzing": [
    { chapters: [0, 1], bg: "rocky_mountains_pass", fx: "snow", cast: [
      { sprite: S.royal_banner_tent, x: 0.84, lane: "back", size: 108, anim: "idle" },
      { sprite: S.wooden_barrel_crates, x: 0.62, lane: "back", size: 68, anim: "idle" },
      { sprite: S.mountaineer_climber, x: 0.42, lane: "mid", size: 90, anim: "walk", phase: 0.0 },
      { sprite: S.mountaineer_climber, x: 0.68, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.4 }
    ], heroX: 0.18 },
    { chapters: [2, 3], bg: "iceland_volcano_glacier", fx: "snow", cam: "shake", tint: "rgba(191,219,254,0.16)", cast: [
      { sprite: S.mountaineer_climber, x: 0.44, lane: "mid", size: 90, anim: "bob", phase: 0.0 },
      { sprite: S.mountaineer_climber, x: 0.70, lane: "mid", size: 90, anim: "walk", flip: true, phase: 1.3 }
    ], heroX: 0.20 },
    { chapters: [4, 5], bg: "snowy_forest", fx: "snow", tint: "rgba(30,58,138,0.22)", cast: [
      { sprite: S.royal_banner_tent, x: 0.78, lane: "back", size: 104, anim: "idle" },
      { sprite: S.campfire_brazier, x: 0.60, lane: "back", size: 66, anim: "bob", phase: 1.2 },
      { sprite: S.mountaineer_climber, x: 0.46, lane: "mid", size: 90, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [6, 8], bg: "everest_summit", fx: "sunbeams", cast: [
      { sprite: S.bald_eagle, x: 0.78, y: -44, lane: "back", size: 74, anim: "fly", phase: 0.8 },
      { sprite: S.mountaineer_climber, x: 0.44, lane: "mid", size: 94, anim: "bob", phase: 0.0 },
      { sprite: S.mountaineer_climber, x: 0.64, lane: "mid", size: 92, anim: "bob", flip: true, phase: 1.3 }
    ], heroX: 0.20 },
    { chapters: [9, 9], bg: "rocky_mountains_pass", fx: "sunbeams", tint: "rgba(251,191,36,0.12)", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 0.4 },
      { sprite: S.cheering_villager_b, x: 0.54, lane: "back", size: 78, anim: "bob", flip: true, phase: 1.7 },
      { sprite: S.royal_banner_tent, x: 0.84, lane: "back", size: 108, anim: "idle" },
      { sprite: S.mountaineer_climber, x: 0.46, lane: "mid", size: 92, anim: "bob", phase: 0.0 },
      { sprite: S.mountaineer_climber, x: 0.68, lane: "mid", size: 90, anim: "bob", flip: true, phase: 1.4 }
    ], heroX: 0.16 }
  ]
};

export const BGS_WORLD_2 = {
  "ancient-greece-olympics": [
    "tuscan_hills", "ancient_town_courtyard", "olive_garden_night", "ancient_greek_stadium", "troy_city_square",
    "ancient_greek_stadium", "ancient_town_courtyard", "troy_city_square", "tuscan_hills", "ancient_greek_stadium"
  ],
  "ancient-rome-aqueducts": [
    "troy_city_square", "ancient_town_courtyard", "tuscan_hills", "rocky_mountains_pass", "pyramid_construction",
    "troy_city_square", "tuscan_hills", "ancient_town_courtyard", "nobel_hall", "troy_city_square"
  ],
  "gutenberg-press": [
    "paris_attic_study", "vintage_workshop", "renaissance_studio", "tuscan_hills", "vintage_workshop",
    "renaissance_studio", "medieval_great_hall", "paris_attic_study", "nobel_hall", "renaissance_studio"
  ],
  "galileo-telescope": [
    "ancient_town_courtyard", "renaissance_studio", "venice_canals", "bethlehem_night", "creation_cosmos",
    "bethlehem_night", "nobel_hall", "tuscan_hills", "deep_space_orbit", "bethlehem_night"
  ],
  "florence-nightingale": [
    "colonial_meadow_dawn", "paris_attic_study", "ship_deck_view", "stone_dungeon", "ancient_town_courtyard",
    "radium_shed_night", "paris_attic_study", "nobel_hall", "medieval_great_hall", "nobel_hall"
  ],
  "machu-picchu": [
    "machu_picchu_clouds", "rocky_mountains_pass", "machu_picchu_clouds", "tuscan_hills", "eden_waterfall_grove",
    "machu_picchu_clouds", "rocky_mountains_pass", "eden_waterfall_grove", "machu_picchu_clouds", "rocky_mountains_pass"
  ],
  "mansa-musa-timbuktu": [
    "nile_riverbank", "egypt_desert", "silk_road_gate", "egypt_desert", "persian_palace",
    "egypt_desert", "timbuktu_library", "ancient_town_courtyard", "timbuktu_library", "persian_palace"
  ],
  "everest-hillary-tenzing": [
    "rocky_mountains_pass", "snowy_forest", "iceland_volcano_glacier", "rocky_mountains_pass", "snowy_forest",
    "iceland_volcano_glacier", "rocky_mountains_pass", "everest_summit", "iceland_volcano_glacier", "rocky_mountains_pass"
  ]
};
