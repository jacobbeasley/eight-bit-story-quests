import { STORY_SPRITE_PATHS as S } from "./story-assets.js";

export const SCENES_LEGENDS = {
  // ==================== CLASSIC LEGENDS (6) ====================
  "king-arthur": [
    { chapters: [0, 2], bg: "camelot_castle", fx: "snow", tint: "rgba(191,219,254,0.14)", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "nod", phase: 0.4 },
      { sprite: S.medieval_knight_b, x: 0.70, lane: "back", size: 88, anim: "bob", flip: true, phase: 1.7 },
      { sprite: S.royal_banner_tent, x: 0.84, lane: "back", size: 108, anim: "idle" },
      { sprite: S.sir_gawain, x: 0.46, lane: "mid", size: 86, anim: "bob", phase: 0.0 },
      { sprite: S.sword_stone, x: 0.60, lane: "mid", size: 96, anim: "idle" }
    ], heroX: 0.18 },
    { chapters: [3, 4], bg: "sherwood_forest", fx: "birds", cast: [
      { sprite: S.wild_deer, x: 0.82, lane: "back", size: 80, anim: "nod", flip: true, phase: 1.9 },
      { sprite: S.young_arthur, x: 0.44, lane: "mid", size: 84, anim: "walk", phase: 0.0 },
      { sprite: S.merlin_wizard, x: 0.66, lane: "mid", size: 92, anim: "nod", flip: true, phase: 1.2 }
    ], heroX: 0.20 },
    { chapters: [5, 7], bg: "medieval_tourney_field", fx: "sparks", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 0.4 },
      { sprite: S.cheering_villager_b, x: 0.50, lane: "back", size: 78, anim: "bob", flip: true, phase: 1.6 },
      { sprite: S.galloping_horse, x: 0.68, lane: "back", size: 90, anim: "gallop", flip: true, phase: 2.5 },
      { sprite: S.royal_banner_tent, x: 0.84, lane: "back", size: 112, anim: "idle" },
      { sprite: S.young_arthur, x: 0.42, lane: "mid", size: 84, anim: "bob", phase: 0.0 },
      { sprite: S.sir_gawain, x: 0.58, lane: "mid", size: 88, anim: "walk", phase: 1.1 },
      { sprite: S.medieval_knight_b, x: 0.76, lane: "mid", size: 90, anim: "bob", flip: true, phase: 2.2 }
    ], heroX: 0.16 },
    { chapters: [8, 11], bg: "medieval_tourney_field", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 80, anim: "bob", phase: 0.3 },
      { sprite: S.sir_gawain, x: 0.52, lane: "back", size: 84, anim: "nod", phase: 2.9 },
      { sprite: S.cheering_villager_b, x: 0.72, lane: "back", size: 80, anim: "bob", flip: true, phase: 1.8 },
      { sprite: S.royal_banner_tent, x: 0.84, lane: "back", size: 110, anim: "idle" },
      { sprite: S.young_arthur, x: 0.44, lane: "mid", size: 86, anim: "bob", phase: 0.0 },
      { sprite: S.sword_stone, x: 0.60, lane: "mid", size: 98, anim: "bob", phase: 0.9 },
      { sprite: S.medieval_knight_b, x: 0.78, lane: "mid", size: 88, anim: "nod", flip: true, phase: 2.1 }
    ], heroX: 0.16 },
    { chapters: [12, 13], bg: "misty_lake", fx: "mist_drift", cast: [
      { sprite: S.wooden_rowboat, x: 0.80, y: 6, lane: "back", size: 98, anim: "bob", phase: 0.7 },
      { sprite: S.royal_king, x: 0.44, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.merlin_wizard, x: 0.62, lane: "mid", size: 90, anim: "nod", flip: true, phase: 1.5 }
    ], heroX: 0.20 },
    { chapters: [14, 15], bg: "medieval_great_hall", fx: "torch", cast: [
      { sprite: S.merlin_wizard, x: 0.36, lane: "back", size: 86, anim: "nod", phase: 0.6 },
      { sprite: S.cheering_villager_a, x: 0.50, lane: "back", size: 78, anim: "bob", phase: 1.9 },
      { sprite: S.medieval_knight_b, x: 0.78, lane: "back", size: 88, anim: "bob", flip: true, phase: 2.8 },
      { sprite: S.royal_king, x: 0.42, lane: "mid", size: 92, anim: "nod", phase: 0.0 },
      { sprite: S.banquet_table, x: 0.62, lane: "mid", size: 100, anim: "idle" },
      { sprite: S.sir_gawain, x: 0.82, lane: "mid", size: 88, anim: "bob", flip: true, phase: 1.3 }
    ], heroX: 0.16 }
  ],
  "green-knight": [
    { chapters: [0, 4], bg: "medieval_great_hall", fx: "torch", cast: [
      { sprite: S.medieval_knight_b, x: 0.36, lane: "back", size: 84, anim: "nod", phase: 0.8 },
      { sprite: S.banquet_table, x: 0.56, lane: "back", size: 96, anim: "idle" },
      { sprite: S.cheering_villager_a, x: 0.68, lane: "back", size: 78, anim: "idle", flip: true, phase: 2.1 },
      { sprite: S.royal_king, x: 0.40, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.sir_gawain, x: 0.54, lane: "mid", size: 88, anim: "idle", phase: 1.4 },
      { sprite: S.green_knight, x: 0.80, lane: "mid", size: 108, anim: "nod", flip: true, phase: 2.6 }
    ], heroX: 0.16 },
    { chapters: [5, 7], bg: "snowy_forest", fx: "snow", tint: "rgba(30,58,138,0.16)", cast: [
      { sprite: S.wild_deer, x: 0.78, lane: "back", size: 76, anim: "idle", flip: true, phase: 1.6 },
      { sprite: S.sir_gawain, x: 0.52, lane: "mid", size: 90, anim: "walk", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [8, 11], bg: "medieval_great_hall", fx: "torch", tint: "rgba(234,88,12,0.12)", cast: [
      { sprite: S.campfire_brazier, x: 0.38, lane: "back", size: 68, anim: "bob", phase: 0.5 },
      { sprite: S.banquet_table, x: 0.62, lane: "back", size: 96, anim: "idle" },
      { sprite: S.princess_sabra, x: 0.82, lane: "back", size: 82, anim: "nod", flip: true, phase: 2.2 },
      { sprite: S.sir_gawain, x: 0.46, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.royal_king, x: 0.72, lane: "mid", size: 90, anim: "bob", flip: true, phase: 1.3 }
    ], heroX: 0.18 },
    { chapters: [12, 13], bg: "green_chapel_valley", fx: "snow", cam: "shake", cast: [
      { sprite: S.sir_gawain, x: 0.46, lane: "mid", size: 88, anim: "idle", phase: 0.0 },
      { sprite: S.green_knight, x: 0.74, lane: "mid", size: 106, anim: "bob", flip: true, phase: 1.5 }
    ], heroX: 0.20 },
    { chapters: [14, 14], bg: "green_chapel_valley", fx: "sunbeams", cast: [
      { sprite: S.sir_gawain, x: 0.48, lane: "mid", size: 90, anim: "bob", phase: 0.0 },
      { sprite: S.green_knight, x: 0.72, lane: "mid", size: 98, anim: "nod", flip: true, phase: 1.4 }
    ], heroX: 0.22 }
  ],
  "robin-hood": [
    { chapters: [0, 4], bg: "sherwood_forest", fx: "birds", cast: [
      { sprite: S.wild_deer, x: 0.36, lane: "back", size: 78, anim: "nod", phase: 0.6 },
      { sprite: S.merry_man_friar, x: 0.84, lane: "back", size: 84, anim: "bob", flip: true, phase: 2.1 },
      { sprite: S.robin_hood, x: 0.46, lane: "mid", size: 88, anim: "bob", phase: 0.0 },
      { sprite: S.little_john, x: 0.70, lane: "mid", size: 98, anim: "bob", flip: true, phase: 1.3 }
    ], heroX: 0.18 },
    { chapters: [5, 6], bg: "sherwood_oak_camp", fx: "fireflies", cast: [
      { sprite: S.wild_deer, x: 0.34, lane: "back", size: 78, anim: "nod", phase: 0.7 },
      { sprite: S.treasure_chest, x: 0.50, lane: "back", size: 66, anim: "idle" },
      { sprite: S.merry_man_friar, x: 0.70, lane: "back", size: 86, anim: "bob", flip: true, phase: 2.3 },
      { sprite: S.robin_hood, x: 0.42, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.campfire_brazier, x: 0.60, lane: "mid", size: 72, anim: "bob", phase: 1.2 },
      { sprite: S.little_john, x: 0.80, lane: "mid", size: 96, anim: "nod", flip: true, phase: 2.8 }
    ], heroX: 0.16 },
    { chapters: [7, 8], bg: "camelot_castle", fx: "stars", tint: "rgba(15,23,42,0.34)", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.56, lane: "back", size: 68, anim: "idle" },
      { sprite: S.covered_wagon, x: 0.76, lane: "back", size: 108, anim: "idle" },
      { sprite: S.robin_hood, x: 0.40, lane: "mid", size: 88, anim: "walk", phase: 0.0 },
      { sprite: S.treasure_chest, x: 0.54, lane: "mid", size: 66, anim: "bob", phase: 1.4 },
      { sprite: S.medieval_knight_b, x: 0.84, lane: "mid", size: 86, anim: "idle", flip: true, phase: 2.5 }
    ], heroX: 0.18 },
    { chapters: [9, 12], bg: "medieval_tourney_field", fx: "arrow_flight", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 0.5 },
      { sprite: S.royal_banner_tent, x: 0.52, lane: "back", size: 108, anim: "idle" },
      { sprite: S.cheering_villager_b, x: 0.68, lane: "back", size: 78, anim: "bob", flip: true, phase: 1.9 },
      { sprite: S.robin_hood, x: 0.42, lane: "mid", size: 88, anim: "idle", phase: 0.0 },
      { sprite: S.medieval_knight_b, x: 0.60, lane: "mid", size: 86, anim: "nod", flip: true, phase: 1.3 },
      { sprite: S.archery_target, x: 0.82, lane: "mid", size: 92, anim: "bob", phase: 2.6 }
    ], heroX: 0.16 },
    { chapters: [13, 14], bg: "sherwood_oak_camp", fx: "sunbeams", cast: [
      { sprite: S.merry_man_friar, x: 0.36, lane: "back", size: 84, anim: "bob", phase: 1.7 },
      { sprite: S.campfire_brazier, x: 0.54, lane: "back", size: 68, anim: "bob", phase: 0.8 },
      { sprite: S.robin_hood, x: 0.44, lane: "mid", size: 88, anim: "bob", phase: 0.0 },
      { sprite: S.little_john, x: 0.62, lane: "mid", size: 96, anim: "bob", phase: 1.2 },
      { sprite: S.royal_king, x: 0.80, lane: "mid", size: 92, anim: "nod", flip: true, phase: 2.4 }
    ], heroX: 0.16 }
  ],
  "st-george": [
    { chapters: [0, 1], bg: "camelot_castle", fx: "clouds", tint: "rgba(71,85,105,0.16)", cast: [
      { sprite: S.villager_traveler, x: 0.60, lane: "back", size: 80, anim: "idle", flip: true, phase: 0.7 },
      { sprite: S.sheep_flock, x: 0.82, lane: "back", size: 76, anim: "nod", flip: true, phase: 1.8 },
      { sprite: S.st_george, x: 0.44, lane: "mid", size: 104, anim: "walk", phase: 0.0 },
      { sprite: S.shepherd, x: 0.72, lane: "mid", size: 84, anim: "nod", flip: true, phase: 1.3 }
    ], heroX: 0.18 },
    { chapters: [2, 3], bg: "foggy_dragon_marsh", fx: "mist_drift", cast: [
      { sprite: S.st_george, x: 0.46, lane: "mid", size: 106, anim: "walk", phase: 0.0 },
      { sprite: S.princess_sabra, x: 0.74, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.4 }
    ], heroX: 0.20 },
    { chapters: [4, 6], bg: "foggy_dragon_marsh", fx: "dragon_fire", cam: "shake", cast: [
      { sprite: S.princess_sabra, x: 0.36, lane: "back", size: 82, anim: "idle", phase: 0.9 },
      { sprite: S.st_george, x: 0.48, lane: "mid", size: 108, anim: "gallop", phase: 0.0 },
      { sprite: S.dragon, x: 0.78, lane: "mid", size: 116, anim: "bob", phase: 1.6 }
    ], heroX: 0.18 },
    { chapters: [7, 8], bg: "camelot_castle", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 0.4 },
      { sprite: S.cheering_villager_b, x: 0.68, lane: "back", size: 78, anim: "bob", flip: true, phase: 1.9 },
      { sprite: S.royal_banner_tent, x: 0.84, lane: "back", size: 108, anim: "idle" },
      { sprite: S.st_george, x: 0.44, lane: "mid", size: 102, anim: "bob", phase: 0.0 },
      { sprite: S.princess_sabra, x: 0.60, lane: "mid", size: 88, anim: "bob", phase: 1.2 },
      { sprite: S.dragon, x: 0.78, lane: "mid", size: 86, anim: "nod", phase: 2.5 }
    ], heroX: 0.16 }
  ],
  "trojan-horse": [
    { chapters: [0, 1], bg: "troy_beach_walls", fx: "stars", tint: "rgba(30,27,75,0.28)", cast: [
      { sprite: S.royal_banner_tent, x: 0.36, lane: "back", size: 104, anim: "idle" },
      { sprite: S.wooden_barrel_crates, x: 0.66, lane: "back", size: 68, anim: "idle" },
      { sprite: S.ship, x: 0.84, y: 6, lane: "back", size: 112, anim: "bob", phase: 0.6 },
      { sprite: S.odysseus, x: 0.46, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.campfire_brazier, x: 0.60, lane: "mid", size: 68, anim: "bob", phase: 1.5 }
    ], heroX: 0.16 },
    { chapters: [2, 3], bg: "troy_beach_walls", fx: "sunbeams", cast: [
      { sprite: S.royal_banner_tent, x: 0.36, lane: "back", size: 100, anim: "idle" },
      { sprite: S.wooden_barrel_crates, x: 0.52, lane: "back", size: 70, anim: "idle" },
      { sprite: S.villager_traveler, x: 0.84, lane: "back", size: 82, anim: "bob", flip: true, phase: 2.1 },
      { sprite: S.odysseus, x: 0.42, lane: "mid", size: 88, anim: "bob", phase: 0.0 },
      { sprite: S.trojan_horse, x: 0.68, lane: "mid", size: 126, anim: "bob", phase: 1.1 }
    ], heroX: 0.18 },
    { chapters: [4, 5], bg: "troy_beach_walls", fx: "birds", tint: "rgba(251,191,36,0.12)", cast: [
      { sprite: S.ship, x: 0.86, y: -10, lane: "back", size: 78, anim: "bob", phase: 1.2 },
      { sprite: S.trojan_horse, x: 0.60, lane: "mid", size: 126, anim: "idle" }
    ], heroX: 0.22 },
    { chapters: [6, 7], bg: "troy_city_square", fx: "torch", tint: "rgba(249,115,22,0.14)", cast: [
      { sprite: S.campfire_brazier, x: 0.36, lane: "back", size: 68, anim: "bob", phase: 0.5 },
      { sprite: S.cheering_villager_a, x: 0.48, lane: "back", size: 78, anim: "bob", phase: 1.6 },
      { sprite: S.roman_guard, x: 0.82, lane: "back", size: 86, anim: "nod", flip: true, phase: 2.7 },
      { sprite: S.cheering_villager_b, x: 0.40, lane: "mid", size: 80, anim: "bob", phase: 0.9 },
      { sprite: S.trojan_horse, x: 0.62, lane: "mid", size: 126, anim: "walk", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.80, lane: "mid", size: 84, anim: "nod", flip: true, phase: 2.0 }
    ], heroX: 0.16 },
    { chapters: [8, 9], bg: "troy_city_square", fx: "stars", tint: "rgba(15,23,42,0.38)", cast: [
      { sprite: S.trojan_horse, x: 0.68, lane: "back", size: 122, anim: "idle" },
      { sprite: S.odysseus, x: 0.44, lane: "mid", size: 88, anim: "walk", phase: 0.0 },
      { sprite: S.roman_guard, x: 0.84, lane: "mid", size: 84, anim: "idle", flip: true, phase: 1.8 }
    ], heroX: 0.18 }
  ],
  "john-henry": [
    { chapters: [0, 2], bg: "appalachian_railroad", fx: "steam_puffs", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 78, anim: "bob", phase: 1.7 },
      { sprite: S.wooden_barrel_crates, x: 0.58, lane: "back", size: 68, anim: "idle" },
      { sprite: S.steam_locomotive, x: 0.78, lane: "back", size: 116, anim: "bob", phase: 0.6 },
      { sprite: S.john_henry, x: 0.46, lane: "mid", size: 94, anim: "bob", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.64, lane: "mid", size: 84, anim: "nod", flip: true, phase: 1.2 }
    ], heroX: 0.18 },
    { chapters: [3, 4], bg: "big_bend_tunnel", fx: "steam_puffs", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.58, lane: "back", size: 68, anim: "idle" },
      { sprite: S.villager_traveler, x: 0.84, lane: "back", size: 82, anim: "nod", flip: true, phase: 1.8 },
      { sprite: S.john_henry, x: 0.44, lane: "mid", size: 94, anim: "idle", phase: 0.0 },
      { sprite: S.steam_drill_machine, x: 0.72, lane: "mid", size: 108, anim: "bob", phase: 1.1 }
    ], heroX: 0.18 },
    { chapters: [5, 7], bg: "big_bend_tunnel", fx: "sparks", cam: "shake", tint: "rgba(245,158,11,0.12)", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 80, anim: "bob", phase: 0.4 },
      { sprite: S.wooden_barrel_crates, x: 0.58, lane: "back", size: 68, anim: "idle" },
      { sprite: S.cheering_villager_b, x: 0.84, lane: "back", size: 80, anim: "bob", flip: true, phase: 1.9 },
      { sprite: S.john_henry, x: 0.46, lane: "mid", size: 96, anim: "bob", phase: 0.0 },
      { sprite: S.steam_drill_machine, x: 0.72, lane: "mid", size: 108, anim: "bob", phase: 1.3 }
    ], heroX: 0.16 },
    { chapters: [8, 8], bg: "big_bend_tunnel", fx: "sunbeams", tint: "rgba(245,158,11,0.16)", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 80, anim: "bob", phase: 0.5 },
      { sprite: S.cheering_villager_b, x: 0.58, lane: "back", size: 80, anim: "bob", flip: true, phase: 1.8 },
      { sprite: S.steam_locomotive, x: 0.78, lane: "back", size: 118, anim: "idle" },
      { sprite: S.john_henry, x: 0.46, lane: "mid", size: 96, anim: "bob", phase: 0.0 },
      { sprite: S.wooden_barrel_crates, x: 0.66, lane: "mid", size: 66, anim: "idle" }
    ], heroX: 0.16 }
  ]
};
