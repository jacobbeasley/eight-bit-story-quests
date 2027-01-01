import { BACKDROP_PATHS, STORY_SPRITE_PATHS } from "./story-assets.js";
import { SCENES_BIBLE } from "./scenes-bible.js";
import { SCENES_BIBLE_2A, BGS_BIBLE_2A } from "./scenes-bible-2a.js";
import { SCENES_BIBLE_2B, BGS_BIBLE_2B } from "./scenes-bible-2b.js";
import { SCENES_LEGENDS } from "./scenes-legends.js";
import { SCENES_LEGENDS_2A, BGS_LEGENDS_2A } from "./scenes-legends-2a.js";
import { SCENES_LEGENDS_2B, BGS_LEGENDS_2B } from "./scenes-legends-2b.js";
import { SCENES_US } from "./scenes-us.js";
import { SCENES_US_2, BGS_US_2 } from "./scenes-us-2.js";
import { SCENES_WORLD } from "./scenes-world.js";
import { SCENES_WORLD_2, BGS_WORLD_2 } from "./scenes-world-2.js";

export { BACKDROP_PATHS, STORY_SPRITE_PATHS };

export const STORY_SCENES = {
  ...SCENES_BIBLE,
  ...SCENES_BIBLE_2A,
  ...SCENES_BIBLE_2B,
  ...SCENES_LEGENDS,
  ...SCENES_LEGENDS_2A,
  ...SCENES_LEGENDS_2B,
  ...SCENES_US,
  ...SCENES_US_2,
  ...SCENES_WORLD,
  ...SCENES_WORLD_2
};


/**
 * Per-chapter curated backdrop sequences across all 66 stories (753 chapters).
 * Guarantees ZERO consecutive duplicate backdrops (bgs[i] !== bgs[i - 1]) on every page turn
 * by alternating naturally across wide vistas, close-ups, interiors, and exteriors.
 */
export const STORY_CHAPTER_BGS = {
  // Bible Adventures (12)
  "adam-and-eve": [
    "creation_cosmos", "ocean_voyage", "judean_hills_valley", "sunrise_tomb", "galilee_shore",
    "garden_eden", "eden_waterfall_grove", "colonial_meadow_dawn", "olive_garden_night", "garden_eden",
    "misty_lake", "eden_waterfall_grove", "judean_hills_valley", "autumn_settlement", "ancient_town_courtyard"
  ],
  "noahs-ark": [
    "judean_hills_valley", "eden_waterfall_grove", "judean_hills_valley", "galilee_shore", "ship_deck_view",
    "ocean_voyage", "ship_deck_view", "galilee_shore", "ship_deck_view", "judean_hills_valley"
  ],
  "josephs-coat": [
    "judean_hills_valley", "eden_waterfall_grove", "bethlehem_night", "judean_hills_valley", "egypt_desert",
    "nile_riverbank", "ancient_town_courtyard", "stone_dungeon", "upper_room_table", "persian_palace",
    "pyramid_construction", "egypt_desert", "ancient_town_courtyard", "persian_palace", "upper_room_table", "persian_palace"
  ],
  "david-goliath": [
    "judean_hills_valley", "royal_war_tent", "olive_garden_night", "ancient_town_courtyard", "judean_hills_valley",
    "persian_palace", "royal_war_tent", "eden_waterfall_grove", "judean_hills_valley", "ancient_town_courtyard"
  ],
  "daniel-lions": [
    "persian_palace", "ancient_town_courtyard", "persian_palace", "upper_room_table", "ancient_town_courtyard",
    "persian_palace", "stone_dungeon", "bethlehem_night", "sunrise_tomb"
  ],
  "jonah-fish": [
    "ancient_town_courtyard", "galilee_shore", "ship_deck_view", "ocean_voyage", "ship_deck_view",
    "underwater_deep", "ocean_voyage", "galilee_shore", "ancient_town_courtyard"
  ],
  "queen-esther": [
    "ancient_town_courtyard", "persian_palace", "ancient_town_courtyard", "royal_war_tent", "upper_room_table",
    "olive_garden_night", "persian_palace", "upper_room_table", "persian_palace", "ancient_town_courtyard"
  ],
  "birth-of-jesus": [
    "ancient_town_courtyard", "eden_waterfall_grove", "judean_hills_valley", "upper_room_table", "bethlehem_night",
    "olive_garden_night", "judean_hills_valley", "manger_stable", "bethlehem_night", "sunrise_tomb",
    "ancient_town_courtyard", "manger_stable", "egypt_desert", "nile_riverbank", "egypt_desert"
  ],
  "miracles-of-jesus": [
    "galilee_shore", "judean_hills_valley", "eden_waterfall_grove", "judean_hills_valley", "ship_deck_view",
    "ocean_voyage", "ship_deck_view", "ancient_town_courtyard", "judean_hills_valley", "galilee_shore"
  ],
  "resurrection-salvation": [
    "ancient_town_courtyard", "upper_room_table", "ancient_town_courtyard", "olive_garden_night", "stone_dungeon",
    "ancient_town_courtyard", "golgotha_hill", "olive_garden_night", "golgotha_hill", "sunrise_tomb",
    "eden_waterfall_grove", "sunrise_tomb", "judean_hills_valley", "upper_room_table", "galilee_shore", "judean_hills_valley"
  ],
  "adventures-of-paul": [
    "ancient_town_courtyard", "egypt_desert", "upper_room_table", "ancient_town_courtyard", "galilee_shore",
    "ship_deck_view", "galilee_shore", "ancient_town_courtyard", "stone_dungeon", "ancient_town_courtyard",
    "upper_room_table", "ancient_town_courtyard", "persian_palace", "ocean_voyage", "galilee_shore", "ancient_town_courtyard"
  ],
  "good-samaritan": [
    "ancient_town_courtyard", "judean_hills_valley", "egypt_desert", "olive_garden_night", "judean_hills_valley",
    "sunrise_tomb", "upper_room_table", "ancient_town_courtyard"
  ],

  // Classic Legends (6)
  "king-arthur": [
    "camelot_castle", "snowy_forest", "sherwood_oak_camp", "sherwood_forest", "eden_waterfall_grove",
    "medieval_tourney_field", "camelot_castle", "medieval_great_hall", "tuscan_hills", "medieval_tourney_field",
    "medieval_great_hall", "misty_lake", "sherwood_forest", "camelot_castle", "medieval_great_hall", "medieval_tourney_field"
  ],
  "green-knight": [
    "medieval_great_hall", "camelot_castle", "medieval_tourney_field", "snowy_forest", "sherwood_forest",
    "rocky_mountains_pass", "misty_lake", "snowy_forest", "camelot_castle", "medieval_great_hall",
    "iceland_volcano_glacier", "snowy_forest", "green_chapel_valley", "misty_lake", "camelot_castle"
  ],
  "robin-hood": [
    "sherwood_forest", "sherwood_oak_camp", "sherwood_forest", "eden_waterfall_grove", "sherwood_oak_camp",
    "sherwood_forest", "sherwood_oak_camp", "camelot_castle", "sherwood_oak_camp", "medieval_tourney_field",
    "camelot_castle", "medieval_tourney_field", "sherwood_forest", "sherwood_oak_camp", "medieval_great_hall"
  ],
  "st-george": [
    "camelot_castle", "judean_hills_valley", "foggy_dragon_marsh", "misty_lake", "sherwood_forest",
    "foggy_dragon_marsh", "medieval_tourney_field", "camelot_castle", "medieval_great_hall"
  ],
  "trojan-horse": [
    "ship_deck_view", "troy_beach_walls", "royal_war_tent", "ancient_town_courtyard", "ship_deck_view",
    "troy_beach_walls", "troy_city_square", "olive_garden_night", "troy_city_square", "ocean_voyage"
  ],
  "john-henry": [
    "appalachian_railroad", "frontier_town", "big_bend_tunnel", "vintage_workshop", "american_prairie_river",
    "tunnel_interior", "big_bend_tunnel", "autumn_settlement", "appalachian_railroad"
  ],

  // American History (6)
  "mayflower": [
    "colonial_harbor", "ship_deck_view", "ocean_voyage", "galilee_shore", "ship_deck_view",
    "colonial_harbor", "moonlit_pine_marsh", "snowy_forest", "colonial_meadow_dawn", "autumn_settlement"
  ],
  "paul-revere": [
    "vintage_workshop", "colonial_boston_night", "colonial_harbor", "ship_deck_view", "moonlit_pine_marsh",
    "colonial_meadow_dawn", "colonial_boston_night", "frontier_town", "autumn_settlement"
  ],
  "lewis-clark": [
    "vintage_workshop", "colonial_harbor", "american_prairie_river", "ship_deck_view", "american_prairie_river",
    "colonial_meadow_dawn", "snowy_forest", "frontier_town", "american_prairie_river", "eden_waterfall_grove",
    "american_prairie_river", "rocky_mountains_pass", "snowy_forest", "american_prairie_river", "galilee_shore", "ocean_voyage"
  ],
  "harriet-tubman": [
    "colonial_meadow_dawn", "moonlit_pine_marsh", "frontier_town", "sherwood_forest", "american_prairie_river",
    "moonlit_pine_marsh", "colonial_meadow_dawn", "autumn_settlement", "colonial_boston_night", "colonial_harbor",
    "moonlit_pine_marsh", "snowy_forest", "galilee_shore", "colonial_harbor", "autumn_settlement"
  ],
  "wright-brothers": [
    "vintage_workshop", "colonial_meadow_dawn", "vintage_workshop", "kitty_hawk_dunes", "galilee_shore",
    "vintage_workshop", "frontier_town", "kitty_hawk_dunes", "galilee_shore", "kitty_hawk_dunes"
  ],
  "apollo-11": [
    "mission_control", "vintage_workshop", "mission_control", "space_launchpad", "deep_space_orbit",
    "mission_control", "deep_space_orbit", "space_moon", "mission_control", "space_moon",
    "deep_space_orbit", "space_moon", "mission_control", "space_moon", "deep_space_orbit", "ocean_voyage"
  ],

  // World History (6)
  "egypt-pyramids": [
    "nile_riverbank", "ancient_town_courtyard", "persian_palace", "egypt_desert", "nile_riverbank",
    "pyramid_construction", "ancient_town_courtyard", "stone_dungeon", "egypt_desert", "pyramid_construction"
  ],
  "great-wall": [
    "great_wall", "xanadu_palace", "great_wall_construction", "great_wall_watchtower", "great_wall",
    "snowy_forest", "silk_road_gate", "great_wall_construction", "great_wall_watchtower", "great_wall"
  ],
  "viking-explorers": [
    "nordic_fjord", "ship_deck_view", "ocean_voyage", "misty_lake", "ship_deck_view",
    "iceland_volcano_glacier", "nordic_fjord", "snowy_forest", "autumn_settlement", "medieval_great_hall"
  ],
  "marco-polo": [
    "venice_canals", "ship_deck_view", "venice_canals", "silk_road_gate", "rocky_mountains_pass",
    "egypt_desert", "xanadu_palace", "great_wall", "xanadu_palace", "silk_road_gate",
    "great_wall_watchtower", "xanadu_palace", "ocean_voyage", "venice_canals", "paris_attic_study"
  ],
  "leonardo-da-vinci": [
    "tuscan_hills", "renaissance_studio", "venice_canals", "paris_attic_study", "tuscan_hills",
    "eden_waterfall_grove", "renaissance_studio", "vintage_workshop", "camelot_castle", "kitty_hawk_dunes",
    "medieval_great_hall", "renaissance_studio", "tuscan_hills", "venice_canals", "nobel_hall"
  ],
  "marie-curie": [
    "paris_attic_study", "snowy_forest", "paris_attic_study", "vintage_workshop", "paris_attic_study",
    "radium_shed_night", "vintage_workshop", "radium_shed_night", "nobel_hall", "colonial_meadow_dawn"
  ],

  // Wave 2 Stories (36 new books across all 4 shelves)
  ...BGS_BIBLE_2A,
  ...BGS_BIBLE_2B,
  ...BGS_LEGENDS_2A,
  ...BGS_LEGENDS_2B,
  ...BGS_US_2,
  ...BGS_WORLD_2
};

export function getChapterScene(storyId, pageIdx, totalPages = 3) {
  const list = STORY_SCENES[storyId];
  if (list && list.length > 0) {
    const safeIdx = Math.max(0, Number(pageIdx) || 0);
    let base = list.find((sc) => Array.isArray(sc.chapters) && safeIdx >= sc.chapters[0] && safeIdx <= sc.chapters[1]);
    if (!base) {
      const safeTotal = Math.max(1, Number(totalPages) || list.length);
      const actIdx = safeTotal <= list.length
        ? Math.min(safeIdx, list.length - 1)
        : Math.min(list.length - 1, Math.floor((safeIdx / safeTotal) * list.length));
      base = list[actIdx];
    }
    const perChapterBgs = STORY_CHAPTER_BGS[storyId];
    const bg = (perChapterBgs && perChapterBgs[safeIdx]) || base.bg;
    const safeTotal = Math.max(1, Number(totalPages) || list.length);
    const frac = safeTotal > 1 ? Math.max(0, Math.min(1, safeIdx / (safeTotal - 1))) : 0;
    const heroX = Math.max(0.14, Math.min(0.32, (base.heroX ?? 0.20) + (frac - 0.5) * 0.05));
    return { ...base, bg, heroX };
  }
  return { bg: "garden_eden", fx: "clouds", cast: [], props: [], heroX: 0.22 };
}
