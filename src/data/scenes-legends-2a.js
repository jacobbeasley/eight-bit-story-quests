import { STORY_SPRITE_PATHS as S } from "./story-assets.js";

export const SCENES_LEGENDS_2A = {
  // ==================== CLASSIC LEGENDS WAVE 2A (5) ====================
  "the-odyssey": [
    { chapters: [0, 2], bg: "troy_beach_walls", fx: "birds", cast: [
      { sprite: S.sea_gulls_fish, x: 0.36, y: -14, lane: "back", size: 74, anim: "bob", phase: 0.5 },
      { sprite: S.wooden_barrel_crates, x: 0.52, lane: "back", size: 68, anim: "idle" },
      { sprite: S.royal_banner_tent, x: 0.68, lane: "back", size: 102, anim: "idle" },
      { sprite: S.ship, x: 0.84, y: 6, lane: "back", size: 118, anim: "bob", phase: 1.4 },
      { sprite: S.odysseus, x: 0.44, lane: "mid", size: 90, anim: "walk", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.64, lane: "mid", size: 84, anim: "bob", flip: true, phase: 2.1 }
    ], heroX: 0.16 },
    { chapters: [3, 4], bg: "stone_dungeon", fx: "sparks", cam: "shake", tint: "rgba(30,41,59,0.22)", cast: [
      { sprite: S.sheep_flock, x: 0.38, lane: "back", size: 82, anim: "nod", phase: 0.7 },
      { sprite: S.odysseus, x: 0.48, lane: "mid", size: 88, anim: "bob", phase: 0.0 },
      { sprite: S.goliath_giant, x: 0.76, lane: "mid", size: 118, anim: "bob", flip: true, phase: 1.6 }
    ], heroX: 0.20 },
    { chapters: [5, 7], bg: "ship_deck_view", fx: "clouds", cast: [
      { sprite: S.sea_gulls_fish, x: 0.38, y: -12, lane: "back", size: 74, anim: "bob", phase: 0.4 },
      { sprite: S.ship, x: 0.80, y: 4, lane: "back", size: 116, anim: "bob", phase: 1.9 },
      { sprite: S.odysseus, x: 0.46, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.princess_sabra, x: 0.68, lane: "mid", size: 86, anim: "bob", flip: true, phase: 1.2 }
    ], heroX: 0.18 },
    { chapters: [8, 10], bg: "underwater_deep", fx: "mist_drift", cam: "shake", tint: "rgba(15,23,42,0.24)", cast: [
      { sprite: S.giant_whale_fish, x: 0.78, y: 6, lane: "back", size: 116, anim: "bob", phase: 1.5 },
      { sprite: S.wooden_rowboat, x: 0.56, y: 8, lane: "mid", size: 96, anim: "bob", phase: 0.6 },
      { sprite: S.odysseus, x: 0.44, lane: "mid", size: 88, anim: "idle", phase: 0.0 }
    ], heroX: 0.20 },
    { chapters: [11, 13], bg: "ancient_greek_stadium", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 0.3 },
      { sprite: S.banquet_table, x: 0.54, lane: "back", size: 96, anim: "idle" },
      { sprite: S.cheering_villager_b, x: 0.72, lane: "back", size: 78, anim: "bob", flip: true, phase: 1.8 },
      { sprite: S.ship, x: 0.86, y: 4, lane: "back", size: 98, anim: "bob", phase: 2.6 },
      { sprite: S.odysseus, x: 0.42, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.royal_king, x: 0.62, lane: "mid", size: 90, anim: "nod", flip: true, phase: 1.1 },
      { sprite: S.princess_sabra, x: 0.78, lane: "mid", size: 84, anim: "bob", flip: true, phase: 2.3 }
    ], heroX: 0.16 },
    { chapters: [14, 15], bg: "medieval_great_hall", fx: "arrow_flight", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 0.5 },
      { sprite: S.campfire_brazier, x: 0.52, lane: "back", size: 68, anim: "bob", phase: 1.4 },
      { sprite: S.cheering_villager_b, x: 0.68, lane: "back", size: 78, anim: "bob", flip: true, phase: 2.5 },
      { sprite: S.odysseus, x: 0.44, lane: "mid", size: 90, anim: "bob", phase: 0.0 },
      { sprite: S.princess_sabra, x: 0.62, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.2 },
      { sprite: S.archery_target, x: 0.82, lane: "mid", size: 92, anim: "bob", phase: 2.1 }
    ], heroX: 0.16 }
  ],

  "beowulf-hall": [
    { chapters: [0, 2], bg: "medieval_great_hall", fx: "torch", cast: [
      { sprite: S.campfire_brazier, x: 0.36, lane: "back", size: 68, anim: "bob", phase: 0.4 },
      { sprite: S.banquet_table, x: 0.56, lane: "back", size: 98, anim: "idle" },
      { sprite: S.cheering_villager_a, x: 0.72, lane: "back", size: 78, anim: "nod", flip: true, phase: 1.9 },
      { sprite: S.royal_king, x: 0.44, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.princess_sabra, x: 0.64, lane: "mid", size: 86, anim: "nod", flip: true, phase: 1.3 },
      { sprite: S.medieval_knight_b, x: 0.82, lane: "mid", size: 88, anim: "idle", flip: true, phase: 2.4 }
    ], heroX: 0.16 },
    { chapters: [3, 5], bg: "ocean_voyage", fx: "birds", cast: [
      { sprite: S.sea_gulls_fish, x: 0.38, y: -12, lane: "back", size: 74, anim: "bob", phase: 0.6 },
      { sprite: S.viking_longship, x: 0.76, y: 6, lane: "back", size: 122, anim: "bob", phase: 1.7 },
      { sprite: S.viking_explorer, x: 0.46, lane: "mid", size: 94, anim: "walk", phase: 0.0 },
      { sprite: S.medieval_knight_b, x: 0.64, lane: "mid", size: 88, anim: "bob", phase: 1.2 }
    ], heroX: 0.18 },
    { chapters: [6, 7], bg: "medieval_great_hall", fx: "sparks", cam: "shake", tint: "rgba(15,23,42,0.34)", cast: [
      { sprite: S.campfire_brazier, x: 0.36, lane: "back", size: 68, anim: "bob", phase: 0.8 },
      { sprite: S.viking_explorer, x: 0.48, lane: "mid", size: 96, anim: "bob", phase: 0.0 },
      { sprite: S.goliath_giant, x: 0.78, lane: "mid", size: 118, anim: "bob", flip: true, phase: 1.5 }
    ], heroX: 0.20 },
    { chapters: [8, 9], bg: "nordic_fjord", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 0.4 },
      { sprite: S.cheering_villager_b, x: 0.52, lane: "back", size: 78, anim: "bob", flip: true, phase: 1.6 },
      { sprite: S.royal_banner_tent, x: 0.70, lane: "back", size: 106, anim: "idle" },
      { sprite: S.viking_longship, x: 0.86, y: 4, lane: "back", size: 108, anim: "bob", phase: 2.5 },
      { sprite: S.viking_explorer, x: 0.44, lane: "mid", size: 94, anim: "bob", phase: 0.0 },
      { sprite: S.royal_king, x: 0.62, lane: "mid", size: 90, anim: "nod", flip: true, phase: 1.1 },
      { sprite: S.treasure_chest, x: 0.78, lane: "mid", size: 68, anim: "idle" }
    ], heroX: 0.16 },
    { chapters: [10, 11], bg: "iceland_volcano_glacier", fx: "dragon_fire", cam: "shake", cast: [
      { sprite: S.treasure_chest, x: 0.64, lane: "back", size: 68, anim: "idle" },
      { sprite: S.viking_explorer, x: 0.44, lane: "mid", size: 96, anim: "bob", phase: 0.0 },
      { sprite: S.medieval_knight_b, x: 0.58, lane: "mid", size: 86, anim: "walk", phase: 1.1 },
      { sprite: S.dragon, x: 0.80, lane: "mid", size: 118, anim: "bob", phase: 2.2 }
    ], heroX: 0.18 }
  ],

  "anansi-stories": [
    { chapters: [0, 2], bg: "beanstalk_clouds", fx: "sunbeams", cast: [
      { sprite: S.ancient_scroll, x: 0.40, lane: "back", size: 68, anim: "bob", phase: 0.7 },
      { sprite: S.treasure_chest, x: 0.78, lane: "back", size: 74, anim: "bob", phase: 1.8 },
      { sprite: S.anansi_spider, x: 0.48, lane: "mid", size: 88, anim: "bob", phase: 0.0 },
      { sprite: S.angel_radiant, x: 0.70, lane: "mid", size: 102, anim: "nod", flip: true, phase: 1.2 }
    ], heroX: 0.20 },
    { chapters: [3, 4], bg: "eden_waterfall_grove", fx: "birds", cast: [
      { sprite: S.anansi_spider, x: 0.44, lane: "mid", size: 88, anim: "walk", phase: 0.0 },
      { sprite: S.serpent_vine, x: 0.66, lane: "mid", size: 88, anim: "bob", flip: true, phase: 1.3 },
      { sprite: S.lion, x: 0.82, lane: "mid", size: 92, anim: "nod", flip: true, phase: 2.4 }
    ], heroX: 0.20 },
    { chapters: [5, 6], bg: "garden_eden", fx: "fireflies", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.64, lane: "back", size: 68, anim: "idle" },
      { sprite: S.anansi_spider, x: 0.48, lane: "mid", size: 90, anim: "bob", phase: 0.0 },
      { sprite: S.serpent_vine, x: 0.80, lane: "mid", size: 82, anim: "idle", flip: true, phase: 1.7 }
    ], heroX: 0.22 },
    { chapters: [7, 9], bg: "timbuktu_library", fx: "stars", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 0.4 },
      { sprite: S.campfire_brazier, x: 0.50, lane: "back", size: 68, anim: "bob", phase: 1.5 },
      { sprite: S.cheering_villager_b, x: 0.66, lane: "back", size: 78, anim: "bob", flip: true, phase: 2.3 },
      { sprite: S.ancient_scroll, x: 0.82, lane: "back", size: 70, anim: "bob", phase: 0.9 },
      { sprite: S.anansi_spider, x: 0.44, lane: "mid", size: 90, anim: "bob", phase: 0.0 },
      { sprite: S.treasure_chest, x: 0.60, lane: "mid", size: 74, anim: "bob", phase: 1.2 },
      { sprite: S.villager_traveler, x: 0.78, lane: "mid", size: 84, anim: "nod", flip: true, phase: 2.6 }
    ], heroX: 0.16 }
  ],

  "mulan-courage": [
    { chapters: [0, 2], bg: "silk_road_gate", fx: "birds", cast: [
      { sprite: S.ancient_scroll, x: 0.52, lane: "back", size: 68, anim: "bob", phase: 0.8 },
      { sprite: S.chinese_guard, x: 0.82, lane: "back", size: 88, anim: "nod", flip: true, phase: 1.9 },
      { sprite: S.mulan_warrior, x: 0.44, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.68, lane: "mid", size: 84, anim: "nod", flip: true, phase: 1.3 }
    ], heroX: 0.18 },
    { chapters: [3, 4], bg: "silk_road_gate", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.38, lane: "back", size: 78, anim: "nod", phase: 0.5 },
      { sprite: S.wooden_barrel_crates, x: 0.82, lane: "back", size: 68, anim: "idle" },
      { sprite: S.mulan_warrior, x: 0.46, lane: "mid", size: 90, anim: "walk", phase: 0.0 },
      { sprite: S.galloping_horse, x: 0.68, lane: "mid", size: 96, anim: "gallop", phase: 1.4 }
    ], heroX: 0.18 },
    { chapters: [5, 7], bg: "great_wall", fx: "snow", cam: "shake", tint: "rgba(191,219,254,0.14)", cast: [
      { sprite: S.royal_banner_tent, x: 0.36, lane: "back", size: 106, anim: "idle" },
      { sprite: S.campfire_brazier, x: 0.52, lane: "back", size: 68, anim: "bob", phase: 0.6 },
      { sprite: S.galloping_horse, x: 0.72, lane: "back", size: 92, anim: "gallop", flip: true, phase: 2.0 },
      { sprite: S.mulan_warrior, x: 0.44, lane: "mid", size: 92, anim: "bob", phase: 0.0 },
      { sprite: S.chinese_guard, x: 0.62, lane: "mid", size: 88, anim: "walk", phase: 1.2 },
      { sprite: S.chinese_guard, x: 0.82, lane: "mid", size: 88, anim: "bob", flip: true, phase: 2.5 }
    ], heroX: 0.16 },
    { chapters: [8, 9], bg: "xanadu_palace", fx: "sunbeams", cast: [
      { sprite: S.royal_banner_tent, x: 0.36, lane: "back", size: 104, anim: "idle" },
      { sprite: S.chinese_guard, x: 0.52, lane: "back", size: 86, anim: "nod", phase: 0.9 },
      { sprite: S.treasure_chest, x: 0.70, lane: "back", size: 70, anim: "idle" },
      { sprite: S.chinese_guard, x: 0.84, lane: "back", size: 86, anim: "nod", flip: true, phase: 2.2 },
      { sprite: S.mulan_warrior, x: 0.46, lane: "mid", size: 92, anim: "nod", phase: 0.0 },
      { sprite: S.chinese_emperor, x: 0.74, lane: "mid", size: 96, anim: "nod", flip: true, phase: 1.4 }
    ], heroX: 0.16 },
    { chapters: [10, 11], bg: "garden_eden", fx: "fireflies", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 0.4 },
      { sprite: S.galloping_horse, x: 0.54, lane: "back", size: 90, anim: "nod", phase: 1.7 },
      { sprite: S.cheering_villager_b, x: 0.70, lane: "back", size: 78, anim: "bob", flip: true, phase: 2.6 },
      { sprite: S.mulan_warrior, x: 0.44, lane: "mid", size: 92, anim: "bob", phase: 0.0 },
      { sprite: S.princess_sabra, x: 0.62, lane: "mid", size: 86, anim: "bob", flip: true, phase: 1.2 },
      { sprite: S.chinese_guard, x: 0.82, lane: "mid", size: 88, anim: "nod", flip: true, phase: 2.3 }
    ], heroX: 0.16 }
  ],

  "paul-bunyan": [
    { chapters: [0, 1], bg: "snowy_forest", fx: "snow", tint: "rgba(96,165,250,0.18)", cast: [
      { sprite: S.wild_deer, x: 0.38, lane: "back", size: 78, anim: "nod", phase: 0.7 },
      { sprite: S.brown_bear, x: 0.82, lane: "back", size: 84, anim: "idle", flip: true, phase: 1.9 },
      { sprite: S.paul_bunyan_ox, x: 0.56, lane: "mid", size: 112, anim: "bob", phase: 0.0 }
    ], heroX: 0.20 },
    { chapters: [2, 3], bg: "sherwood_oak_camp", fx: "sparks", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 0.4 },
      { sprite: S.campfire_brazier, x: 0.50, lane: "back", size: 68, anim: "bob", phase: 1.3 },
      { sprite: S.cheering_villager_b, x: 0.68, lane: "back", size: 78, anim: "bob", flip: true, phase: 2.2 },
      { sprite: S.wooden_barrel_crates, x: 0.84, lane: "back", size: 68, anim: "idle" },
      { sprite: S.paul_bunyan_ox, x: 0.46, lane: "mid", size: 112, anim: "bob", phase: 0.0 },
      { sprite: S.banquet_table, x: 0.66, lane: "mid", size: 96, anim: "idle" },
      { sprite: S.frontier_explorer, x: 0.82, lane: "mid", size: 86, anim: "nod", flip: true, phase: 1.6 }
    ], heroX: 0.16 },
    { chapters: [4, 6], bg: "american_prairie_river", fx: "sunbeams", cast: [
      { sprite: S.bald_eagle, x: 0.38, y: -14, lane: "back", size: 76, anim: "bob", phase: 0.5 },
      { sprite: S.covered_wagon, x: 0.80, lane: "back", size: 108, anim: "idle" },
      { sprite: S.paul_bunyan_ox, x: 0.50, lane: "mid", size: 114, anim: "walk", phase: 0.0 },
      { sprite: S.cattle_ox, x: 0.72, lane: "mid", size: 90, anim: "bob", flip: true, phase: 1.4 }
    ], heroX: 0.18 },
    { chapters: [7, 7], bg: "moonlit_pine_marsh", fx: "clouds", cam: "shake", tint: "rgba(15,23,42,0.28)", cast: [
      { sprite: S.covered_wagon, x: 0.76, lane: "back", size: 104, anim: "idle" },
      { sprite: S.paul_bunyan_ox, x: 0.48, lane: "mid", size: 116, anim: "bob", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.68, lane: "mid", size: 82, anim: "nod", flip: true, phase: 1.5 }
    ], heroX: 0.20 },
    { chapters: [8, 9], bg: "rocky_mountains_pass", fx: "birds", cast: [
      { sprite: S.bald_eagle, x: 0.36, y: -14, lane: "back", size: 76, anim: "bob", phase: 0.6 },
      { sprite: S.wild_deer, x: 0.52, lane: "back", size: 78, anim: "nod", phase: 1.8 },
      { sprite: S.brown_bear, x: 0.70, lane: "back", size: 84, anim: "nod", flip: true, phase: 2.5 },
      { sprite: S.cheering_villager_a, x: 0.84, lane: "back", size: 78, anim: "bob", flip: true, phase: 1.1 },
      { sprite: S.paul_bunyan_ox, x: 0.46, lane: "mid", size: 112, anim: "bob", phase: 0.0 },
      { sprite: S.frontier_explorer, x: 0.66, lane: "mid", size: 86, anim: "bob", flip: true, phase: 1.4 }
    ], heroX: 0.16 }
  ]
};

export const BGS_LEGENDS_2A = {
  "the-odyssey": [
    "troy_beach_walls", "ocean_voyage", "eden_waterfall_grove", "stone_dungeon",
    "judean_hills_valley", "ship_deck_view", "garden_eden", "ocean_voyage",
    "underwater_deep", "galilee_shore", "misty_lake", "ancient_greek_stadium",
    "galilee_shore", "ancient_town_courtyard", "medieval_great_hall", "troy_city_square"
  ],
  "beowulf-hall": [
    "medieval_great_hall", "foggy_dragon_marsh", "nordic_fjord", "ocean_voyage",
    "medieval_great_hall", "camelot_castle", "foggy_dragon_marsh", "medieval_great_hall",
    "nordic_fjord", "camelot_castle", "iceland_volcano_glacier", "nordic_fjord"
  ],
  "anansi-stories": [
    "timbuktu_library", "beanstalk_clouds", "creation_cosmos", "eden_waterfall_grove",
    "sherwood_forest", "garden_eden", "beanstalk_clouds", "creation_cosmos",
    "timbuktu_library", "olive_garden_night"
  ],
  "mulan-courage": [
    "silk_road_gate", "ancient_town_courtyard", "olive_garden_night", "silk_road_gate",
    "misty_lake", "great_wall_watchtower", "great_wall", "snowy_forest",
    "royal_war_tent", "xanadu_palace", "silk_road_gate", "garden_eden"
  ],
  "paul-bunyan": [
    "autumn_settlement", "snowy_forest", "sherwood_oak_camp", "frontier_town",
    "american_prairie_river", "misty_lake", "colonial_meadow_dawn", "moonlit_pine_marsh",
    "sherwood_forest", "rocky_mountains_pass"
  ]
};
