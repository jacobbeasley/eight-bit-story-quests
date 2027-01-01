import { STORY_SPRITE_PATHS as S } from "./story-assets.js";

export const SCENES_BIBLE_2B = {
  // ==================== BIBLE ADVENTURES WAVE 2B (5) ====================
  "abraham-stars": [
    { chapters: [0, 1], bg: "bethlehem_night", fx: "stars", cast: [
      { sprite: S.campfire_brazier, x: 0.78, lane: "back", size: 68, anim: "bob", phase: 0.6 },
      { sprite: S.shepherd, x: 0.44, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.biblical_woman, x: 0.62, lane: "mid", size: 86, anim: "nod", flip: true, phase: 1.4 }
    ], heroX: 0.20 },
    { chapters: [2, 4], bg: "egypt_desert", fx: "sunbeams", cast: [
      { sprite: S.camel_caravan, x: 0.36, lane: "back", size: 96, anim: "walk", phase: 0.5 },
      { sprite: S.sheep_flock, x: 0.54, lane: "back", size: 80, anim: "walk", phase: 1.7 },
      { sprite: S.baby_lambs, x: 0.70, lane: "back", size: 70, anim: "bob", phase: 2.6 },
      { sprite: S.villager_traveler, x: 0.84, lane: "back", size: 82, anim: "walk", flip: true, phase: 1.1 },
      { sprite: S.shepherd, x: 0.44, lane: "mid", size: 88, anim: "walk", phase: 0.0 },
      { sprite: S.biblical_woman, x: 0.62, lane: "mid", size: 86, anim: "walk", phase: 1.3 }
    ], heroX: 0.16 },
    { chapters: [5, 7], bg: "creation_cosmos", fx: "stars", tint: "rgba(15,23,42,0.22)", cast: [
      { sprite: S.angel_radiant, x: 0.76, y: -38, lane: "back", size: 92, anim: "float", flip: true, phase: 0.8 },
      { sprite: S.shepherd, x: 0.48, lane: "mid", size: 90, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [8, 9], bg: "egypt_desert", fx: "sunbeams", cast: [
      { sprite: S.royal_banner_tent, x: 0.36, lane: "back", size: 102, anim: "idle" },
      { sprite: S.banquet_table, x: 0.58, lane: "back", size: 96, anim: "idle" },
      { sprite: S.angel_radiant, x: 0.80, y: -12, lane: "back", size: 92, anim: "float", flip: true, phase: 0.9 },
      { sprite: S.shepherd, x: 0.42, lane: "mid", size: 88, anim: "bob", phase: 0.0 },
      { sprite: S.biblical_woman, x: 0.54, lane: "mid", size: 86, anim: "nod", phase: 1.5 },
      { sprite: S.villager_traveler, x: 0.72, lane: "mid", size: 84, anim: "nod", flip: true, phase: 2.3 }
    ], heroX: 0.16 },
    { chapters: [10, 11], bg: "bethlehem_night", fx: "divine_rays", cast: [
      { sprite: S.white_dove, x: 0.56, y: -76, lane: "back", size: 58, anim: "soar", phase: 0.4 },
      { sprite: S.sheep_flock, x: 0.82, lane: "back", size: 78, anim: "nod", flip: true, phase: 1.9 },
      { sprite: S.shepherd, x: 0.42, lane: "mid", size: 88, anim: "bob", phase: 0.0 },
      { sprite: S.manger_baby, x: 0.56, lane: "mid", size: 74, anim: "bob", phase: 1.1 },
      { sprite: S.biblical_woman, x: 0.70, lane: "mid", size: 86, anim: "bob", flip: true, phase: 2.2 }
    ], heroX: 0.18 }
  ],

  "gideon-torches": [
    { chapters: [0, 2], bg: "eden_waterfall_grove", fx: "divine_rays", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.36, lane: "back", size: 68, anim: "idle" },
      { sprite: S.boy_shepherd, x: 0.50, lane: "mid", size: 86, anim: "nod", phase: 0.0 },
      { sprite: S.angel_radiant, x: 0.76, y: -18, lane: "mid", size: 96, anim: "float", flip: true, phase: 1.2 }
    ], heroX: 0.20 },
    { chapters: [3, 4], bg: "judean_hills_valley", fx: "clouds", cast: [
      { sprite: S.royal_banner_tent, x: 0.36, lane: "back", size: 106, anim: "idle" },
      { sprite: S.cheering_villager_a, x: 0.52, lane: "back", size: 80, anim: "bob", phase: 0.5 },
      { sprite: S.cheering_villager_b, x: 0.68, lane: "back", size: 80, anim: "bob", flip: true, phase: 1.7 },
      { sprite: S.villager_traveler, x: 0.84, lane: "back", size: 82, anim: "nod", flip: true, phase: 2.5 },
      { sprite: S.shepherd, x: 0.44, lane: "mid", size: 88, anim: "bob", phase: 0.0 },
      { sprite: S.boy_shepherd, x: 0.62, lane: "mid", size: 84, anim: "walk", flip: true, phase: 1.2 }
    ], heroX: 0.16 },
    { chapters: [5, 6], bg: "olive_garden_night", fx: "fireflies", tint: "rgba(15,23,42,0.28)", cast: [
      { sprite: S.royal_banner_tent, x: 0.82, lane: "back", size: 104, anim: "idle" },
      { sprite: S.shepherd, x: 0.46, lane: "mid", size: 86, anim: "walk", phase: 0.0 },
      { sprite: S.roman_guard, x: 0.68, lane: "mid", size: 84, anim: "nod", flip: true, phase: 1.6 }
    ], heroX: 0.22 },
    { chapters: [7, 8], bg: "bethlehem_night", fx: "torch", cam: "shake", tint: "rgba(249,115,22,0.16)", cast: [
      { sprite: S.campfire_brazier, x: 0.36, lane: "back", size: 70, anim: "bob", phase: 0.3 },
      { sprite: S.cheering_villager_a, x: 0.50, lane: "back", size: 80, anim: "bob", phase: 1.4 },
      { sprite: S.campfire_brazier, x: 0.64, lane: "back", size: 70, anim: "bob", phase: 2.2 },
      { sprite: S.cheering_villager_b, x: 0.78, lane: "back", size: 80, anim: "bob", flip: true, phase: 0.9 },
      { sprite: S.shepherd, x: 0.44, lane: "mid", size: 90, anim: "bob", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.60, lane: "mid", size: 84, anim: "bob", phase: 1.7 },
      { sprite: S.campfire_brazier, x: 0.84, lane: "mid", size: 72, anim: "bob", phase: 2.8 }
    ], heroX: 0.16 },
    { chapters: [9, 9], bg: "sunrise_tomb", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.38, lane: "back", size: 82, anim: "bob", phase: 0.6 },
      { sprite: S.cheering_villager_b, x: 0.68, lane: "back", size: 82, anim: "bob", flip: true, phase: 1.9 },
      { sprite: S.biblical_woman, x: 0.84, lane: "back", size: 84, anim: "bob", flip: true, phase: 2.7 },
      { sprite: S.shepherd, x: 0.52, lane: "mid", size: 90, anim: "bob", phase: 0.0 }
    ], heroX: 0.18 }
  ],

  "prodigal-son": [
    { chapters: [0, 1], bg: "judean_hills_valley", fx: "sunbeams", cast: [
      { sprite: S.sheep_flock, x: 0.82, lane: "back", size: 78, anim: "nod", flip: true, phase: 1.5 },
      { sprite: S.shepherd, x: 0.44, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.boy_shepherd, x: 0.64, lane: "mid", size: 84, anim: "walk", phase: 1.1 }
    ], heroX: 0.20 },
    { chapters: [2, 2], bg: "troy_city_square", fx: "sparks", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 80, anim: "bob", phase: 0.4 },
      { sprite: S.banquet_table, x: 0.58, lane: "back", size: 98, anim: "idle" },
      { sprite: S.cheering_villager_b, x: 0.80, lane: "back", size: 80, anim: "bob", flip: true, phase: 1.8 },
      { sprite: S.boy_shepherd, x: 0.46, lane: "mid", size: 86, anim: "bob", phase: 0.0 },
      { sprite: S.treasure_chest, x: 0.68, lane: "mid", size: 68, anim: "idle" }
    ], heroX: 0.18 },
    { chapters: [3, 4], bg: "foggy_dragon_marsh", fx: "rain", tint: "rgba(30,41,59,0.28)", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.78, lane: "back", size: 68, anim: "idle" },
      { sprite: S.boy_shepherd, x: 0.50, lane: "mid", size: 84, anim: "idle", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [5, 5], bg: "judean_hills_valley", fx: "sunbeams", cast: [
      { sprite: S.shepherd, x: 0.44, lane: "mid", size: 92, anim: "walk", phase: 0.0 },
      { sprite: S.boy_shepherd, x: 0.72, lane: "mid", size: 84, anim: "walk", flip: true, phase: 1.0 }
    ], heroX: 0.20 },
    { chapters: [6, 7], bg: "upper_room_table", fx: "torch", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 80, anim: "bob", phase: 0.5 },
      { sprite: S.banquet_table, x: 0.58, lane: "back", size: 102, anim: "idle" },
      { sprite: S.cheering_villager_b, x: 0.76, lane: "back", size: 80, anim: "bob", flip: true, phase: 1.8 },
      { sprite: S.biblical_woman, x: 0.86, lane: "back", size: 82, anim: "bob", flip: true, phase: 2.6 },
      { sprite: S.shepherd, x: 0.42, lane: "mid", size: 90, anim: "bob", phase: 0.0 },
      { sprite: S.boy_shepherd, x: 0.56, lane: "mid", size: 84, anim: "bob", phase: 1.1 },
      { sprite: S.villager_traveler, x: 0.72, lane: "mid", size: 86, anim: "nod", flip: true, phase: 2.2 }
    ], heroX: 0.16 }
  ],

  "zacchaeus-tree": [
    { chapters: [0, 1], bg: "upper_room_table", fx: "clouds", tint: "rgba(51,65,85,0.16)", cast: [
      { sprite: S.treasure_chest, x: 0.74, lane: "back", size: 70, anim: "idle" },
      { sprite: S.villager_traveler, x: 0.48, lane: "mid", size: 82, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [2, 3], bg: "troy_city_square", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 82, anim: "bob", phase: 0.4 },
      { sprite: S.biblical_woman, x: 0.50, lane: "back", size: 84, anim: "nod", phase: 1.5 },
      { sprite: S.cheering_villager_b, x: 0.64, lane: "back", size: 82, anim: "bob", flip: true, phase: 2.4 },
      { sprite: S.shepherd, x: 0.80, lane: "back", size: 86, anim: "nod", flip: true, phase: 0.9 },
      { sprite: S.villager_traveler, x: 0.44, y: -36, lane: "mid", size: 76, anim: "bob", phase: 0.0 },
      { sprite: S.boy_shepherd, x: 0.70, lane: "mid", size: 82, anim: "bob", flip: true, phase: 1.8 }
    ], heroX: 0.16 },
    { chapters: [4, 5], bg: "eden_waterfall_grove", fx: "divine_rays", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 80, anim: "nod", phase: 0.7 },
      { sprite: S.cheering_villager_b, x: 0.84, lane: "back", size: 80, anim: "nod", flip: true, phase: 2.1 },
      { sprite: S.jesus_robe, x: 0.50, lane: "mid", size: 94, anim: "nod", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.70, y: -26, lane: "mid", size: 78, anim: "bob", flip: true, phase: 1.3 }
    ], heroX: 0.18 },
    { chapters: [6, 7], bg: "upper_room_table", fx: "sunbeams", cast: [
      { sprite: S.banquet_table, x: 0.58, lane: "back", size: 100, anim: "idle" },
      { sprite: S.loaves_and_fish_basket, x: 0.36, lane: "back", size: 64, anim: "idle" },
      { sprite: S.treasure_chest, x: 0.82, lane: "back", size: 68, anim: "bob", phase: 2.0 },
      { sprite: S.jesus_robe, x: 0.44, lane: "mid", size: 92, anim: "nod", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.62, lane: "mid", size: 82, anim: "bob", flip: true, phase: 1.1 },
      { sprite: S.cheering_villager_a, x: 0.78, lane: "mid", size: 80, anim: "bob", flip: true, phase: 2.4 }
    ], heroX: 0.16 }
  ],

  "nehemiah-wall": [
    { chapters: [0, 3], bg: "persian_palace", fx: "torch", cast: [
      { sprite: S.ancient_scroll, x: 0.54, y: -34, lane: "back", size: 56, anim: "float", phase: 0.6 },
      { sprite: S.roman_guard, x: 0.84, lane: "back", size: 86, anim: "idle", flip: true, phase: 1.9 },
      { sprite: S.shepherd, x: 0.42, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.royal_king, x: 0.68, lane: "mid", size: 94, anim: "nod", flip: true, phase: 1.3 }
    ], heroX: 0.18 },
    { chapters: [4, 4], bg: "olive_garden_night", fx: "stars", tint: "rgba(15,23,42,0.34)", cast: [
      { sprite: S.donkey, x: 0.68, lane: "back", size: 86, anim: "walk", flip: true, phase: 1.1 },
      { sprite: S.shepherd, x: 0.48, lane: "mid", size: 88, anim: "walk", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [5, 6], bg: "great_wall_construction", fx: "sunbeams", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.36, lane: "back", size: 70, anim: "idle" },
      { sprite: S.cheering_villager_a, x: 0.50, lane: "back", size: 80, anim: "bob", phase: 0.5 },
      { sprite: S.biblical_woman, x: 0.66, lane: "back", size: 82, anim: "bob", phase: 1.7 },
      { sprite: S.cheering_villager_b, x: 0.82, lane: "back", size: 80, anim: "bob", flip: true, phase: 2.6 },
      { sprite: S.shepherd, x: 0.44, lane: "mid", size: 88, anim: "bob", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.62, lane: "mid", size: 84, anim: "walk", phase: 1.2 },
      { sprite: S.boy_shepherd, x: 0.78, lane: "mid", size: 80, anim: "bob", flip: true, phase: 2.3 }
    ], heroX: 0.16 },
    { chapters: [7, 8], bg: "great_wall_watchtower", fx: "clouds", tint: "rgba(71,85,105,0.16)", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.36, lane: "back", size: 68, anim: "idle" },
      { sprite: S.roman_guard, x: 0.82, lane: "back", size: 86, anim: "nod", flip: true, phase: 1.8 },
      { sprite: S.shepherd, x: 0.46, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.64, lane: "mid", size: 84, anim: "bob", phase: 1.2 }
    ], heroX: 0.18 },
    { chapters: [9, 9], bg: "great_wall", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 82, anim: "bob", phase: 0.4 },
      { sprite: S.biblical_woman, x: 0.52, lane: "back", size: 84, anim: "bob", phase: 1.5 },
      { sprite: S.cheering_villager_b, x: 0.68, lane: "back", size: 82, anim: "bob", flip: true, phase: 2.4 },
      { sprite: S.royal_banner_tent, x: 0.84, lane: "back", size: 106, anim: "idle" },
      { sprite: S.shepherd, x: 0.46, lane: "mid", size: 90, anim: "bob", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.64, lane: "mid", size: 84, anim: "bob", flip: true, phase: 1.1 }
    ], heroX: 0.16 }
  ]
};

export const BGS_BIBLE_2B = {
  "abraham-stars": [
    "bethlehem_night", "judean_hills_valley", "egypt_desert", "eden_waterfall_grove",
    "judean_hills_valley", "olive_garden_night", "creation_cosmos", "sunrise_tomb",
    "egypt_desert", "ancient_town_courtyard", "judean_hills_valley", "bethlehem_night"
  ],
  "gideon-torches": [
    "ancient_town_courtyard", "eden_waterfall_grove", "judean_hills_valley", "royal_war_tent",
    "judean_hills_valley", "galilee_shore", "olive_garden_night", "royal_war_tent",
    "bethlehem_night", "sunrise_tomb"
  ],
  "prodigal-son": [
    "judean_hills_valley", "egypt_desert", "troy_city_square", "foggy_dragon_marsh",
    "olive_garden_night", "judean_hills_valley", "upper_room_table", "ancient_town_courtyard"
  ],
  "zacchaeus-tree": [
    "upper_room_table", "ancient_town_courtyard", "troy_city_square", "garden_eden",
    "eden_waterfall_grove", "ancient_town_courtyard", "upper_room_table", "ancient_town_courtyard"
  ],
  "nehemiah-wall": [
    "persian_palace", "ancient_town_courtyard", "persian_palace", "judean_hills_valley",
    "olive_garden_night", "ancient_town_courtyard", "great_wall_construction", "great_wall_watchtower",
    "great_wall_construction", "great_wall"
  ]
};
