import { STORY_SPRITE_PATHS as S } from "./story-assets.js";

export const SCENES_US = {
  // ==================== AMERICAN HISTORY (6) ====================
  "mayflower": [
    { chapters: [0, 0], bg: "colonial_harbor", fx: "clouds", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.56, lane: "back", size: 70, anim: "idle" },
      { sprite: S.ship, x: 0.80, y: 6, lane: "back", size: 132, anim: "bob", phase: 0.2 },
      { sprite: S.sea_gulls_fish, x: 0.66, y: -90, lane: "back", size: 62, anim: "soar", phase: 0.7 },
      { sprite: S.pilgrim_settler, x: 0.40, lane: "mid", size: 88, anim: "walk", phase: 0.0 },
      { sprite: S.pilgrim_settler, x: 0.52, lane: "mid", size: 84, anim: "bob", flip: true, phase: 1.5 },
      { sprite: S.cheering_villager_a, x: 0.66, lane: "mid", size: 82, anim: "bob", flip: true, phase: 2.6 }
    ], heroX: 0.18 },
    { chapters: [1, 1], bg: "ship_deck_view", fx: "clouds", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.44, lane: "back", size: 68, anim: "idle" },
      { sprite: S.wooden_barrel_crates, x: 0.82, lane: "back", size: 76, anim: "idle" },
      { sprite: S.pilgrim_settler, x: 0.38, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.pilgrim_settler, x: 0.56, lane: "mid", size: 86, anim: "bob", flip: true, phase: 1.4 },
      { sprite: S.ancient_scroll, x: 0.68, y: -36, lane: "mid", size: 54, anim: "float", phase: 0.6 }
    ], heroX: 0.18 },
    { chapters: [2, 3], bg: "ocean_voyage", fx: "rain", cam: "sway", tint: "rgba(15,23,42,0.32)", cast: [
      { sprite: S.ship, x: 0.60, y: 12, lane: "back", size: 142, anim: "bob", phase: 0.0 },
      { sprite: S.sea_gulls_fish, x: 0.80, y: -84, lane: "back", size: 56, anim: "soar", phase: 1.3 }
    ], heroX: 0.18 },
    { chapters: [4, 4], bg: "ship_deck_view", fx: "rain", cam: "sway", tint: "rgba(30,41,59,0.20)", cast: [
      { sprite: S.campfire_brazier, x: 0.64, lane: "back", size: 64, anim: "bob", phase: 0.8 },
      { sprite: S.wooden_barrel_crates, x: 0.82, lane: "back", size: 74, anim: "idle" },
      { sprite: S.pilgrim_settler, x: 0.40, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.pilgrim_settler, x: 0.54, lane: "mid", size: 86, anim: "bob", flip: true, phase: 1.6 }
    ], heroX: 0.18 },
    { chapters: [5, 6], bg: "ship_deck_view", fx: "sunbeams", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.82, lane: "back", size: 74, anim: "idle" },
      { sprite: S.sea_gulls_fish, x: 0.66, y: -88, lane: "back", size: 60, anim: "soar", phase: 0.9 },
      { sprite: S.pilgrim_settler, x: 0.40, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.ancient_scroll, x: 0.56, y: -32, lane: "mid", size: 60, anim: "float", phase: 1.1 },
      { sprite: S.pilgrim_settler, x: 0.70, lane: "mid", size: 86, anim: "nod", flip: true, phase: 2.3 }
    ], heroX: 0.18 },
    { chapters: [7, 7], bg: "snowy_forest", fx: "snow", tint: "rgba(30,58,138,0.16)", cast: [
      { sprite: S.campfire_brazier, x: 0.62, lane: "back", size: 70, anim: "bob", phase: 0.5 },
      { sprite: S.wooden_barrel_crates, x: 0.78, lane: "back", size: 68, anim: "idle" },
      { sprite: S.pilgrim_settler, x: 0.44, lane: "mid", size: 88, anim: "idle", phase: 0.0 },
      { sprite: S.pilgrim_settler, x: 0.56, lane: "mid", size: 84, anim: "nod", flip: true, phase: 1.7 }
    ], heroX: 0.20 },
    { chapters: [8, 8], bg: "autumn_settlement", fx: "sunbeams", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.82, lane: "back", size: 68, anim: "idle" },
      { sprite: S.sea_gulls_fish, x: 0.62, y: -88, lane: "back", size: 58, anim: "soar", phase: 0.6 },
      { sprite: S.pilgrim_settler, x: 0.42, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.native_guide, x: 0.60, lane: "mid", size: 90, anim: "nod", flip: true, phase: 1.3 },
      { sprite: S.native_guide, x: 0.74, lane: "mid", size: 86, anim: "bob", flip: true, phase: 2.5 }
    ], heroX: 0.18 },
    { chapters: [9, 9], bg: "autumn_settlement", fx: "falling_leaves", cast: [
      { sprite: S.campfire_brazier, x: 0.36, lane: "back", size: 68, anim: "bob", phase: 0.4 },
      { sprite: S.pilgrim_settler, x: 0.50, lane: "back", size: 82, anim: "bob", phase: 1.6 },
      { sprite: S.native_guide, x: 0.68, lane: "back", size: 84, anim: "bob", flip: true, phase: 2.8 },
      { sprite: S.cheering_villager_b, x: 0.84, lane: "back", size: 82, anim: "bob", flip: true, phase: 0.9 },
      { sprite: S.pilgrim_settler, x: 0.40, lane: "mid", size: 88, anim: "bob", phase: 0.0 },
      { sprite: S.banquet_table, x: 0.58, lane: "mid", size: 98, anim: "idle" },
      { sprite: S.native_guide, x: 0.76, lane: "mid", size: 90, anim: "bob", flip: true, phase: 1.9 }
    ], heroX: 0.16 }
  ],
  "paul-revere": [
    { chapters: [0, 1], bg: "vintage_workshop", fx: "torch", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.80, lane: "back", size: 68, anim: "idle" },
      { sprite: S.ancient_scroll, x: 0.62, y: -24, lane: "back", size: 58, anim: "float", phase: 0.8 },
      { sprite: S.colonial_patriot, x: 0.44, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.colonial_patriot, x: 0.66, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.5 }
    ], heroX: 0.20 },
    { chapters: [2, 2], bg: "colonial_boston_night", fx: "star_glow", cast: [
      { sprite: S.colonial_patriot, x: 0.68, lane: "back", size: 82, anim: "nod", flip: true, phase: 1.2 },
      { sprite: S.colonial_patriot, x: 0.48, lane: "mid", size: 88, anim: "nod", phase: 0.0 }
    ], heroX: 0.20 },
    { chapters: [3, 3], bg: "colonial_harbor", fx: "stars", tint: "rgba(15,23,42,0.44)", cast: [
      { sprite: S.ship, x: 0.80, y: -4, lane: "back", size: 118, anim: "idle" },
      { sprite: S.wooden_rowboat, x: 0.50, y: 10, lane: "mid", size: 108, anim: "walk", phase: 0.0 }
    ], heroX: 0.20 },
    { chapters: [4, 6], bg: "colonial_boston_night", fx: "stars", cast: [
      { sprite: S.colonial_rider, x: 0.56, lane: "mid", size: 110, anim: "gallop", phase: 0.0 }
    ], heroX: 0.20 },
    { chapters: [7, 7], bg: "colonial_boston_night", fx: "stars", tint: "rgba(15,23,42,0.22)", cast: [
      { sprite: S.galloping_horse, x: 0.72, lane: "back", size: 96, anim: "gallop", phase: 1.4 },
      { sprite: S.colonial_rider, x: 0.48, lane: "mid", size: 108, anim: "gallop", phase: 0.0 }
    ], heroX: 0.20 },
    { chapters: [8, 8], bg: "colonial_meadow_dawn", fx: "sunbeams", cast: [
      { sprite: S.galloping_horse, x: 0.36, lane: "back", size: 90, anim: "bob", phase: 0.6 },
      { sprite: S.colonial_patriot, x: 0.52, lane: "back", size: 84, anim: "bob", phase: 1.8 },
      { sprite: S.colonial_patriot, x: 0.70, lane: "back", size: 84, anim: "nod", flip: true, phase: 2.9 },
      { sprite: S.cheering_villager_b, x: 0.84, lane: "back", size: 84, anim: "bob", flip: true, phase: 1.1 },
      { sprite: S.colonial_rider, x: 0.44, lane: "mid", size: 104, anim: "bob", phase: 0.0 },
      { sprite: S.colonial_patriot, x: 0.66, lane: "mid", size: 90, anim: "bob", flip: true, phase: 1.5 }
    ], heroX: 0.16 }
  ],
  "lewis-clark": [
    { chapters: [0, 3], bg: "american_prairie_river", fx: "clouds", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.56, lane: "back", size: 66, anim: "idle" },
      { sprite: S.wooden_rowboat, x: 0.78, y: 8, lane: "back", size: 112, anim: "bob", phase: 0.6 },
      { sprite: S.bald_eagle, x: 0.66, y: -92, lane: "back", size: 64, anim: "soar", phase: 1.2 },
      { sprite: S.frontier_explorer, x: 0.40, lane: "mid", size: 90, anim: "walk", phase: 0.0 },
      { sprite: S.frontier_explorer, x: 0.52, lane: "mid", size: 88, anim: "nod", flip: true, phase: 1.5 },
      { sprite: S.cheering_villager_a, x: 0.68, lane: "mid", size: 82, anim: "bob", flip: true, phase: 2.4 }
    ], heroX: 0.18 },
    { chapters: [4, 5], bg: "american_prairie_river", fx: "wind_streaks", cast: [
      { sprite: S.wild_deer, x: 0.36, lane: "back", size: 78, anim: "walk", phase: 0.5 },
      { sprite: S.wild_bison, x: 0.52, lane: "back", size: 90, anim: "walk", flip: true, phase: 1.7 },
      { sprite: S.wild_bison, x: 0.68, lane: "back", size: 92, anim: "walk", flip: true, phase: 2.9 },
      { sprite: S.wild_bison, x: 0.84, lane: "back", size: 94, anim: "bob", flip: true, phase: 0.8 },
      { sprite: S.bald_eagle, x: 0.60, y: -94, lane: "back", size: 64, anim: "soar", phase: 0.3 },
      { sprite: S.frontier_explorer, x: 0.38, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.frontier_explorer, x: 0.52, lane: "mid", size: 86, anim: "nod", phase: 1.3 },
      { sprite: S.native_guide, x: 0.72, lane: "mid", size: 88, anim: "nod", flip: true, phase: 2.4 }
    ], heroX: 0.16 },
    { chapters: [6, 8], bg: "snowy_forest", fx: "snow", cast: [
      { sprite: S.campfire_brazier, x: 0.56, lane: "back", size: 68, anim: "bob", phase: 0.7 },
      { sprite: S.wooden_barrel_crates, x: 0.78, lane: "back", size: 68, anim: "idle" },
      { sprite: S.frontier_explorer, x: 0.40, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.frontier_explorer, x: 0.52, lane: "mid", size: 86, anim: "nod", phase: 1.4 },
      { sprite: S.sacagawea_guide, x: 0.68, lane: "mid", size: 90, anim: "walk", flip: true, phase: 2.2 }
    ], heroX: 0.18 },
    { chapters: [9, 10], bg: "american_prairie_river", fx: "wind_streaks", cam: "shake", cast: [
      { sprite: S.wooden_rowboat, x: 0.58, y: 10, lane: "back", size: 102, anim: "bob", phase: 0.9 },
      { sprite: S.brown_bear, x: 0.80, lane: "back", size: 102, anim: "bob", flip: true, phase: 0.4 },
      { sprite: S.frontier_explorer, x: 0.40, lane: "mid", size: 88, anim: "walk", phase: 0.0 },
      { sprite: S.sacagawea_guide, x: 0.58, lane: "mid", size: 90, anim: "bob", phase: 1.5 }
    ], heroX: 0.18 },
    { chapters: [11, 12], bg: "rocky_mountains_pass", fx: "wind_streaks", cast: [
      { sprite: S.galloping_horse, x: 0.72, lane: "back", size: 92, anim: "walk", flip: true, phase: 0.6 },
      { sprite: S.bald_eagle, x: 0.52, y: -92, lane: "back", size: 64, anim: "soar", phase: 1.8 },
      { sprite: S.sacagawea_guide, x: 0.42, lane: "mid", size: 90, anim: "walk", phase: 0.0 },
      { sprite: S.frontier_explorer, x: 0.58, lane: "mid", size: 88, anim: "walk", phase: 1.3 },
      { sprite: S.native_guide, x: 0.80, lane: "mid", size: 88, anim: "nod", flip: true, phase: 2.5 }
    ], heroX: 0.18 },
    { chapters: [13, 15], bg: "ocean_voyage", fx: "sunbeams", cast: [
      { sprite: S.wooden_rowboat, x: 0.82, y: 8, lane: "back", size: 108, anim: "bob", phase: 0.5 },
      { sprite: S.bald_eagle, x: 0.46, y: -94, lane: "back", size: 64, anim: "soar", phase: 0.0 },
      { sprite: S.sea_gulls_fish, x: 0.72, y: -86, lane: "back", size: 60, anim: "soar", phase: 1.6 },
      { sprite: S.frontier_explorer, x: 0.38, lane: "mid", size: 88, anim: "bob", phase: 0.0 },
      { sprite: S.frontier_explorer, x: 0.52, lane: "mid", size: 86, anim: "bob", phase: 1.3 },
      { sprite: S.sacagawea_guide, x: 0.66, lane: "mid", size: 90, anim: "bob", flip: true, phase: 2.5 }
    ], heroX: 0.16 }
  ],
  "harriet-tubman": [
    { chapters: [0, 3], bg: "moonlit_pine_marsh", fx: "star_glow", cast: [
      { sprite: S.harriet_tubman, x: 0.54, lane: "mid", size: 92, anim: "walk", phase: 0.0 }
    ], heroX: 0.22 },
    { chapters: [4, 5], bg: "moonlit_pine_marsh", fx: "fireflies", cast: [
      { sprite: S.covered_wagon, x: 0.74, lane: "back", size: 112, anim: "bob", phase: 1.1 },
      { sprite: S.harriet_tubman, x: 0.46, lane: "mid", size: 90, anim: "walk", phase: 0.0 }
    ], heroX: 0.20 },
    { chapters: [6, 7], bg: "colonial_meadow_dawn", fx: "sunbeams", cast: [
      { sprite: S.white_dove, x: 0.72, y: -90, lane: "back", size: 60, anim: "soar", phase: 0.4 },
      { sprite: S.harriet_tubman, x: 0.52, lane: "mid", size: 92, anim: "bob", phase: 0.0 }
    ], heroX: 0.20 },
    { chapters: [8, 12], bg: "moonlit_pine_marsh", fx: "fireflies", cast: [
      { sprite: S.wooden_rowboat, x: 0.74, y: 8, lane: "back", size: 106, anim: "bob", phase: 1.2 },
      { sprite: S.harriet_tubman, x: 0.48, lane: "mid", size: 92, anim: "walk", phase: 0.0 }
    ], heroX: 0.20 },
    { chapters: [13, 14], bg: "colonial_harbor", fx: "sunbeams", cast: [
      { sprite: S.cheering_villager_a, x: 0.54, lane: "back", size: 84, anim: "bob", phase: 1.5 },
      { sprite: S.wooden_rowboat, x: 0.80, y: 8, lane: "back", size: 110, anim: "bob", phase: 0.6 },
      { sprite: S.white_dove, x: 0.64, y: -92, lane: "back", size: 60, anim: "soar", phase: 0.2 },
      { sprite: S.harriet_tubman, x: 0.42, lane: "mid", size: 92, anim: "bob", phase: 0.0 },
      { sprite: S.cheering_villager_b, x: 0.68, lane: "mid", size: 86, anim: "bob", flip: true, phase: 2.3 }
    ], heroX: 0.18 }
  ],
  "wright-brothers": [
    { chapters: [0, 2], bg: "vintage_workshop", fx: "torch", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.80, lane: "back", size: 68, anim: "idle" },
      { sprite: S.ancient_scroll, x: 0.58, y: -32, lane: "back", size: 54, anim: "float", phase: 0.7 },
      { sprite: S.wright_inventor, x: 0.44, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.wright_inventor, x: 0.66, lane: "mid", size: 90, anim: "nod", flip: true, phase: 1.5 }
    ], heroX: 0.20 },
    { chapters: [3, 4], bg: "kitty_hawk_dunes", fx: "wind_streaks", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.54, lane: "back", size: 66, anim: "idle" },
      { sprite: S.sea_gulls_fish, x: 0.66, y: -90, lane: "back", size: 58, anim: "soar", phase: 0.9 },
      { sprite: S.wright_inventor, x: 0.40, lane: "mid", size: 88, anim: "walk", phase: 0.0 },
      { sprite: S.wright_flyer, x: 0.72, y: -8, lane: "mid", size: 120, anim: "bob", phase: 1.4 }
    ], heroX: 0.18 },
    { chapters: [5, 6], bg: "vintage_workshop", fx: "sparks", cast: [
      { sprite: S.wright_flyer, x: 0.66, lane: "back", size: 110, anim: "idle" },
      { sprite: S.wooden_barrel_crates, x: 0.84, lane: "back", size: 68, anim: "idle" },
      { sprite: S.wright_inventor, x: 0.40, lane: "mid", size: 88, anim: "nod", phase: 0.0 },
      { sprite: S.wright_inventor, x: 0.52, lane: "mid", size: 86, anim: "bob", flip: true, phase: 1.6 }
    ], heroX: 0.18 },
    { chapters: [7, 9], bg: "kitty_hawk_dunes", fx: "wind_streaks", cast: [
      { sprite: S.wooden_barrel_crates, x: 0.36, lane: "back", size: 66, anim: "idle" },
      { sprite: S.wright_flyer, x: 0.64, y: -48, lane: "back", size: 128, anim: "glide_takeoff", phase: 0.0 },
      { sprite: S.sea_gulls_fish, x: 0.82, y: -92, lane: "back", size: 58, anim: "soar", phase: 1.2 },
      { sprite: S.wright_inventor, x: 0.44, lane: "mid", size: 88, anim: "walk", phase: 0.4 },
      { sprite: S.wright_inventor, x: 0.58, lane: "mid", size: 86, anim: "bob", flip: true, phase: 1.8 },
      { sprite: S.cheering_villager_b, x: 0.78, lane: "mid", size: 84, anim: "bob", flip: true, phase: 2.7 }
    ], heroX: 0.16 }
  ],
  "apollo-11": [
    { chapters: [0, 2], bg: "mission_control", fx: "glow", cast: [
      { sprite: S.cheering_villager_b, x: 0.80, lane: "back", size: 82, anim: "bob", flip: true, phase: 1.8 },
      { sprite: S.astronaut, x: 0.44, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.astronaut, x: 0.64, lane: "mid", size: 90, anim: "nod", flip: true, phase: 1.3 }
    ], heroX: 0.20 },
    { chapters: [3, 4], bg: "space_launchpad", fx: "rocket_exhaust", cam: "shake", cast: [
      { sprite: S.saturn_v_rocket, x: 0.62, y: -12, lane: "back", size: 140, anim: "liftoff", phase: 0.0 },
      { sprite: S.cheering_villager_a, x: 0.40, lane: "mid", size: 82, anim: "bob", phase: 0.9 },
      { sprite: S.cheering_villager_b, x: 0.82, lane: "mid", size: 82, anim: "bob", flip: true, phase: 2.1 }
    ], heroX: 0.18 },
    { chapters: [5, 7], bg: "deep_space_orbit", fx: "stars", cast: [
      { sprite: S.apollo_capsule, x: 0.46, y: -42, lane: "back", size: 96, anim: "float", phase: 0.0 },
      { sprite: S.apollo_lander, x: 0.72, y: -22, lane: "mid", size: 108, anim: "float", phase: 1.4 }
    ], heroX: 0.20 },
    { chapters: [8, 10], bg: "mission_control", fx: "glow", cast: [
      { sprite: S.cheering_villager_a, x: 0.56, lane: "back", size: 82, anim: "bob", phase: 0.7 },
      { sprite: S.cheering_villager_b, x: 0.78, lane: "back", size: 82, anim: "bob", flip: true, phase: 1.9 },
      { sprite: S.astronaut, x: 0.42, lane: "mid", size: 90, anim: "nod", phase: 0.0 },
      { sprite: S.astronaut, x: 0.66, lane: "mid", size: 90, anim: "bob", flip: true, phase: 1.3 }
    ], heroX: 0.20 },
    { chapters: [11, 13], bg: "space_moon", fx: "stars", cast: [
      { sprite: S.apollo_lander, x: 0.78, lane: "back", size: 120, anim: "idle" },
      { sprite: S.lunar_flag, x: 0.56, lane: "back", size: 86, anim: "idle" },
      { sprite: S.astronaut, x: 0.42, lane: "mid", size: 90, anim: "moon_hop", phase: 0.0 },
      { sprite: S.astronaut, x: 0.64, lane: "mid", size: 88, anim: "moon_hop", flip: true, phase: 1.5 }
    ], heroX: 0.18 },
    { chapters: [14, 15], bg: "ocean_voyage", fx: "waves", cast: [
      { sprite: S.apollo_capsule, x: 0.60, y: -24, lane: "back", size: 112, anim: "parachute_descent", phase: 0.0 },
      { sprite: S.sea_gulls_fish, x: 0.82, y: -88, lane: "back", size: 58, anim: "soar", phase: 1.2 }
    ], heroX: 0.20 }
  ]
};
