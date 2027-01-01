import { STORY_SPRITE_PATHS as S } from "./story-assets.js";

export const SCENES_LEGENDS_2B = {
  // ==================== CLASSIC FAIRYTALES & FABLES (5) ====================
  "johnny-appleseed": [
    { chapters: [0, 1], bg: "colonial_meadow_dawn", fx: "birds", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.72, lane: "back", size: 68, anim: "idle" },
      { sprite: S.frontier_explorer, x: 0.48, lane: "mid", size: 88, anim: "walk", phase: 0.0 }
    ], heroX: 0.20 },
    { chapters: [2, 3], bg: "sherwood_forest", fx: "fireflies", cast: [
      { sprite: S.wild_deer, x: 0.36, lane: "back", size: 80, anim: "nod", phase: 0.5 },
      { sprite: S.brown_bear, x: 0.62, lane: "back", size: 88, anim: "bob", flip: true, phase: 1.6 },
      { sprite: S.white_dove, x: 0.82, y: -22, lane: "back", size: 54, anim: "bob", flip: true, phase: 2.3 },
      { sprite: S.frontier_explorer, x: 0.46, lane: "mid", size: 88, anim: "walk", phase: 0.0 },
      { sprite: S.baby_lambs, x: 0.74, lane: "mid", size: 68, anim: "bob", flip: true, phase: 1.1 }
    ], heroX: 0.18 },
    { chapters: [4, 5], bg: "frontier_town", fx: "torch", tint: "rgba(234,88,12,0.12)", cast: [
      { sprite: S.covered_wagon, x: 0.82, lane: "back", size: 108, anim: "idle" },
      { sprite: S.campfire_brazier, x: 0.58, lane: "back", size: 66, anim: "bob", phase: 0.9 },
      { sprite: S.cheering_villager_a, x: 0.38, lane: "back", size: 78, anim: "nod", phase: 1.8 },
      { sprite: S.frontier_explorer, x: 0.46, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.pilgrim_settler, x: 0.68, lane: "mid", size: 84, anim: "bob", flip: true, phase: 1.3 }
    ], heroX: 0.18 },
    { chapters: [6, 7], bg: "eden_waterfall_grove", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 0.4 },
      { sprite: S.cheering_villager_b, x: 0.52, lane: "back", size: 78, anim: "bob", flip: true, phase: 1.7 },
      { sprite: S.wild_deer, x: 0.72, lane: "back", size: 78, anim: "nod", flip: true, phase: 2.5 },
      { sprite: S.covered_wagon, x: 0.84, lane: "back", size: 104, anim: "idle" },
      { sprite: S.frontier_explorer, x: 0.44, lane: "mid", size: 88, anim: "bob", phase: 0.0 },
      { sprite: S.pilgrim_settler, x: 0.64, lane: "mid", size: 84, anim: "nod", flip: true, phase: 1.2 },
      { sprite: S.villager_traveler, x: 0.78, lane: "mid", size: 82, anim: "bob", flip: true, phase: 2.1 }
    ], heroX: 0.16 },
    { chapters: [8, 9], bg: "colonial_meadow_dawn", fx: "sunbeams", tint: "rgba(251,191,36,0.12)", cast: [
      { sprite: S.white_dove, x: 0.76, y: -20, lane: "back", size: 54, anim: "bob", flip: true, phase: 1.4 },
      { sprite: S.frontier_explorer, x: 0.48, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.68, lane: "mid", size: 84, anim: "nod", flip: true, phase: 1.1 }
    ], heroX: 0.20 }
  ],

  "cinderella-slipper": [
    { chapters: [0, 2], bg: "garden_eden", fx: "birds", cast: [
      { sprite: S.white_dove, x: 0.72, y: -18, lane: "back", size: 54, anim: "bob", flip: true, phase: 0.8 },
      { sprite: S.cinderella_princess, x: 0.48, lane: "mid", size: 88, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [3, 5], bg: "eden_waterfall_grove", fx: "stars", tint: "rgba(191,219,254,0.16)", cast: [
      { sprite: S.galloping_horse, x: 0.80, lane: "back", size: 88, anim: "bob", flip: true, phase: 1.5 },
      { sprite: S.cinderella_princess, x: 0.44, lane: "mid", size: 90, anim: "bob", phase: 0.0 },
      { sprite: S.angel_radiant, x: 0.64, lane: "mid", size: 92, anim: "nod", flip: true, phase: 1.1 }
    ], heroX: 0.18 },
    { chapters: [6, 6], bg: "medieval_great_hall", fx: "sparks", tint: "rgba(251,191,36,0.14)", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 0.4 },
      { sprite: S.cheering_villager_b, x: 0.50, lane: "back", size: 78, anim: "bob", flip: true, phase: 1.6 },
      { sprite: S.banquet_table, x: 0.68, lane: "back", size: 98, anim: "idle" },
      { sprite: S.royal_banner_tent, x: 0.84, lane: "back", size: 106, anim: "idle" },
      { sprite: S.cinderella_princess, x: 0.44, lane: "mid", size: 90, anim: "bob", phase: 0.0 },
      { sprite: S.royal_king, x: 0.62, lane: "mid", size: 90, anim: "nod", flip: true, phase: 1.2 },
      { sprite: S.princess_sabra, x: 0.80, lane: "mid", size: 84, anim: "nod", flip: true, phase: 2.3 }
    ], heroX: 0.16 },
    { chapters: [7, 8], bg: "camelot_castle", fx: "stars", tint: "rgba(30,58,138,0.22)", cast: [
      { sprite: S.medieval_knight_b, x: 0.78, lane: "back", size: 86, anim: "nod", flip: true, phase: 1.7 },
      { sprite: S.cinderella_princess, x: 0.44, lane: "mid", size: 88, anim: "walk", phase: 0.0 },
      { sprite: S.royal_king, x: 0.66, lane: "mid", size: 90, anim: "walk", flip: true, phase: 1.1 }
    ], heroX: 0.20 },
    { chapters: [9, 9], bg: "medieval_great_hall", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 0.5 },
      { sprite: S.cheering_villager_b, x: 0.52, lane: "back", size: 78, anim: "bob", flip: true, phase: 1.8 },
      { sprite: S.royal_banner_tent, x: 0.84, lane: "back", size: 108, anim: "idle" },
      { sprite: S.cinderella_princess, x: 0.46, lane: "mid", size: 92, anim: "bob", phase: 0.0 },
      { sprite: S.royal_king, x: 0.66, lane: "mid", size: 92, anim: "nod", flip: true, phase: 1.2 },
      { sprite: S.angel_radiant, x: 0.78, lane: "mid", size: 88, anim: "nod", flip: true, phase: 2.2 }
    ], heroX: 0.16 }
  ],

  "jack-beanstalk": [
    { chapters: [0, 2], bg: "garden_eden", fx: "birds", cast: [
      { sprite: S.cattle_ox, x: 0.78, lane: "back", size: 88, anim: "nod", flip: true, phase: 1.4 },
      { sprite: S.boy_shepherd, x: 0.44, lane: "mid", size: 84, anim: "walk", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.64, lane: "mid", size: 86, anim: "nod", flip: true, phase: 1.0 }
    ], heroX: 0.20 },
    { chapters: [3, 3], bg: "beanstalk_clouds", fx: "mist_drift", cast: [
      { sprite: S.bald_eagle, x: 0.76, y: -24, lane: "back", size: 72, anim: "bob", flip: true, phase: 1.2 },
      { sprite: S.boy_shepherd, x: 0.48, lane: "mid", size: 86, anim: "walk", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [4, 6], bg: "medieval_great_hall", fx: "torch", cam: "shake", tint: "rgba(15,23,42,0.18)", cast: [
      { sprite: S.treasure_chest, x: 0.36, lane: "back", size: 68, anim: "idle" },
      { sprite: S.banquet_table, x: 0.56, lane: "back", size: 96, anim: "idle" },
      { sprite: S.white_dove, x: 0.68, lane: "back", size: 54, anim: "bob", phase: 1.6 },
      { sprite: S.boy_shepherd, x: 0.44, lane: "mid", size: 84, anim: "bob", phase: 0.0 },
      { sprite: S.goliath_giant, x: 0.78, lane: "mid", size: 112, anim: "nod", flip: true, phase: 1.2 }
    ], heroX: 0.16 },
    { chapters: [7, 8], bg: "beanstalk_clouds", fx: "sparks", cam: "shake", cast: [
      { sprite: S.boy_shepherd, x: 0.44, lane: "mid", size: 86, anim: "walk", phase: 0.0 },
      { sprite: S.goliath_giant, x: 0.76, lane: "mid", size: 110, anim: "walk", flip: true, phase: 1.3 }
    ], heroX: 0.20 },
    { chapters: [9, 9], bg: "eden_waterfall_grove", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 0.5 },
      { sprite: S.cheering_villager_b, x: 0.52, lane: "back", size: 78, anim: "bob", flip: true, phase: 1.8 },
      { sprite: S.treasure_chest, x: 0.72, lane: "back", size: 68, anim: "idle" },
      { sprite: S.boy_shepherd, x: 0.46, lane: "mid", size: 86, anim: "bob", phase: 0.0 },
      { sprite: S.biblical_woman, x: 0.64, lane: "mid", size: 84, anim: "nod", flip: true, phase: 1.1 },
      { sprite: S.white_dove, x: 0.82, y: -14, lane: "mid", size: 54, anim: "bob", flip: true, phase: 2.2 }
    ], heroX: 0.16 }
  ],

  "pinocchio-heart": [
    { chapters: [0, 2], bg: "renaissance_studio", fx: "sunbeams", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.78, lane: "back", size: 68, anim: "idle" },
      { sprite: S.pinocchio_puppet, x: 0.46, lane: "mid", size: 86, anim: "bob", phase: 0.0 },
      { sprite: S.leonardo_da_vinci, x: 0.66, lane: "mid", size: 90, anim: "nod", flip: true, phase: 1.2 }
    ], heroX: 0.20 },
    { chapters: [3, 5], bg: "venice_canals", fx: "sparks", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 0.4 },
      { sprite: S.cheering_villager_b, x: 0.52, lane: "back", size: 78, anim: "bob", flip: true, phase: 1.7 },
      { sprite: S.royal_banner_tent, x: 0.84, lane: "back", size: 106, anim: "idle" },
      { sprite: S.pinocchio_puppet, x: 0.44, lane: "mid", size: 86, anim: "walk", phase: 0.0 },
      { sprite: S.angel_radiant, x: 0.66, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.3 }
    ], heroX: 0.16 },
    { chapters: [6, 8], bg: "ancient_town_courtyard", fx: "stars", tint: "rgba(30,58,138,0.22)", cast: [
      { sprite: S.covered_wagon, x: 0.76, lane: "back", size: 106, anim: "idle" },
      { sprite: S.donkey, x: 0.56, lane: "back", size: 80, anim: "bob", flip: true, phase: 1.4 },
      { sprite: S.white_dove, x: 0.84, y: -22, lane: "back", size: 54, anim: "bob", flip: true, phase: 2.3 },
      { sprite: S.pinocchio_puppet, x: 0.42, lane: "mid", size: 86, anim: "walk", phase: 0.0 }
    ], heroX: 0.18 },
    { chapters: [9, 10], bg: "underwater_deep", fx: "mist_drift", tint: "rgba(15,23,42,0.24)", cast: [
      { sprite: S.wooden_rowboat, x: 0.40, y: 6, lane: "back", size: 96, anim: "bob", phase: 0.6 },
      { sprite: S.giant_whale_fish, x: 0.76, lane: "back", size: 122, anim: "bob", flip: true, phase: 1.8 },
      { sprite: S.pinocchio_puppet, x: 0.46, lane: "mid", size: 86, anim: "bob", phase: 0.0 },
      { sprite: S.leonardo_da_vinci, x: 0.62, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.2 }
    ], heroX: 0.18 },
    { chapters: [11, 11], bg: "renaissance_studio", fx: "sunbeams", tint: "rgba(251,191,36,0.14)", cast: [
      { sprite: S.angel_radiant, x: 0.78, lane: "back", size: 88, anim: "nod", flip: true, phase: 1.5 },
      { sprite: S.pinocchio_puppet, x: 0.46, lane: "mid", size: 88, anim: "bob", phase: 0.0 },
      { sprite: S.leonardo_da_vinci, x: 0.64, lane: "mid", size: 90, anim: "nod", flip: true, phase: 1.0 }
    ], heroX: 0.20 }
  ],

  "aesop-fables": [
    { chapters: [0, 2], bg: "tuscan_hills", fx: "birds", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "nod", phase: 0.5 },
      { sprite: S.cheering_villager_b, x: 0.50, lane: "back", size: 78, anim: "bob", flip: true, phase: 1.7 },
      { sprite: S.wild_deer, x: 0.76, lane: "back", size: 80, anim: "nod", flip: true, phase: 2.4 },
      { sprite: S.shepherd, x: 0.44, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.ark_animals, x: 0.64, lane: "mid", size: 96, anim: "bob", phase: 1.2 }
    ], heroX: 0.18 },
    { chapters: [3, 4], bg: "sherwood_forest", fx: "fireflies", cast: [
      { sprite: S.wild_deer, x: 0.80, lane: "back", size: 78, anim: "nod", flip: true, phase: 1.6 },
      { sprite: S.lion, x: 0.54, lane: "mid", size: 98, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [5, 6], bg: "colonial_meadow_dawn", fx: "sunbeams", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.76, lane: "back", size: 68, anim: "idle" },
      { sprite: S.shepherd, x: 0.46, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.ark_animals, x: 0.64, lane: "mid", size: 94, anim: "bob", flip: true, phase: 1.3 }
    ], heroX: 0.20 },
    { chapters: [7, 8], bg: "judean_hills_valley", fx: "birds", cast: [
      { sprite: S.sheep_flock, x: 0.76, lane: "back", size: 92, anim: "bob", flip: true, phase: 1.4 },
      { sprite: S.white_dove, x: 0.60, y: -20, lane: "back", size: 54, anim: "bob", phase: 2.1 },
      { sprite: S.boy_shepherd, x: 0.46, lane: "mid", size: 86, anim: "walk", phase: 0.0 }
    ], heroX: 0.20 },
    { chapters: [9, 9], bg: "tuscan_hills", fx: "sunbeams", tint: "rgba(251,191,36,0.14)", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 0.4 },
      { sprite: S.cheering_villager_b, x: 0.50, lane: "back", size: 78, anim: "bob", flip: true, phase: 1.6 },
      { sprite: S.wild_deer, x: 0.72, lane: "back", size: 80, anim: "nod", flip: true, phase: 2.5 },
      { sprite: S.white_dove, x: 0.84, y: -20, lane: "back", size: 54, anim: "bob", flip: true, phase: 1.1 },
      { sprite: S.shepherd, x: 0.44, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.lion, x: 0.62, lane: "mid", size: 94, anim: "nod", flip: true, phase: 1.3 },
      { sprite: S.ark_animals, x: 0.80, lane: "mid", size: 92, anim: "bob", flip: true, phase: 2.2 }
    ], heroX: 0.16 }
  ]
};

export const BGS_LEGENDS_2B = {
  "johnny-appleseed": [
    "colonial_meadow_dawn", "autumn_settlement", "american_prairie_river", "sherwood_forest", "frontier_town",
    "moonlit_pine_marsh", "snowy_forest", "eden_waterfall_grove", "autumn_settlement", "colonial_meadow_dawn"
  ],
  "cinderella-slipper": [
    "autumn_settlement", "garden_eden", "ancient_town_courtyard", "olive_garden_night", "eden_waterfall_grove",
    "camelot_castle", "medieval_great_hall", "camelot_castle", "ancient_town_courtyard", "medieval_great_hall"
  ],
  "jack-beanstalk": [
    "autumn_settlement", "tuscan_hills", "garden_eden", "beanstalk_clouds", "camelot_castle",
    "medieval_great_hall", "beanstalk_clouds", "rocky_mountains_pass", "garden_eden", "eden_waterfall_grove"
  ],
  "pinocchio-heart": [
    "renaissance_studio", "vintage_workshop", "snowy_forest", "venice_canals", "tuscan_hills", "garden_eden",
    "ancient_town_courtyard", "moonlit_pine_marsh", "galilee_shore", "underwater_deep", "ocean_voyage", "renaissance_studio"
  ],
  "aesop-fables": [
    "tuscan_hills", "ancient_greek_stadium", "eden_waterfall_grove", "sherwood_forest", "sherwood_oak_camp",
    "colonial_meadow_dawn", "snowy_forest", "judean_hills_valley", "ancient_town_courtyard", "tuscan_hills"
  ]
};
