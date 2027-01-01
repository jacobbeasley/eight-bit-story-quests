import { STORY_SPRITE_PATHS as S } from "./story-assets.js";

export const SCENES_US_2 = {
  // ==================== 1. WASHINGTON CROSSING THE DELAWARE (12 chapters, 5 acts) ====================
  "washington-delaware": [
    { chapters: [0, 1], bg: "snowy_forest", fx: "snow", tint: "rgba(15,23,42,0.28)", cast: [
      { sprite: S.campfire_brazier, x: 0.60, lane: "back", size: 68, anim: "bob", phase: 0.4 },
      { sprite: S.george_washington, x: 0.44, lane: "mid", size: 96, anim: "nod", phase: 0.0 },
      { sprite: S.colonial_patriot, x: 0.72, lane: "mid", size: 86, anim: "idle", flip: true, phase: 1.5 }
    ], heroX: 0.20 },
    { chapters: [2, 3], bg: "royal_war_tent", fx: "torch", cast: [
      { sprite: S.ancient_scroll, x: 0.58, y: -24, lane: "back", size: 58, anim: "float", phase: 0.6 },
      { sprite: S.george_washington, x: 0.42, lane: "mid", size: 96, anim: "nod", phase: 0.0 },
      { sprite: S.colonial_patriot, x: 0.70, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.4 }
    ], heroX: 0.20 },
    { chapters: [4, 6], bg: "delaware_ice_river", fx: "snow", cam: "sway", tint: "rgba(15,23,42,0.24)", cast: [
      { sprite: S.wooden_rowboat, x: 0.44, y: 12, lane: "back", size: 112, anim: "bob", phase: 0.3 },
      { sprite: S.wooden_rowboat, x: 0.78, y: 8, lane: "back", size: 108, anim: "bob", flip: true, phase: 1.8 },
      { sprite: S.colonial_patriot, x: 0.36, lane: "mid", size: 84, anim: "walk", phase: 0.8 },
      { sprite: S.george_washington, x: 0.54, lane: "mid", size: 102, anim: "nod", phase: 0.0 },
      { sprite: S.colonial_patriot, x: 0.68, lane: "mid", size: 86, anim: "bob", flip: true, phase: 2.1 },
      { sprite: S.wooden_barrel_crates, x: 0.84, lane: "mid", size: 68, anim: "idle", phase: 1.2 }
    ], heroX: 0.16 },
    { chapters: [7, 8], bg: "colonial_boston_night", fx: "snow", tint: "rgba(30,41,59,0.26)", cast: [
      { sprite: S.colonial_rider, x: 0.78, lane: "back", size: 102, anim: "gallop", flip: true, phase: 1.1 },
      { sprite: S.colonial_patriot, x: 0.38, lane: "back", size: 82, anim: "walk", phase: 0.5 },
      { sprite: S.george_washington, x: 0.52, lane: "mid", size: 96, anim: "walk", phase: 0.0 },
      { sprite: S.colonial_patriot, x: 0.66, lane: "mid", size: 86, anim: "walk", phase: 1.7 },
      { sprite: S.colonial_patriot, x: 0.84, lane: "mid", size: 84, anim: "walk", flip: true, phase: 2.5 }
    ], heroX: 0.18 },
    { chapters: [9, 11], bg: "colonial_meadow_dawn", fx: "sunbeams", cast: [
      { sprite: S.bald_eagle, x: 0.64, y: -92, lane: "back", size: 64, anim: "soar", phase: 0.5 },
      { sprite: S.colonial_rider, x: 0.82, lane: "back", size: 96, anim: "bob", flip: true, phase: 1.9 },
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 82, anim: "bob", phase: 0.8 },
      { sprite: S.george_washington, x: 0.50, lane: "mid", size: 98, anim: "bob", phase: 0.0 },
      { sprite: S.colonial_patriot, x: 0.66, lane: "mid", size: 88, anim: "bob", flip: true, phase: 1.4 },
      { sprite: S.cheering_villager_b, x: 0.80, lane: "mid", size: 84, anim: "bob", flip: true, phase: 2.6 }
    ], heroX: 0.16 }
  ],

  // ==================== 2. BENJAMIN FRANKLIN (12 chapters, 5 acts) ====================
  "ben-franklin": [
    { chapters: [0, 1], bg: "vintage_workshop", fx: "torch", cast: [
      { sprite: S.gutenberg_press, x: 0.72, lane: "back", size: 96, anim: "idle", phase: 0.6 },
      { sprite: S.colonial_patriot, x: 0.48, lane: "mid", size: 88, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [2, 4], bg: "colonial_harbor", fx: "clouds", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.82, lane: "back", size: 70, anim: "idle", phase: 0.5 },
      { sprite: S.cheering_villager_a, x: 0.68, lane: "back", size: 82, anim: "bob", flip: true, phase: 1.6 },
      { sprite: S.gutenberg_press, x: 0.40, lane: "back", size: 86, anim: "idle", phase: 0.9 },
      { sprite: S.colonial_patriot, x: 0.52, lane: "mid", size: 90, anim: "walk", phase: 0.0 },
      { sprite: S.ancient_scroll, x: 0.66, y: -32, lane: "mid", size: 54, anim: "float", phase: 1.2 },
      { sprite: S.cheering_villager_b, x: 0.80, lane: "mid", size: 84, anim: "bob", flip: true, phase: 2.4 }
    ], heroX: 0.16 },
    { chapters: [5, 6], bg: "paris_attic_study", fx: "torch", cast: [
      { sprite: S.ancient_scroll, x: 0.68, y: -26, lane: "back", size: 58, anim: "float", phase: 0.8 },
      { sprite: S.campfire_brazier, x: 0.80, lane: "back", size: 64, anim: "bob", phase: 1.5 },
      { sprite: S.colonial_patriot, x: 0.46, lane: "mid", size: 90, anim: "nod", phase: 0.0 }
    ], heroX: 0.20 },
    { chapters: [7, 8], bg: "colonial_meadow_dawn", fx: "rain", cam: "sway", tint: "rgba(15,23,42,0.34)", cast: [
      { sprite: S.ben_franklin_kite, x: 0.56, y: -24, lane: "mid", size: 118, anim: "bob", phase: 0.0 },
      { sprite: S.colonial_patriot, x: 0.76, lane: "mid", size: 84, anim: "nod", flip: true, phase: 1.4 }
    ], heroX: 0.20 },
    { chapters: [9, 11], bg: "nobel_hall", fx: "sunbeams", cast: [
      { sprite: S.ancient_scroll, x: 0.58, y: -36, lane: "back", size: 60, anim: "float", phase: 0.7 },
      { sprite: S.ben_franklin_kite, x: 0.82, y: -12, lane: "back", size: 92, anim: "bob", flip: true, phase: 1.9 },
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 82, anim: "bob", phase: 0.4 },
      { sprite: S.colonial_patriot, x: 0.48, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.george_washington, x: 0.66, lane: "mid", size: 94, anim: "nod", flip: true, phase: 1.3 },
      { sprite: S.cheering_villager_b, x: 0.80, lane: "mid", size: 84, anim: "bob", flip: true, phase: 2.5 }
    ], heroX: 0.16 }
  ],

  // ==================== 3. ABRAHAM LINCOLN (15 chapters, 5 acts) ====================
  "abraham-lincoln": [
    { chapters: [0, 2], bg: "autumn_settlement", fx: "falling_leaves", cast: [
      { sprite: S.campfire_brazier, x: 0.68, lane: "back", size: 66, anim: "bob", phase: 0.6 },
      { sprite: S.abraham_lincoln, x: 0.46, lane: "mid", size: 96, anim: "nod", phase: 0.0 },
      { sprite: S.ancient_scroll, x: 0.62, y: -30, lane: "mid", size: 52, anim: "float", phase: 1.4 }
    ], heroX: 0.22 },
    { chapters: [3, 5], bg: "frontier_town", fx: "clouds", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.82, lane: "back", size: 70, anim: "idle", phase: 0.5 },
      { sprite: S.abraham_lincoln, x: 0.46, lane: "mid", size: 98, anim: "walk", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.68, lane: "mid", size: 86, anim: "nod", flip: true, phase: 1.5 }
    ], heroX: 0.20 },
    { chapters: [6, 8], bg: "american_prairie_river", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 82, anim: "bob", phase: 0.7 },
      { sprite: S.cheering_villager_b, x: 0.70, lane: "back", size: 82, anim: "bob", flip: true, phase: 1.9 },
      { sprite: S.villager_traveler, x: 0.84, lane: "back", size: 82, anim: "nod", flip: true, phase: 2.7 },
      { sprite: S.abraham_lincoln, x: 0.52, lane: "mid", size: 102, anim: "nod", phase: 0.0 },
      { sprite: S.cheering_villager_a, x: 0.66, lane: "mid", size: 84, anim: "bob", flip: true, phase: 1.2 }
    ], heroX: 0.16 },
    { chapters: [9, 11], bg: "nobel_hall", fx: "star_glow", cast: [
      { sprite: S.ancient_scroll, x: 0.64, y: -32, lane: "back", size: 62, anim: "float", phase: 0.5 },
      { sprite: S.abraham_lincoln, x: 0.46, lane: "mid", size: 102, anim: "nod", phase: 0.0 },
      { sprite: S.white_dove, x: 0.78, y: -82, lane: "back", size: 58, anim: "soar", phase: 1.3 }
    ], heroX: 0.20 },
    { chapters: [12, 14], bg: "colonial_meadow_dawn", fx: "sunbeams", cast: [
      { sprite: S.bald_eagle, x: 0.62, y: -92, lane: "back", size: 64, anim: "soar", phase: 0.4 },
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 82, anim: "bob", phase: 0.9 },
      { sprite: S.cheering_villager_b, x: 0.72, lane: "back", size: 82, anim: "bob", flip: true, phase: 2.1 },
      { sprite: S.villager_traveler, x: 0.85, lane: "back", size: 82, anim: "bob", flip: true, phase: 2.9 },
      { sprite: S.abraham_lincoln, x: 0.50, lane: "mid", size: 104, anim: "bob", phase: 0.0 },
      { sprite: S.harriet_tubman, x: 0.66, lane: "mid", size: 90, anim: "bob", flip: true, phase: 1.5 }
    ], heroX: 0.16 }
  ],

  // ==================== 4. CLARA BARTON (10 chapters, 4 acts) ====================
  "clara-barton": [
    { chapters: [0, 1], bg: "autumn_settlement", fx: "sunbeams", cast: [
      { sprite: S.marie_curie, x: 0.48, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.cheering_villager_a, x: 0.68, lane: "mid", size: 84, anim: "bob", flip: true, phase: 1.4 }
    ], heroX: 0.22 },
    { chapters: [2, 3], bg: "frontier_town", fx: "clouds", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.40, lane: "back", size: 68, anim: "idle", phase: 0.4 },
      { sprite: S.covered_wagon, x: 0.76, lane: "back", size: 120, anim: "walk", phase: 0.9 },
      { sprite: S.marie_curie, x: 0.52, lane: "mid", size: 90, anim: "walk", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.66, lane: "mid", size: 84, anim: "nod", flip: true, phase: 1.7 }
    ], heroX: 0.18 },
    { chapters: [4, 6], bg: "royal_war_tent", fx: "torch", tint: "rgba(15,23,42,0.28)", cast: [
      { sprite: S.campfire_brazier, x: 0.36, lane: "back", size: 66, anim: "bob", phase: 0.5 },
      { sprite: S.wooden_barrel_crates, x: 0.82, lane: "back", size: 68, anim: "idle", phase: 1.1 },
      { sprite: S.colonial_patriot, x: 0.68, lane: "back", size: 82, anim: "idle", flip: true, phase: 2.0 },
      { sprite: S.marie_curie, x: 0.50, lane: "mid", size: 92, anim: "nod", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.64, lane: "mid", size: 84, anim: "nod", flip: true, phase: 1.3 }
    ], heroX: 0.18 },
    { chapters: [7, 9], bg: "colonial_meadow_dawn", fx: "sunbeams", cast: [
      { sprite: S.little_curie_van, x: 0.78, lane: "back", size: 112, anim: "bob", phase: 0.6 },
      { sprite: S.white_dove, x: 0.58, y: -88, lane: "back", size: 58, anim: "soar", phase: 1.2 },
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 82, anim: "bob", phase: 0.9 },
      { sprite: S.marie_curie, x: 0.50, lane: "mid", size: 92, anim: "bob", phase: 0.0 },
      { sprite: S.cheering_villager_b, x: 0.66, lane: "mid", size: 86, anim: "bob", flip: true, phase: 1.8 },
      { sprite: S.villager_traveler, x: 0.84, lane: "mid", size: 84, anim: "bob", flip: true, phase: 2.6 }
    ], heroX: 0.16 }
  ],

  // ==================== 5. GEORGE WASHINGTON CARVER (10 chapters, 4 acts) ====================
  "george-carver": [
    { chapters: [0, 1], bg: "eden_waterfall_grove", fx: "sunbeams", cast: [
      { sprite: S.wild_deer, x: 0.76, lane: "back", size: 86, anim: "idle", flip: true, phase: 1.1 },
      { sprite: S.villager_traveler, x: 0.48, lane: "mid", size: 88, anim: "nod", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [2, 4], bg: "vintage_workshop", fx: "glow", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.80, lane: "back", size: 68, anim: "idle", phase: 0.6 },
      { sprite: S.ancient_scroll, x: 0.62, y: -28, lane: "back", size: 56, anim: "float", phase: 1.2 },
      { sprite: S.villager_traveler, x: 0.46, lane: "mid", size: 90, anim: "nod", phase: 0.0 }
    ], heroX: 0.20 },
    { chapters: [5, 7], bg: "tuscan_hills", fx: "sunbeams", cast: [
      { sprite: S.covered_wagon, x: 0.78, lane: "back", size: 118, anim: "walk", phase: 0.4 },
      { sprite: S.cattle_ox, x: 0.36, lane: "back", size: 86, anim: "idle", phase: 1.5 },
      { sprite: S.cheering_villager_a, x: 0.64, lane: "back", size: 82, anim: "bob", flip: true, phase: 2.2 },
      { sprite: S.villager_traveler, x: 0.50, lane: "mid", size: 92, anim: "walk", phase: 0.0 },
      { sprite: S.cheering_villager_b, x: 0.68, lane: "mid", size: 86, anim: "bob", flip: true, phase: 1.3 }
    ], heroX: 0.16 },
    { chapters: [8, 9], bg: "nobel_hall", fx: "sunbeams", cast: [
      { sprite: S.white_dove, x: 0.60, y: -86, lane: "back", size: 56, anim: "soar", phase: 0.7 },
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 82, anim: "bob", phase: 0.4 },
      { sprite: S.cheering_villager_b, x: 0.74, lane: "back", size: 82, anim: "bob", flip: true, phase: 1.8 },
      { sprite: S.villager_traveler, x: 0.50, lane: "mid", size: 92, anim: "bob", phase: 0.0 },
      { sprite: S.wright_inventor, x: 0.68, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.4 },
      { sprite: S.cheering_villager_a, x: 0.84, lane: "mid", size: 82, anim: "bob", flip: true, phase: 2.5 }
    ], heroX: 0.16 }
  ],

  // ==================== 6. THOMAS EDISON (10 chapters, 4 acts) ====================
  "thomas-edison": [
    { chapters: [0, 2], bg: "appalachian_railroad", fx: "clouds", cast: [
      { sprite: S.steam_locomotive, x: 0.76, lane: "back", size: 132, anim: "walk", phase: 0.4 },
      { sprite: S.wright_inventor, x: 0.46, lane: "mid", size: 88, anim: "walk", phase: 0.0 }
    ], heroX: 0.20 },
    { chapters: [3, 4], bg: "vintage_workshop", fx: "torch", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.82, lane: "back", size: 68, anim: "idle", phase: 0.5 },
      { sprite: S.wright_inventor, x: 0.44, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.wright_inventor, x: 0.66, lane: "mid", size: 86, anim: "bob", flip: true, phase: 1.4 }
    ], heroX: 0.20 },
    { chapters: [5, 7], bg: "radium_shed_night", fx: "star_glow", cast: [
      { sprite: S.edison_lightbulb, x: 0.60, y: -22, lane: "mid", size: 108, anim: "float", phase: 0.0 },
      { sprite: S.wright_inventor, x: 0.42, lane: "mid", size: 90, anim: "nod", phase: 0.9 },
      { sprite: S.wright_inventor, x: 0.78, lane: "mid", size: 86, anim: "nod", flip: true, phase: 1.8 }
    ], heroX: 0.18 },
    { chapters: [8, 9], bg: "snowy_forest", fx: "star_glow", cast: [
      { sprite: S.edison_lightbulb, x: 0.56, y: -56, lane: "back", size: 98, anim: "float", phase: 0.3 },
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 82, anim: "bob", phase: 0.8 },
      { sprite: S.cheering_villager_b, x: 0.72, lane: "back", size: 82, anim: "bob", flip: true, phase: 2.0 },
      { sprite: S.wright_inventor, x: 0.48, lane: "mid", size: 92, anim: "bob", phase: 0.0 },
      { sprite: S.cheering_villager_a, x: 0.66, lane: "mid", size: 84, anim: "bob", flip: true, phase: 1.5 },
      { sprite: S.cheering_villager_b, x: 0.84, lane: "mid", size: 84, anim: "bob", flip: true, phase: 2.7 }
    ], heroX: 0.16 }
  ],

  // ==================== 7. AMELIA EARHART (10 chapters, 4 acts) ====================
  "amelia-earhart": [
    { chapters: [0, 2], bg: "kitty_hawk_dunes", fx: "wind_streaks", cast: [
      { sprite: S.amelia_plane, x: 0.68, y: -36, lane: "back", size: 118, anim: "glide_takeoff", phase: 0.3 },
      { sprite: S.cheering_villager_a, x: 0.44, lane: "mid", size: 86, anim: "bob", phase: 0.0 }
    ], heroX: 0.20 },
    { chapters: [3, 4], bg: "colonial_harbor", fx: "clouds", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.38, lane: "back", size: 68, anim: "idle", phase: 0.6 },
      { sprite: S.amelia_plane, x: 0.64, y: -14, lane: "mid", size: 124, anim: "bob", phase: 0.0 },
      { sprite: S.sea_gulls_fish, x: 0.82, y: -88, lane: "back", size: 58, anim: "soar", phase: 1.4 }
    ], heroX: 0.18 },
    { chapters: [5, 6], bg: "ocean_voyage", fx: "rain", cam: "sway", tint: "rgba(15,23,42,0.34)", cast: [
      { sprite: S.amelia_plane, x: 0.58, y: -42, lane: "mid", size: 128, anim: "soar", phase: 0.0 },
      { sprite: S.sea_gulls_fish, x: 0.82, y: -90, lane: "back", size: 56, anim: "soar", phase: 1.6 }
    ], heroX: 0.20 },
    { chapters: [7, 9], bg: "tuscan_hills", fx: "sunbeams", cast: [
      { sprite: S.amelia_plane, x: 0.64, y: -56, lane: "back", size: 124, anim: "soar", phase: 0.2 },
      { sprite: S.bald_eagle, x: 0.82, y: -92, lane: "back", size: 60, anim: "soar", phase: 1.4 },
      { sprite: S.cheering_villager_a, x: 0.36, lane: "mid", size: 84, anim: "bob", phase: 0.6 },
      { sprite: S.cheering_villager_b, x: 0.52, lane: "mid", size: 86, anim: "bob", phase: 1.5 },
      { sprite: S.villager_traveler, x: 0.72, lane: "mid", size: 86, anim: "bob", flip: true, phase: 2.3 },
      { sprite: S.cheering_villager_a, x: 0.84, lane: "mid", size: 82, anim: "bob", flip: true, phase: 2.9 }
    ], heroX: 0.16 }
  ],

  // ==================== 8. ROSA PARKS & DR. MLK JR. (12 chapters, 5 acts) ====================
  "rosa-mlk-dream": [
    { chapters: [0, 2], bg: "frontier_town", fx: "clouds", cast: [
      { sprite: S.harriet_tubman, x: 0.50, lane: "mid", size: 92, anim: "nod", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.72, lane: "mid", size: 86, anim: "idle", flip: true, phase: 1.5 }
    ], heroX: 0.22 },
    { chapters: [3, 5], bg: "colonial_meadow_dawn", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 82, anim: "walk", phase: 0.4 },
      { sprite: S.villager_traveler, x: 0.52, lane: "back", size: 84, anim: "walk", phase: 1.3 },
      { sprite: S.cheering_villager_b, x: 0.70, lane: "back", size: 82, anim: "walk", phase: 2.1 },
      { sprite: S.harriet_tubman, x: 0.44, lane: "mid", size: 92, anim: "walk", phase: 0.0 },
      { sprite: S.villager_traveler, x: 0.62, lane: "mid", size: 88, anim: "walk", phase: 0.9 },
      { sprite: S.cheering_villager_a, x: 0.80, lane: "mid", size: 84, anim: "walk", phase: 1.8 }
    ], heroX: 0.16 },
    { chapters: [6, 7], bg: "ancient_town_courtyard", fx: "sunbeams", cast: [
      { sprite: S.white_dove, x: 0.62, y: -88, lane: "back", size: 58, anim: "soar", phase: 0.5 },
      { sprite: S.cheering_villager_a, x: 0.38, lane: "back", size: 82, anim: "walk", phase: 0.8 },
      { sprite: S.cheering_villager_b, x: 0.74, lane: "back", size: 82, anim: "walk", flip: true, phase: 1.9 },
      { sprite: S.villager_traveler, x: 0.52, lane: "mid", size: 88, anim: "walk", phase: 0.0 },
      { sprite: S.harriet_tubman, x: 0.68, lane: "mid", size: 90, anim: "walk", flip: true, phase: 1.4 }
    ], heroX: 0.16 },
    { chapters: [8, 9], bg: "nobel_hall", fx: "sunbeams", cast: [
      { sprite: S.white_dove, x: 0.58, y: -90, lane: "back", size: 62, anim: "soar", phase: 0.3 },
      { sprite: S.abraham_lincoln, x: 0.82, lane: "back", size: 92, anim: "idle", flip: true, phase: 1.1 },
      { sprite: S.cheering_villager_a, x: 0.36, lane: "back", size: 82, anim: "bob", phase: 0.7 },
      { sprite: S.villager_traveler, x: 0.50, lane: "mid", size: 94, anim: "nod", phase: 0.0 },
      { sprite: S.harriet_tubman, x: 0.66, lane: "mid", size: 90, anim: "bob", flip: true, phase: 1.5 },
      { sprite: S.cheering_villager_b, x: 0.80, lane: "mid", size: 84, anim: "bob", flip: true, phase: 2.4 }
    ], heroX: 0.16 },
    { chapters: [10, 11], bg: "eden_waterfall_grove", fx: "sunbeams", cast: [
      { sprite: S.white_dove, x: 0.64, y: -86, lane: "back", size: 62, anim: "soar", phase: 0.6 },
      { sprite: S.harriet_tubman, x: 0.44, lane: "mid", size: 92, anim: "bob", phase: 0.0 },
      { sprite: S.cheering_villager_a, x: 0.62, lane: "mid", size: 86, anim: "bob", flip: true, phase: 1.3 },
      { sprite: S.cheering_villager_b, x: 0.78, lane: "mid", size: 84, anim: "bob", flip: true, phase: 2.2 }
    ], heroX: 0.18 }
  ]
};

/**
 * Per-chapter curated backdrop sequences for Wave 2 American History (8 stories, 91 chapters).
 * Guarantees ZERO consecutive duplicate backdrops (bgs[i] !== bgs[i - 1]) on every page turn.
 */
export const BGS_US_2 = {
  "washington-delaware": [
    "snowy_forest", "royal_war_tent", "snowy_forest", "colonial_boston_night",
    "delaware_ice_river", "snowy_forest", "delaware_ice_river", "colonial_boston_night",
    "colonial_meadow_dawn", "frontier_town", "delaware_ice_river", "colonial_meadow_dawn"
  ],
  "ben-franklin": [
    "colonial_harbor", "vintage_workshop", "colonial_boston_night", "vintage_workshop",
    "frontier_town", "paris_attic_study", "colonial_harbor", "colonial_meadow_dawn",
    "colonial_boston_night", "paris_attic_study", "nobel_hall", "colonial_meadow_dawn"
  ],
  "abraham-lincoln": [
    "autumn_settlement", "snowy_forest", "autumn_settlement", "frontier_town",
    "american_prairie_river", "frontier_town", "colonial_meadow_dawn", "frontier_town",
    "nobel_hall", "paris_attic_study", "nobel_hall", "colonial_meadow_dawn",
    "nobel_hall", "colonial_boston_night", "colonial_meadow_dawn"
  ],
  "clara-barton": [
    "autumn_settlement", "frontier_town", "paris_attic_study", "american_prairie_river",
    "royal_war_tent", "colonial_boston_night", "paris_attic_study", "snowy_forest",
    "nobel_hall", "colonial_meadow_dawn"
  ],
  "george-carver": [
    "eden_waterfall_grove", "autumn_settlement", "paris_attic_study", "tuscan_hills",
    "vintage_workshop", "colonial_meadow_dawn", "vintage_workshop", "american_prairie_river",
    "nobel_hall", "eden_waterfall_grove"
  ],
  "thomas-edison": [
    "autumn_settlement", "appalachian_railroad", "frontier_town", "vintage_workshop",
    "paris_attic_study", "radium_shed_night", "vintage_workshop", "radium_shed_night",
    "snowy_forest", "nobel_hall"
  ],
  "amelia-earhart": [
    "american_prairie_river", "kitty_hawk_dunes", "tuscan_hills", "colonial_harbor",
    "kitty_hawk_dunes", "ocean_voyage", "tuscan_hills", "nobel_hall",
    "ocean_voyage", "colonial_meadow_dawn"
  ],
  "rosa-mlk-dream": [
    "frontier_town", "colonial_boston_night", "frontier_town", "nobel_hall",
    "colonial_meadow_dawn", "frontier_town", "ancient_town_courtyard", "american_prairie_river",
    "nobel_hall", "colonial_meadow_dawn", "nobel_hall", "eden_waterfall_grove"
  ]
};
