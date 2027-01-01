import { STORY_SPRITE_PATHS as S } from "./story-assets.js";

export const SCENES_BIBLE_2A = {
  // ==================== BIBLE ADVENTURES WAVE 2A (5) ====================
  "moses-red-sea": [
    { chapters: [0, 2], bg: "nile_riverbank", fx: "sunbeams", cast: [
      { sprite: S.egyptian_scribe, x: 0.84, lane: "back", size: 84, anim: "nod", flip: true, phase: 1.8 },
      { sprite: S.biblical_woman, x: 0.42, lane: "mid", size: 86, anim: "bob", phase: 0.0 },
      { sprite: S.manger_baby, x: 0.56, lane: "mid", size: 68, anim: "bob", phase: 0.9 },
      { sprite: S.queen_esther, x: 0.72, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.5 }
    ], heroX: 0.18 },
    { chapters: [3, 4], bg: "egypt_desert", fx: "embers", tint: "rgba(234,88,12,0.14)", cast: [
      { sprite: S.sheep_flock, x: 0.84, lane: "back", size: 78, anim: "nod", flip: true, phase: 1.9 },
      { sprite: S.moses_staff, x: 0.46, lane: "mid", size: 92, anim: "nod", phase: 0.0 },
      { sprite: S.burning_bush, x: 0.68, lane: "mid", size: 96, anim: "bob", phase: 0.8 }
    ], heroX: 0.20 },
    { chapters: [5, 8], bg: "persian_palace", fx: "lightning", tint: "rgba(30,41,59,0.20)", cast: [
      { sprite: S.egyptian_scribe, x: 0.36, lane: "back", size: 82, anim: "idle", phase: 0.5 },
      { sprite: S.campfire_brazier, x: 0.58, lane: "back", size: 68, anim: "bob", phase: 1.4 },
      { sprite: S.roman_guard, x: 0.86, lane: "back", size: 86, anim: "idle", flip: true, phase: 2.3 },
      { sprite: S.moses_staff, x: 0.46, lane: "mid", size: 92, anim: "bob", phase: 0.0 },
      { sprite: S.pharaoh_ruler, x: 0.74, lane: "mid", size: 94, anim: "nod", flip: true, phase: 1.2 }
    ], heroX: 0.18 },
    { chapters: [9, 11], bg: "egypt_desert", fx: "embers", cam: "shake", cast: [
      { sprite: S.camel_caravan, x: 0.36, lane: "back", size: 92, anim: "walk", phase: 0.4 },
      { sprite: S.galloping_horse, x: 0.70, lane: "back", size: 92, anim: "gallop", flip: true, phase: 1.7 },
      { sprite: S.pharaoh_ruler, x: 0.84, lane: "back", size: 90, anim: "bob", flip: true, phase: 2.6 },
      { sprite: S.cheering_villager_a, x: 0.40, lane: "mid", size: 82, anim: "walk", phase: 0.8 },
      { sprite: S.biblical_woman, x: 0.54, lane: "mid", size: 84, anim: "walk", phase: 1.9 },
      { sprite: S.moses_staff, x: 0.68, lane: "mid", size: 94, anim: "bob", phase: 0.0 }
    ], heroX: 0.16 },
    { chapters: [12, 14], bg: "red_sea_parted", fx: "divine_rays", cam: "zoomIn", cast: [
      { sprite: S.sheep_flock, x: 0.36, lane: "back", size: 78, anim: "walk", phase: 0.5 },
      { sprite: S.cattle_ox, x: 0.50, lane: "back", size: 84, anim: "walk", phase: 1.6 },
      { sprite: S.cheering_villager_a, x: 0.64, lane: "back", size: 80, anim: "walk", phase: 2.5 },
      { sprite: S.cheering_villager_b, x: 0.78, lane: "back", size: 80, anim: "walk", phase: 0.9 },
      { sprite: S.biblical_woman, x: 0.42, lane: "mid", size: 86, anim: "walk", phase: 1.2 },
      { sprite: S.boy_shepherd, x: 0.58, lane: "mid", size: 82, anim: "walk", phase: 2.1 },
      { sprite: S.moses_staff, x: 0.76, lane: "mid", size: 96, anim: "bob", phase: 0.0 }
    ], heroX: 0.16 },
    { chapters: [15, 15], bg: "galilee_shore", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 82, anim: "bob", phase: 0.3 },
      { sprite: S.cheering_villager_b, x: 0.68, lane: "back", size: 82, anim: "bob", flip: true, phase: 1.8 },
      { sprite: S.baby_lambs, x: 0.84, lane: "back", size: 72, anim: "bob", flip: true, phase: 2.7 },
      { sprite: S.white_dove, x: 0.56, y: -84, lane: "back", size: 58, anim: "soar", phase: 0.6 },
      { sprite: S.biblical_woman, x: 0.48, lane: "mid", size: 88, anim: "bob", phase: 0.0 },
      { sprite: S.moses_staff, x: 0.64, lane: "mid", size: 94, anim: "nod", flip: true, phase: 1.2 }
    ], heroX: 0.18 }
  ],

  "fiery-furnace": [
    { chapters: [0, 1], bg: "persian_palace", fx: "sunbeams", cast: [
      { sprite: S.royal_banner_tent, x: 0.84, lane: "back", size: 108, anim: "idle" },
      { sprite: S.roman_guard, x: 0.36, lane: "back", size: 86, anim: "idle", phase: 0.7 },
      { sprite: S.joseph_colorful_coat, x: 0.46, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.60, lane: "mid", size: 86, anim: "nod", phase: 1.3 },
      { sprite: S.royal_king, x: 0.76, lane: "mid", size: 94, anim: "nod", flip: true, phase: 2.2 }
    ], heroX: 0.18 },
    { chapters: [2, 4], bg: "ancient_town_courtyard", fx: "sparks", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 80, anim: "nod", phase: 0.5 },
      { sprite: S.cheering_villager_b, x: 0.50, lane: "back", size: 80, anim: "nod", flip: true, phase: 1.7 },
      { sprite: S.roman_guard, x: 0.68, lane: "back", size: 86, anim: "idle", flip: true, phase: 2.4 },
      { sprite: S.royal_banner_tent, x: 0.84, lane: "back", size: 108, anim: "idle" },
      { sprite: S.joseph_colorful_coat, x: 0.42, lane: "mid", size: 88, anim: "idle", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.56, lane: "mid", size: 86, anim: "idle", phase: 1.1 },
      { sprite: S.boy_shepherd, x: 0.70, lane: "mid", size: 82, anim: "idle", phase: 2.0 }
    ], heroX: 0.16 },
    { chapters: [5, 6], bg: "persian_palace", fx: "torch", cast: [
      { sprite: S.roman_guard, x: 0.84, lane: "back", size: 86, anim: "idle", flip: true, phase: 1.6 },
      { sprite: S.joseph_colorful_coat, x: 0.42, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.56, lane: "mid", size: 86, anim: "nod", phase: 1.2 },
      { sprite: S.royal_king, x: 0.74, lane: "mid", size: 94, anim: "bob", flip: true, phase: 2.3 }
    ], heroX: 0.18 },
    { chapters: [7, 8], bg: "fiery_furnace", fx: "embers", cam: "shake", tint: "rgba(234,88,12,0.16)", cast: [
      { sprite: S.campfire_brazier, x: 0.36, lane: "back", size: 74, anim: "bob", phase: 0.4 },
      { sprite: S.roman_guard, x: 0.84, lane: "back", size: 86, anim: "idle", flip: true, phase: 2.1 },
      { sprite: S.joseph_colorful_coat, x: 0.44, lane: "mid", size: 86, anim: "walk", phase: 0.0 },
      { sprite: S.angel_radiant, x: 0.58, y: -12, lane: "mid", size: 98, anim: "float", phase: 0.9 },
      { sprite: S.villager_traveler, x: 0.70, lane: "mid", size: 84, anim: "walk", flip: true, phase: 1.7 },
      { sprite: S.boy_shepherd, x: 0.80, lane: "mid", size: 80, anim: "bob", flip: true, phase: 2.6 }
    ], heroX: 0.16 },
    { chapters: [9, 9], bg: "ancient_town_courtyard", fx: "divine_rays", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 82, anim: "bob", phase: 0.6 },
      { sprite: S.cheering_villager_b, x: 0.84, lane: "back", size: 82, anim: "bob", flip: true, phase: 2.0 },
      { sprite: S.joseph_colorful_coat, x: 0.42, lane: "mid", size: 88, anim: "bob", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.54, lane: "mid", size: 86, anim: "bob", phase: 1.1 },
      { sprite: S.boy_shepherd, x: 0.66, lane: "mid", size: 82, anim: "bob", phase: 2.2 },
      { sprite: S.royal_king, x: 0.80, lane: "mid", size: 92, anim: "nod", flip: true, phase: 1.5 }
    ], heroX: 0.18 }
  ],

  "joshua-jericho": [
    { chapters: [0, 0], bg: "judean_hills_valley", fx: "sunbeams", cast: [
      { sprite: S.ancient_scroll, x: 0.68, y: -36, lane: "back", size: 58, anim: "float", phase: 0.8 },
      { sprite: S.shepherd, x: 0.50, lane: "mid", size: 90, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [1, 2], bg: "ancient_town_courtyard", fx: "stars", tint: "rgba(15,23,42,0.26)", cast: [
      { sprite: S.roman_guard, x: 0.84, lane: "back", size: 86, anim: "walk", flip: true, phase: 1.8 },
      { sprite: S.villager_traveler, x: 0.42, lane: "mid", size: 84, anim: "nod", phase: 0.0 },
      { sprite: S.boy_shepherd, x: 0.54, lane: "mid", size: 80, anim: "nod", phase: 1.1 },
      { sprite: S.biblical_woman, x: 0.70, lane: "mid", size: 86, anim: "bob", flip: true, phase: 2.0 }
    ], heroX: 0.18 },
    { chapters: [3, 4], bg: "nile_riverbank", fx: "divine_rays", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 80, anim: "walk", phase: 0.6 },
      { sprite: S.cheering_villager_b, x: 0.50, lane: "back", size: 80, anim: "walk", phase: 1.9 },
      { sprite: S.treasure_chest, x: 0.64, lane: "mid", size: 74, anim: "bob", phase: 0.8 },
      { sprite: S.shepherd, x: 0.46, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.angel_radiant, x: 0.80, y: -12, lane: "mid", size: 98, anim: "float", flip: true, phase: 1.4 }
    ], heroX: 0.18 },
    { chapters: [5, 7], bg: "troy_beach_walls", fx: "clouds", cast: [
      { sprite: S.royal_banner_tent, x: 0.84, lane: "back", size: 110, anim: "idle" },
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 80, anim: "walk", phase: 0.4 },
      { sprite: S.cheering_villager_b, x: 0.52, lane: "back", size: 80, anim: "walk", phase: 1.6 },
      { sprite: S.treasure_chest, x: 0.68, lane: "back", size: 72, anim: "bob", phase: 2.4 },
      { sprite: S.shepherd, x: 0.42, lane: "mid", size: 88, anim: "walk", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.58, lane: "mid", size: 84, anim: "walk", phase: 1.1 },
      { sprite: S.boy_shepherd, x: 0.74, lane: "mid", size: 80, anim: "walk", phase: 2.2 }
    ], heroX: 0.16 },
    { chapters: [8, 9], bg: "troy_city_square", fx: "sparks", cam: "shake", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 82, anim: "bob", phase: 0.3 },
      { sprite: S.cheering_villager_b, x: 0.50, lane: "back", size: 82, anim: "bob", flip: true, phase: 1.5 },
      { sprite: S.treasure_chest, x: 0.66, lane: "back", size: 74, anim: "bob", phase: 2.5 },
      { sprite: S.white_dove, x: 0.58, y: -86, lane: "back", size: 58, anim: "soar", phase: 0.7 },
      { sprite: S.shepherd, x: 0.42, lane: "mid", size: 90, anim: "bob", phase: 0.0 },
      { sprite: S.biblical_woman, x: 0.60, lane: "mid", size: 86, anim: "bob", flip: true, phase: 1.3 },
      { sprite: S.villager_traveler, x: 0.78, lane: "mid", size: 84, anim: "bob", flip: true, phase: 2.1 }
    ], heroX: 0.16 }
  ],

  "ruth-naomi": [
    { chapters: [0, 1], bg: "judean_hills_valley", fx: "clouds", tint: "rgba(180,83,9,0.14)", cast: [
      { sprite: S.sheep_flock, x: 0.82, lane: "back", size: 78, anim: "nod", flip: true, phase: 1.7 },
      { sprite: S.villager_traveler, x: 0.40, lane: "mid", size: 84, anim: "nod", phase: 0.0 },
      { sprite: S.biblical_woman, x: 0.56, lane: "mid", size: 86, anim: "nod", phase: 1.1 },
      { sprite: S.queen_esther, x: 0.70, lane: "mid", size: 86, anim: "nod", flip: true, phase: 2.2 }
    ], heroX: 0.18 },
    { chapters: [2, 3], bg: "tuscan_hills", fx: "sunbeams", cast: [
      { sprite: S.biblical_woman, x: 0.48, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.queen_esther, x: 0.66, lane: "mid", size: 88, anim: "bob", flip: true, phase: 1.3 }
    ], heroX: 0.22 },
    { chapters: [4, 5], bg: "ancient_town_courtyard", fx: "birds", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 80, anim: "nod", phase: 0.6 },
      { sprite: S.baby_lambs, x: 0.84, lane: "back", size: 72, anim: "bob", flip: true, phase: 2.1 },
      { sprite: S.loaves_and_fish_basket, x: 0.62, lane: "mid", size: 64, anim: "idle" },
      { sprite: S.biblical_woman, x: 0.46, lane: "mid", size: 86, anim: "walk", phase: 0.0 },
      { sprite: S.queen_esther, x: 0.74, lane: "mid", size: 86, anim: "walk", flip: true, phase: 1.4 }
    ], heroX: 0.18 },
    { chapters: [6, 7], bg: "judean_hills_valley", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 80, anim: "bob", phase: 0.5 },
      { sprite: S.cheering_villager_b, x: 0.52, lane: "back", size: 80, anim: "bob", flip: true, phase: 1.7 },
      { sprite: S.cattle_ox, x: 0.84, lane: "back", size: 84, anim: "nod", flip: true, phase: 2.6 },
      { sprite: S.loaves_and_fish_basket, x: 0.60, lane: "mid", size: 66, anim: "bob", phase: 0.9 },
      { sprite: S.queen_esther, x: 0.44, lane: "mid", size: 86, anim: "bob", phase: 0.0 },
      { sprite: S.shepherd, x: 0.74, lane: "mid", size: 90, anim: "nod", flip: true, phase: 1.3 }
    ], heroX: 0.16 },
    { chapters: [8, 9], bg: "ancient_town_courtyard", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 82, anim: "bob", phase: 0.4 },
      { sprite: S.cheering_villager_b, x: 0.84, lane: "back", size: 82, anim: "bob", flip: true, phase: 1.8 },
      { sprite: S.manger_baby, x: 0.58, lane: "mid", size: 68, anim: "bob", phase: 0.9 },
      { sprite: S.biblical_woman, x: 0.44, lane: "mid", size: 86, anim: "bob", phase: 0.0 },
      { sprite: S.queen_esther, x: 0.70, lane: "mid", size: 86, anim: "bob", flip: true, phase: 1.3 },
      { sprite: S.shepherd, x: 0.80, lane: "mid", size: 88, anim: "nod", flip: true, phase: 2.4 }
    ], heroX: 0.16 }
  ],

  "elijah-chariot": [
    { chapters: [0, 2], bg: "eden_waterfall_grove", fx: "birds", cast: [
      { sprite: S.bald_eagle, x: 0.58, y: -82, lane: "back", size: 74, anim: "soar", phase: 0.4 },
      { sprite: S.loaves_and_fish_basket, x: 0.62, lane: "mid", size: 64, anim: "idle" },
      { sprite: S.shepherd, x: 0.44, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.biblical_woman, x: 0.76, lane: "mid", size: 86, anim: "nod", flip: true, phase: 1.5 }
    ], heroX: 0.18 },
    { chapters: [3, 5], bg: "judean_hills_valley", fx: "lightning", cam: "shake", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 80, anim: "bob", phase: 0.5 },
      { sprite: S.cheering_villager_b, x: 0.50, lane: "back", size: 80, anim: "bob", flip: true, phase: 1.7 },
      { sprite: S.royal_king, x: 0.84, lane: "back", size: 90, anim: "nod", flip: true, phase: 2.5 },
      { sprite: S.campfire_brazier, x: 0.70, lane: "back", size: 70, anim: "bob", phase: 1.2 },
      { sprite: S.shepherd, x: 0.42, lane: "mid", size: 90, anim: "bob", phase: 0.0 },
      { sprite: S.burning_bush, x: 0.60, lane: "mid", size: 96, anim: "bob", phase: 0.8 },
      { sprite: S.villager_traveler, x: 0.76, lane: "mid", size: 84, anim: "nod", flip: true, phase: 2.0 }
    ], heroX: 0.16 },
    { chapters: [6, 6], bg: "galilee_shore", fx: "rain", cast: [
      { sprite: S.sea_gulls_fish, x: 0.64, y: -74, lane: "back", size: 74, anim: "soar", phase: 0.5 },
      { sprite: S.shepherd, x: 0.46, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.boy_shepherd, x: 0.68, lane: "mid", size: 82, anim: "bob", flip: true, phase: 1.3 }
    ], heroX: 0.20 },
    { chapters: [7, 7], bg: "stone_dungeon", fx: "mist_drift", tint: "rgba(30,58,138,0.18)", cast: [
      { sprite: S.white_dove, x: 0.68, y: -56, lane: "back", size: 58, anim: "soar", flip: true, phase: 0.7 },
      { sprite: S.shepherd, x: 0.48, lane: "mid", size: 88, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [8, 9], bg: "nile_riverbank", fx: "sunbeams", cast: [
      { sprite: S.cattle_ox, x: 0.84, lane: "back", size: 86, anim: "walk", flip: true, phase: 1.9 },
      { sprite: S.sheep_flock, x: 0.36, lane: "back", size: 78, anim: "nod", phase: 0.6 },
      { sprite: S.white_dove, x: 0.60, y: -82, lane: "back", size: 58, anim: "soar", phase: 0.3 },
      { sprite: S.shepherd, x: 0.46, lane: "mid", size: 88, anim: "walk", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.66, lane: "mid", size: 86, anim: "walk", phase: 1.2 }
    ], heroX: 0.18 },
    { chapters: [10, 11], bg: "creation_cosmos", fx: "divine_rays", cam: "zoomIn", cast: [
      { sprite: S.galloping_horse, x: 0.76, y: -26, lane: "back", size: 96, anim: "gallop", phase: 0.4 },
      { sprite: S.angel_radiant, x: 0.56, y: -42, lane: "back", size: 96, anim: "float", phase: 1.1 },
      { sprite: S.white_dove, x: 0.38, y: -82, lane: "back", size: 58, anim: "soar", phase: 2.0 },
      { sprite: S.burning_bush, x: 0.66, lane: "mid", size: 90, anim: "bob", phase: 0.7 },
      { sprite: S.shepherd, x: 0.44, lane: "mid", size: 90, anim: "float", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.82, lane: "mid", size: 86, anim: "bob", flip: true, phase: 1.6 }
    ], heroX: 0.16 }
  ]
};

export const BGS_BIBLE_2A = {
  "moses-red-sea": [
    "nile_riverbank", "egypt_desert", "pyramid_construction", "egypt_desert",
    "judean_hills_valley", "persian_palace", "nile_riverbank", "olive_garden_night",
    "upper_room_table", "egypt_desert", "galilee_shore", "bethlehem_night",
    "red_sea_parted", "underwater_deep", "red_sea_parted", "galilee_shore"
  ],
  "fiery-furnace": [
    "persian_palace", "egypt_desert", "ancient_town_courtyard", "egypt_desert",
    "royal_war_tent", "persian_palace", "ancient_town_courtyard", "stone_dungeon",
    "fiery_furnace", "persian_palace"
  ],
  "joshua-jericho": [
    "judean_hills_valley", "troy_beach_walls", "bethlehem_night", "nile_riverbank",
    "olive_garden_night", "royal_war_tent", "troy_beach_walls", "egypt_desert",
    "troy_city_square", "ancient_town_courtyard"
  ],
  "ruth-naomi": [
    "egypt_desert", "judean_hills_valley", "tuscan_hills", "judean_hills_valley",
    "ancient_town_courtyard", "colonial_meadow_dawn", "judean_hills_valley", "upper_room_table",
    "ancient_town_courtyard", "garden_eden"
  ],
  "elijah-chariot": [
    "persian_palace", "eden_waterfall_grove", "ancient_town_courtyard", "judean_hills_valley",
    "egypt_desert", "judean_hills_valley", "galilee_shore", "stone_dungeon",
    "tuscan_hills", "nile_riverbank", "creation_cosmos", "nile_riverbank"
  ]
};
