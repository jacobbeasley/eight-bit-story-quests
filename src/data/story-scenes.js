/**
 * Bespoke multi-act 8-bit theater scene compositions for all 30 stories (364 chapters -> ~150 acts).
 * Uses 48 panoramic 8-bit backdrops, 73 transparent pixel-art character/animal/vehicle/prop sprites,
 * chapter-range act mapping, lighting tints, sprite flip, camera motion, and 25+ atmosphere FX.
 */

export const BACKDROP_PATHS = {
  // Existing 12
  garden_eden: "./assets/backdrops/garden_eden.png",
  ocean_voyage: "./assets/backdrops/ocean_voyage.png",
  egypt_desert: "./assets/backdrops/egypt_desert.png",
  persian_palace: "./assets/backdrops/persian_palace.png",
  bethlehem_night: "./assets/backdrops/bethlehem_night.png",
  sunrise_tomb: "./assets/backdrops/sunrise_tomb.png",
  camelot_castle: "./assets/backdrops/camelot_castle.png",
  snowy_forest: "./assets/backdrops/snowy_forest.png",
  great_wall: "./assets/backdrops/great_wall.png",
  frontier_town: "./assets/backdrops/frontier_town.png",
  space_moon: "./assets/backdrops/space_moon.png",
  vintage_workshop: "./assets/backdrops/vintage_workshop.png",
  // New 36 Bespoke Backdrops
  creation_cosmos: "./assets/backdrops/creation_cosmos.png",
  judean_hills_valley: "./assets/backdrops/judean_hills_valley.png",
  ancient_town_courtyard: "./assets/backdrops/ancient_town_courtyard.png",
  stone_dungeon: "./assets/backdrops/stone_dungeon.png",
  galilee_shore: "./assets/backdrops/galilee_shore.png",
  upper_room_table: "./assets/backdrops/upper_room_table.png",
  manger_stable: "./assets/backdrops/manger_stable.png",
  golgotha_hill: "./assets/backdrops/golgotha_hill.png",
  olive_garden_night: "./assets/backdrops/olive_garden_night.png",
  underwater_deep: "./assets/backdrops/underwater_deep.png",
  medieval_great_hall: "./assets/backdrops/medieval_great_hall.png",
  sherwood_forest: "./assets/backdrops/sherwood_forest.png",
  medieval_tourney_field: "./assets/backdrops/medieval_tourney_field.png",
  foggy_dragon_marsh: "./assets/backdrops/foggy_dragon_marsh.png",
  troy_beach_walls: "./assets/backdrops/troy_beach_walls.png",
  big_bend_tunnel: "./assets/backdrops/big_bend_tunnel.png",
  colonial_harbor: "./assets/backdrops/colonial_harbor.png",
  colonial_boston_night: "./assets/backdrops/colonial_boston_night.png",
  american_prairie_river: "./assets/backdrops/american_prairie_river.png",
  rocky_mountains_pass: "./assets/backdrops/rocky_mountains_pass.png",
  moonlit_pine_marsh: "./assets/backdrops/moonlit_pine_marsh.png",
  kitty_hawk_dunes: "./assets/backdrops/kitty_hawk_dunes.png",
  space_launchpad: "./assets/backdrops/space_launchpad.png",
  nordic_fjord: "./assets/backdrops/nordic_fjord.png",
  venice_canals: "./assets/backdrops/venice_canals.png",
  renaissance_studio: "./assets/backdrops/renaissance_studio.png",
  radium_shed_night: "./assets/backdrops/radium_shed_night.png",
  nobel_hall: "./assets/backdrops/nobel_hall.png",
  misty_lake: "./assets/backdrops/misty_lake.png",
  green_chapel_valley: "./assets/backdrops/green_chapel_valley.png",
  troy_city_square: "./assets/backdrops/troy_city_square.png",
  autumn_settlement: "./assets/backdrops/autumn_settlement.png",
  colonial_meadow_dawn: "./assets/backdrops/colonial_meadow_dawn.png",
  deep_space_orbit: "./assets/backdrops/deep_space_orbit.png",
  nile_riverbank: "./assets/backdrops/nile_riverbank.png",
  xanadu_palace: "./assets/backdrops/xanadu_palace.png",
  // Counter-Shot & Interior 2.5D Stage Backdrops (14)
  great_wall_construction: "./assets/backdrops/great_wall_construction.png",
  great_wall_watchtower: "./assets/backdrops/great_wall_watchtower.png",
  silk_road_gate: "./assets/backdrops/silk_road_gate.png",
  appalachian_railroad: "./assets/backdrops/appalachian_railroad.png",
  tunnel_interior: "./assets/backdrops/tunnel_interior.png",
  eden_waterfall_grove: "./assets/backdrops/eden_waterfall_grove.png",
  royal_war_tent: "./assets/backdrops/royal_war_tent.png",
  ship_deck_view: "./assets/backdrops/ship_deck_view.png",
  sherwood_oak_camp: "./assets/backdrops/sherwood_oak_camp.png",
  mission_control: "./assets/backdrops/mission_control.png",
  pyramid_construction: "./assets/backdrops/pyramid_construction.png",
  iceland_volcano_glacier: "./assets/backdrops/iceland_volcano_glacier.png",
  paris_attic_study: "./assets/backdrops/paris_attic_study.png",
  tuscan_hills: "./assets/backdrops/tuscan_hills.png"
};

export const STORY_SPRITE_PATHS = {
  // Existing 9
  green_knight: "./assets/story-sprites/green_knight.png",
  royal_king: "./assets/story-sprites/royal_king.png",
  shepherd: "./assets/story-sprites/shepherd_traveler.png",
  lion: "./assets/story-sprites/gentle_lion.png",
  ship: "./assets/story-sprites/wooden_ship.png",
  trojan_horse: "./assets/story-sprites/trojan_horse.png",
  apollo_lander: "./assets/story-sprites/apollo_lander.png",
  sword_stone: "./assets/story-sprites/sword_stone.png",
  dragon: "./assets/story-sprites/dragon.png",
  // New 64 Bespoke Pixel-Art Sprites
  jesus_robe: "./assets/story-sprites/jesus_robe.png",
  angel_radiant: "./assets/story-sprites/angel_radiant.png",
  queen_esther: "./assets/story-sprites/queen_esther.png",
  biblical_woman: "./assets/story-sprites/biblical_woman.png",
  boy_shepherd: "./assets/story-sprites/boy_shepherd.png",
  goliath_giant: "./assets/story-sprites/goliath_giant.png",
  joseph_colorful_coat: "./assets/story-sprites/joseph_colorful_coat.png",
  pharaoh_ruler: "./assets/story-sprites/pharaoh_ruler.png",
  wise_man_magi: "./assets/story-sprites/wise_man_magi.png",
  roman_guard: "./assets/story-sprites/roman_guard.png",
  villager_traveler: "./assets/story-sprites/villager_traveler.png",
  egyptian_scribe: "./assets/story-sprites/egyptian_scribe.png",
  young_arthur: "./assets/story-sprites/young_arthur.png",
  merlin_wizard: "./assets/story-sprites/merlin_wizard.png",
  sir_gawain: "./assets/story-sprites/sir_gawain.png",
  robin_hood: "./assets/story-sprites/robin_hood.png",
  little_john: "./assets/story-sprites/little_john.png",
  st_george: "./assets/story-sprites/st_george.png",
  princess_sabra: "./assets/story-sprites/princess_sabra.png",
  odysseus: "./assets/story-sprites/odysseus.png",
  john_henry: "./assets/story-sprites/john_henry.png",
  pilgrim_settler: "./assets/story-sprites/pilgrim_settler.png",
  native_guide: "./assets/story-sprites/native_guide.png",
  colonial_patriot: "./assets/story-sprites/colonial_patriot.png",
  colonial_rider: "./assets/story-sprites/colonial_rider.png",
  frontier_explorer: "./assets/story-sprites/frontier_explorer.png",
  sacagawea_guide: "./assets/story-sprites/sacagawea_guide.png",
  harriet_tubman: "./assets/story-sprites/harriet_tubman.png",
  wright_inventor: "./assets/story-sprites/wright_inventor.png",
  astronaut: "./assets/story-sprites/astronaut.png",
  chinese_emperor: "./assets/story-sprites/chinese_emperor.png",
  chinese_guard: "./assets/story-sprites/chinese_guard.png",
  viking_explorer: "./assets/story-sprites/viking_explorer.png",
  marco_polo: "./assets/story-sprites/marco_polo.png",
  leonardo_da_vinci: "./assets/story-sprites/leonardo_da_vinci.png",
  marie_curie: "./assets/story-sprites/marie_curie.png",
  donkey: "./assets/story-sprites/donkey.png",
  white_dove: "./assets/story-sprites/white_dove.png",
  giant_whale_fish: "./assets/story-sprites/giant_whale_fish.png",
  serpent_vine: "./assets/story-sprites/serpent_vine.png",
  sheep_flock: "./assets/story-sprites/sheep_flock.png",
  ark_animals: "./assets/story-sprites/ark_animals.png",
  camel_caravan: "./assets/story-sprites/camel_caravan.png",
  wild_bison: "./assets/story-sprites/wild_bison.png",
  noahs_ark_boat: "./assets/story-sprites/noahs_ark_boat.png",
  wooden_rowboat: "./assets/story-sprites/wooden_rowboat.png",
  covered_wagon: "./assets/story-sprites/covered_wagon.png",
  viking_longship: "./assets/story-sprites/viking_longship.png",
  steam_locomotive: "./assets/story-sprites/steam_locomotive.png",
  steam_drill_machine: "./assets/story-sprites/steam_drill_machine.png",
  wright_flyer: "./assets/story-sprites/wright_flyer.png",
  saturn_v_rocket: "./assets/story-sprites/saturn_v_rocket.png",
  apollo_capsule: "./assets/story-sprites/apollo_capsule.png",
  great_sphinx: "./assets/story-sprites/great_sphinx.png",
  ornithopter_glider: "./assets/story-sprites/ornithopter_glider.png",
  little_curie_van: "./assets/story-sprites/little_curie_van.png",
  manger_baby: "./assets/story-sprites/manger_baby.png",
  wooden_cross: "./assets/story-sprites/wooden_cross.png",
  rolling_tomb_stone: "./assets/story-sprites/rolling_tomb_stone.png",
  loaves_and_fish_basket: "./assets/story-sprites/loaves_and_fish_basket.png",
  ancient_scroll: "./assets/story-sprites/ancient_scroll.png",
  banquet_table: "./assets/story-sprites/banquet_table.png",
  campfire_brazier: "./assets/story-sprites/campfire_brazier.png",
  archery_target: "./assets/story-sprites/archery_target.png"
};

const S = STORY_SPRITE_PATHS;

export const STORY_SCENES = {
  // ==================== BIBLE ADVENTURES (12) ====================
  "adam-and-eve": [
    { chapters: [0, 3], bg: "creation_cosmos", fx: "divine_rays", cam: "zoomIn", cast: [], heroX: 0.20 },
    { chapters: [4, 6], bg: "garden_eden", fx: "birds", cast: [{ sprite: S.lion, x: 0.72, size: 88, anim: "nod" }, { sprite: S.ark_animals, x: 0.50, size: 96, anim: "bob" }, { sprite: S.white_dove, x: 0.62, y: -90, size: 58, anim: "soar" }], heroX: 0.22 },
    { chapters: [7, 9], bg: "garden_eden", fx: "sunbeams", cast: [{ sprite: S.villager_traveler, x: 0.48, size: 86, anim: "nod" }, { sprite: S.biblical_woman, x: 0.60, size: 86, anim: "nod" }, { sprite: S.sheep_flock, x: 0.78, size: 78, anim: "bob" }], heroX: 0.24 },
    { chapters: [10, 12], bg: "garden_eden", fx: "clouds", tint: "rgba(30,41,59,0.34)", cast: [{ sprite: S.biblical_woman, x: 0.52, size: 86, anim: "idle" }, { sprite: S.serpent_vine, x: 0.72, size: 86, anim: "bob" }], heroX: 0.24 },
    { chapters: [13, 14], bg: "judean_hills_valley", fx: "embers", tint: "rgba(217,119,6,0.16)", cast: [{ sprite: S.angel_radiant, x: 0.42, y: -12, size: 96, anim: "float" }, { sprite: S.villager_traveler, x: 0.64, size: 82, anim: "walk" }, { sprite: S.biblical_woman, x: 0.76, size: 82, anim: "walk" }], heroX: 0.20 }
  ],
  "noahs-ark": [
    { chapters: [0, 2], bg: "judean_hills_valley", fx: "clouds", cast: [{ sprite: S.shepherd, x: 0.38, size: 86, anim: "bob" }, { sprite: S.noahs_ark_boat, x: 0.72, size: 136, anim: "idle" }], heroX: 0.18 },
    { chapters: [3, 4], bg: "judean_hills_valley", fx: "rain", tint: "rgba(51,65,85,0.24)", cast: [{ sprite: S.ark_animals, x: 0.40, size: 96, anim: "walk" }, { sprite: S.lion, x: 0.54, size: 78, anim: "walk" }, { sprite: S.noahs_ark_boat, x: 0.78, size: 132, anim: "idle" }], heroX: 0.16 },
    { chapters: [5, 6], bg: "ocean_voyage", fx: "lightning", cam: "sway", tint: "rgba(15,23,42,0.32)", cast: [{ sprite: S.noahs_ark_boat, x: 0.58, y: 12, size: 146, anim: "bob" }], heroX: 0.18 },
    { chapters: [7, 8], bg: "galilee_shore", fx: "sunbeams", cast: [{ sprite: S.noahs_ark_boat, x: 0.70, size: 126, anim: "idle" }, { sprite: S.white_dove, x: 0.46, y: -88, size: 62, anim: "soar" }], heroX: 0.20 },
    { chapters: [9, 9], bg: "judean_hills_valley", fx: "rainbow", cast: [{ sprite: S.shepherd, x: 0.42, size: 86, anim: "bob" }, { sprite: S.ark_animals, x: 0.62, size: 96, anim: "bob" }, { sprite: S.lion, x: 0.80, size: 84, anim: "nod" }], heroX: 0.18 }
  ],
  "josephs-coat": [
    { chapters: [0, 2], bg: "judean_hills_valley", fx: "sunbeams", cast: [{ sprite: S.joseph_colorful_coat, x: 0.52, size: 90, anim: "bob" }, { sprite: S.sheep_flock, x: 0.74, size: 80, anim: "nod" }], heroX: 0.22 },
    { chapters: [3, 5], bg: "egypt_desert", fx: "desert_shimmer", cast: [{ sprite: S.joseph_colorful_coat, x: 0.44, size: 86, anim: "walk" }, { sprite: S.camel_caravan, x: 0.70, size: 108, anim: "walk" }], heroX: 0.20 },
    { chapters: [6, 8], bg: "stone_dungeon", fx: "torch", tint: "rgba(15,23,42,0.28)", cast: [{ sprite: S.villager_traveler, x: 0.50, size: 86, anim: "nod" }, { sprite: S.ancient_scroll, x: 0.70, y: -18, size: 64, anim: "float" }], heroX: 0.22 },
    { chapters: [9, 10], bg: "persian_palace", fx: "sunbeams", cast: [{ sprite: S.pharaoh_ruler, x: 0.72, size: 94, anim: "nod", flip: true }, { sprite: S.villager_traveler, x: 0.46, size: 88, anim: "nod" }], heroX: 0.22 },
    { chapters: [11, 13], bg: "egypt_desert", fx: "sunbeams", cast: [{ sprite: S.joseph_colorful_coat, x: 0.48, size: 90, anim: "nod" }, { sprite: S.loaves_and_fish_basket, x: 0.64, size: 70, anim: "idle" }, { sprite: S.shepherd, x: 0.78, size: 86, anim: "nod", flip: true }], heroX: 0.22 },
    { chapters: [14, 15], bg: "persian_palace", fx: "fireflies", cast: [{ sprite: S.joseph_colorful_coat, x: 0.50, size: 92, anim: "bob" }, { sprite: S.shepherd, x: 0.66, size: 88, anim: "bob", flip: true }, { sprite: S.banquet_table, x: 0.82, size: 94, anim: "idle" }], heroX: 0.22 }
  ],
  "david-goliath": [
    { chapters: [0, 0], bg: "judean_hills_valley", fx: "birds", cast: [{ sprite: S.boy_shepherd, x: 0.50, size: 84, anim: "bob" }, { sprite: S.sheep_flock, x: 0.74, size: 82, anim: "nod" }], heroX: 0.22 },
    { chapters: [1, 4], bg: "judean_hills_valley", fx: "clouds", cam: "shake", tint: "rgba(180,83,9,0.12)", cast: [{ sprite: S.boy_shepherd, x: 0.40, size: 80, anim: "idle" }, { sprite: S.goliath_giant, x: 0.74, size: 126, anim: "bob", flip: true }], heroX: 0.18 },
    { chapters: [5, 6], bg: "ancient_town_courtyard", fx: "torch", cast: [{ sprite: S.royal_king, x: 0.70, size: 92, anim: "nod", flip: true }, { sprite: S.boy_shepherd, x: 0.46, size: 84, anim: "nod" }], heroX: 0.22 },
    { chapters: [7, 7], bg: "judean_hills_valley", fx: "sunbeams", cam: "zoomIn", cast: [{ sprite: S.boy_shepherd, x: 0.56, size: 88, anim: "nod" }], heroX: 0.24 },
    { chapters: [8, 9], bg: "judean_hills_valley", fx: "sparks", cam: "shake", cast: [{ sprite: S.boy_shepherd, x: 0.44, size: 86, anim: "bob" }, { sprite: S.goliath_giant, x: 0.74, size: 122, anim: "fall", flip: true }], heroX: 0.20 }
  ],
  "daniel-lions": [
    { chapters: [0, 2], bg: "persian_palace", fx: "torch", cast: [{ sprite: S.royal_king, x: 0.72, size: 90, anim: "nod", flip: true }, { sprite: S.shepherd, x: 0.46, size: 86, anim: "nod" }, { sprite: S.ancient_scroll, x: 0.58, y: -32, size: 58, anim: "float" }], heroX: 0.22 },
    { chapters: [3, 4], bg: "upper_room_table", fx: "sunbeams", cast: [{ sprite: S.shepherd, x: 0.54, size: 88, anim: "nod" }, { sprite: S.villager_traveler, x: 0.80, size: 82, anim: "idle", flip: true }], heroX: 0.22 },
    { chapters: [5, 5], bg: "persian_palace", fx: "torch", tint: "rgba(194,65,12,0.20)", cast: [{ sprite: S.royal_king, x: 0.68, size: 90, anim: "idle", flip: true }, { sprite: S.roman_guard, x: 0.46, size: 88, anim: "walk" }], heroX: 0.22 },
    { chapters: [6, 7], bg: "stone_dungeon", fx: "divine_rays", tint: "rgba(15,23,42,0.25)", cast: [{ sprite: S.shepherd, x: 0.42, size: 84, anim: "idle" }, { sprite: S.angel_radiant, x: 0.58, y: -16, size: 96, anim: "float" }, { sprite: S.lion, x: 0.76, size: 86, anim: "nod", flip: true }], heroX: 0.18 },
    { chapters: [8, 8], bg: "stone_dungeon", fx: "sunbeams", tint: "rgba(251,146,60,0.16)", cast: [{ sprite: S.shepherd, x: 0.46, size: 86, anim: "bob" }, { sprite: S.royal_king, x: 0.66, size: 88, anim: "bob", flip: true }, { sprite: S.lion, x: 0.82, size: 80, anim: "nod" }], heroX: 0.20 }
  ],
  "jonah-fish": [
    { chapters: [0, 1], bg: "galilee_shore", fx: "clouds", cast: [{ sprite: S.shepherd, x: 0.42, size: 84, anim: "walk" }, { sprite: S.ship, x: 0.72, y: 4, size: 126, anim: "bob" }], heroX: 0.18 },
    { chapters: [2, 4], bg: "ocean_voyage", fx: "lightning", cam: "sway", tint: "rgba(15,23,42,0.34)", cast: [{ sprite: S.ship, x: 0.58, y: 12, size: 132, anim: "bob" }], heroX: 0.18 },
    { chapters: [5, 6], bg: "underwater_deep", fx: "bubbles", cast: [{ sprite: S.giant_whale_fish, x: 0.66, y: -22, size: 136, anim: "swim" }, { sprite: S.shepherd, x: 0.40, y: -10, size: 78, anim: "float" }], heroX: 0.18 },
    { chapters: [7, 7], bg: "galilee_shore", fx: "sunbeams", cast: [{ sprite: S.shepherd, x: 0.48, size: 86, anim: "bob" }, { sprite: S.giant_whale_fish, x: 0.78, y: 6, size: 108, anim: "bob" }], heroX: 0.22 },
    { chapters: [8, 8], bg: "ancient_town_courtyard", fx: "sunbeams", cast: [{ sprite: S.shepherd, x: 0.44, size: 86, anim: "nod" }, { sprite: S.royal_king, x: 0.66, size: 88, anim: "nod", flip: true }, { sprite: S.villager_traveler, x: 0.82, size: 82, anim: "bob", flip: true }], heroX: 0.20 }
  ],
  "queen-esther": [
    { chapters: [0, 1], bg: "persian_palace", fx: "sunbeams", cast: [{ sprite: S.queen_esther, x: 0.50, size: 90, anim: "nod" }, { sprite: S.royal_king, x: 0.72, size: 92, anim: "nod", flip: true }], heroX: 0.22 },
    { chapters: [2, 3], bg: "ancient_town_courtyard", fx: "clouds", cast: [{ sprite: S.villager_traveler, x: 0.48, size: 86, anim: "idle" }, { sprite: S.roman_guard, x: 0.74, size: 88, anim: "nod", flip: true }, { sprite: S.ancient_scroll, x: 0.60, y: -32, size: 58, anim: "float" }], heroX: 0.22 },
    { chapters: [4, 5], bg: "upper_room_table", fx: "torch", tint: "rgba(30,27,75,0.22)", cast: [{ sprite: S.queen_esther, x: 0.54, size: 90, anim: "nod" }, { sprite: S.villager_traveler, x: 0.74, size: 84, anim: "nod", flip: true }], heroX: 0.22 },
    { chapters: [6, 6], bg: "persian_palace", fx: "divine_rays", cam: "zoomIn", cast: [{ sprite: S.queen_esther, x: 0.46, size: 92, anim: "walk" }, { sprite: S.royal_king, x: 0.74, size: 94, anim: "nod", flip: true }], heroX: 0.22 },
    { chapters: [7, 9], bg: "persian_palace", fx: "fireflies", cast: [{ sprite: S.queen_esther, x: 0.44, size: 90, anim: "bob" }, { sprite: S.banquet_table, x: 0.62, size: 96, anim: "idle" }, { sprite: S.royal_king, x: 0.80, size: 90, anim: "bob", flip: true }], heroX: 0.20 }
  ],
  "birth-of-jesus": [
    { chapters: [0, 3], bg: "ancient_town_courtyard", fx: "divine_rays", cast: [{ sprite: S.biblical_woman, x: 0.46, size: 88, anim: "nod" }, { sprite: S.angel_radiant, x: 0.70, y: -14, size: 98, anim: "float", flip: true }], heroX: 0.22 },
    { chapters: [4, 6], bg: "bethlehem_night", fx: "stars", cast: [{ sprite: S.shepherd, x: 0.46, size: 84, anim: "walk" }, { sprite: S.biblical_woman, x: 0.60, size: 84, anim: "walk" }, { sprite: S.donkey, x: 0.74, size: 82, anim: "bob" }], heroX: 0.20 },
    { chapters: [7, 8], bg: "manger_stable", fx: "star_glow", cast: [{ sprite: S.biblical_woman, x: 0.42, size: 86, anim: "nod" }, { sprite: S.manger_baby, x: 0.58, size: 78, anim: "bob" }, { sprite: S.shepherd, x: 0.74, size: 86, anim: "nod", flip: true }], heroX: 0.18 },
    { chapters: [9, 11], bg: "bethlehem_night", fx: "divine_rays", cast: [{ sprite: S.shepherd, x: 0.44, size: 84, anim: "nod" }, { sprite: S.sheep_flock, x: 0.58, size: 76, anim: "bob" }, { sprite: S.campfire_brazier, x: 0.72, size: 68, anim: "bob" }, { sprite: S.angel_radiant, x: 0.64, y: -88, size: 86, anim: "float" }], heroX: 0.18 },
    { chapters: [12, 13], bg: "manger_stable", fx: "star_glow", cast: [{ sprite: S.manger_baby, x: 0.48, size: 78, anim: "bob" }, { sprite: S.wise_man_magi, x: 0.66, size: 90, anim: "nod", flip: true }, { sprite: S.camel_caravan, x: 0.84, size: 98, anim: "idle", flip: true }], heroX: 0.20 },
    { chapters: [14, 14], bg: "egypt_desert", fx: "stars", tint: "rgba(15,23,42,0.34)", cast: [{ sprite: S.shepherd, x: 0.48, size: 84, anim: "walk" }, { sprite: S.biblical_woman, x: 0.62, size: 84, anim: "walk" }, { sprite: S.donkey, x: 0.76, size: 82, anim: "walk" }], heroX: 0.20 }
  ],
  "miracles-of-jesus": [
    { chapters: [0, 3], bg: "judean_hills_valley", fx: "sunbeams", cast: [{ sprite: S.jesus_robe, x: 0.50, size: 92, anim: "nod" }, { sprite: S.boy_shepherd, x: 0.66, size: 80, anim: "bob", flip: true }, { sprite: S.loaves_and_fish_basket, x: 0.78, size: 72, anim: "bob" }], heroX: 0.22 },
    { chapters: [4, 5], bg: "ocean_voyage", fx: "lightning", cam: "sway", tint: "rgba(15,23,42,0.38)", cast: [{ sprite: S.ship, x: 0.60, y: 12, size: 132, anim: "bob" }, { sprite: S.jesus_robe, x: 0.58, y: -12, size: 78, anim: "idle" }], heroX: 0.18 },
    { chapters: [6, 6], bg: "ocean_voyage", fx: "divine_rays", tint: "rgba(30,58,138,0.18)", cast: [{ sprite: S.ship, x: 0.60, y: 8, size: 128, anim: "idle" }, { sprite: S.jesus_robe, x: 0.58, y: -14, size: 82, anim: "nod" }], heroX: 0.20 },
    { chapters: [7, 7], bg: "ancient_town_courtyard", fx: "sunbeams", cast: [{ sprite: S.jesus_robe, x: 0.50, size: 92, anim: "nod" }, { sprite: S.villager_traveler, x: 0.72, size: 88, anim: "bob", flip: true }], heroX: 0.22 },
    { chapters: [8, 9], bg: "ancient_town_courtyard", fx: "birds", cast: [{ sprite: S.jesus_robe, x: 0.52, size: 92, anim: "nod" }, { sprite: S.shepherd, x: 0.72, size: 88, anim: "bob", flip: true }], heroX: 0.22 }
  ],
  "resurrection-salvation": [
    { chapters: [0, 0], bg: "ancient_town_courtyard", fx: "petals_palms", cast: [{ sprite: S.jesus_robe, x: 0.54, size: 90, anim: "walk" }, { sprite: S.donkey, x: 0.68, size: 82, anim: "bob" }, { sprite: S.villager_traveler, x: 0.82, size: 84, anim: "bob", flip: true }], heroX: 0.22 },
    { chapters: [1, 2], bg: "upper_room_table", fx: "torch", cast: [{ sprite: S.jesus_robe, x: 0.48, size: 90, anim: "nod" }, { sprite: S.banquet_table, x: 0.66, size: 96, anim: "idle" }, { sprite: S.shepherd, x: 0.82, size: 84, anim: "nod", flip: true }], heroX: 0.20 },
    { chapters: [3, 5], bg: "olive_garden_night", fx: "fireflies", tint: "rgba(15,23,42,0.28)", cast: [{ sprite: S.jesus_robe, x: 0.48, size: 88, anim: "nod" }, { sprite: S.roman_guard, x: 0.76, size: 88, anim: "walk", flip: true }], heroX: 0.20 },
    { chapters: [6, 7], bg: "golgotha_hill", fx: "clouds", cam: "zoomIn", tint: "rgba(15,23,42,0.38)", cast: [{ sprite: S.wooden_cross, x: 0.58, size: 118, anim: "idle" }], heroX: 0.24 },
    { chapters: [8, 11], bg: "sunrise_tomb", fx: "divine_rays", cast: [{ sprite: S.rolling_tomb_stone, x: 0.78, size: 84, anim: "idle" }, { sprite: S.angel_radiant, x: 0.46, y: -12, size: 94, anim: "float" }, { sprite: S.jesus_robe, x: 0.62, size: 94, anim: "bob" }], heroX: 0.20 },
    { chapters: [12, 15], bg: "galilee_shore", fx: "sunbeams", cast: [{ sprite: S.jesus_robe, x: 0.52, size: 92, anim: "bob" }, { sprite: S.campfire_brazier, x: 0.66, size: 68, anim: "bob" }, { sprite: S.loaves_and_fish_basket, x: 0.78, size: 70, anim: "idle" }], heroX: 0.22 }
  ],
  "adventures-of-paul": [
    { chapters: [0, 2], bg: "egypt_desert", fx: "divine_rays", cam: "shake", cast: [{ sprite: S.shepherd, x: 0.56, size: 88, anim: "nod" }], heroX: 0.22 },
    { chapters: [3, 5], bg: "ocean_voyage", fx: "waves", cast: [{ sprite: S.ship, x: 0.62, y: 10, size: 132, anim: "bob" }, { sprite: S.villager_traveler, x: 0.40, size: 80, anim: "nod" }], heroX: 0.18 },
    { chapters: [6, 7], bg: "galilee_shore", fx: "sunbeams", cast: [{ sprite: S.shepherd, x: 0.48, size: 86, anim: "nod" }, { sprite: S.biblical_woman, x: 0.70, size: 86, anim: "nod", flip: true }], heroX: 0.22 },
    { chapters: [8, 9], bg: "stone_dungeon", fx: "sparks", cam: "shake", cast: [{ sprite: S.shepherd, x: 0.44, size: 84, anim: "bob" }, { sprite: S.villager_traveler, x: 0.58, size: 84, anim: "bob" }, { sprite: S.roman_guard, x: 0.78, size: 86, anim: "nod", flip: true }], heroX: 0.18 },
    { chapters: [10, 12], bg: "upper_room_table", fx: "torch", cast: [{ sprite: S.shepherd, x: 0.48, size: 86, anim: "nod" }, { sprite: S.ancient_scroll, x: 0.64, y: -22, size: 62, anim: "float" }, { sprite: S.royal_king, x: 0.80, size: 88, anim: "nod", flip: true }], heroX: 0.20 },
    { chapters: [13, 15], bg: "galilee_shore", fx: "embers", cast: [{ sprite: S.shepherd, x: 0.46, size: 86, anim: "bob" }, { sprite: S.campfire_brazier, x: 0.62, size: 70, anim: "bob" }, { sprite: S.ship, x: 0.82, y: 4, size: 108, anim: "bob" }], heroX: 0.20 }
  ],
  "good-samaritan": [
    { chapters: [0, 0], bg: "ancient_town_courtyard", fx: "sunbeams", cast: [{ sprite: S.jesus_robe, x: 0.50, size: 92, anim: "nod" }, { sprite: S.villager_traveler, x: 0.70, size: 86, anim: "nod", flip: true }, { sprite: S.ancient_scroll, x: 0.82, y: -24, size: 56, anim: "float" }], heroX: 0.22 },
    { chapters: [1, 2], bg: "judean_hills_valley", fx: "clouds", tint: "rgba(180,83,9,0.14)", cast: [{ sprite: S.shepherd, x: 0.56, size: 86, anim: "walk" }], heroX: 0.24 },
    { chapters: [3, 4], bg: "judean_hills_valley", fx: "clouds", cast: [{ sprite: S.shepherd, x: 0.46, size: 82, anim: "idle" }, { sprite: S.villager_traveler, x: 0.78, size: 86, anim: "walk", flip: true }], heroX: 0.20 },
    { chapters: [5, 7], bg: "ancient_town_courtyard", fx: "sunbeams", cast: [{ sprite: S.villager_traveler, x: 0.46, size: 88, anim: "nod" }, { sprite: S.donkey, x: 0.62, size: 84, anim: "bob" }, { sprite: S.jesus_robe, x: 0.78, size: 90, anim: "bob", flip: true }], heroX: 0.20 }
  ],

  // ==================== CLASSIC LEGENDS (6) ====================
  "king-arthur": [
    { chapters: [0, 2], bg: "camelot_castle", fx: "snow", tint: "rgba(191,219,254,0.14)", cast: [{ sprite: S.sword_stone, x: 0.58, size: 96, anim: "idle" }, { sprite: S.young_arthur, x: 0.42, size: 82, anim: "nod" }], heroX: 0.20 },
    { chapters: [3, 4], bg: "sherwood_forest", fx: "birds", cast: [{ sprite: S.young_arthur, x: 0.48, size: 84, anim: "walk" }, { sprite: S.merlin_wizard, x: 0.70, size: 92, anim: "nod", flip: true }], heroX: 0.22 },
    { chapters: [5, 11], bg: "medieval_tourney_field", fx: "sparks", cast: [{ sprite: S.young_arthur, x: 0.46, size: 86, anim: "bob" }, { sprite: S.sword_stone, x: 0.64, size: 96, anim: "bob" }], heroX: 0.22 },
    { chapters: [12, 13], bg: "misty_lake", fx: "mist_drift", cast: [{ sprite: S.royal_king, x: 0.46, size: 90, anim: "nod" }, { sprite: S.merlin_wizard, x: 0.62, size: 90, anim: "nod" }, { sprite: S.wooden_rowboat, x: 0.80, y: 6, size: 96, anim: "bob" }], heroX: 0.20 },
    { chapters: [14, 15], bg: "medieval_great_hall", fx: "torch", cast: [{ sprite: S.royal_king, x: 0.44, size: 92, anim: "nod" }, { sprite: S.banquet_table, x: 0.64, size: 98, anim: "idle" }, { sprite: S.sir_gawain, x: 0.82, size: 88, anim: "bob", flip: true }], heroX: 0.18 }
  ],
  "green-knight": [
    { chapters: [0, 4], bg: "medieval_great_hall", fx: "torch", cast: [{ sprite: S.royal_king, x: 0.40, size: 88, anim: "nod" }, { sprite: S.sir_gawain, x: 0.56, size: 88, anim: "idle" }, { sprite: S.green_knight, x: 0.78, size: 106, anim: "nod", flip: true }], heroX: 0.18 },
    { chapters: [5, 7], bg: "snowy_forest", fx: "snow", tint: "rgba(30,58,138,0.16)", cast: [{ sprite: S.sir_gawain, x: 0.58, size: 90, anim: "walk" }], heroX: 0.24 },
    { chapters: [8, 11], bg: "medieval_great_hall", fx: "torch", tint: "rgba(234,88,12,0.12)", cast: [{ sprite: S.sir_gawain, x: 0.48, size: 88, anim: "nod" }, { sprite: S.banquet_table, x: 0.68, size: 96, anim: "idle" }], heroX: 0.22 },
    { chapters: [12, 13], bg: "green_chapel_valley", fx: "snow", cam: "shake", cast: [{ sprite: S.sir_gawain, x: 0.46, size: 88, anim: "idle" }, { sprite: S.green_knight, x: 0.74, size: 104, anim: "bob", flip: true }], heroX: 0.20 },
    { chapters: [14, 14], bg: "green_chapel_valley", fx: "sunbeams", cast: [{ sprite: S.sir_gawain, x: 0.48, size: 90, anim: "bob" }, { sprite: S.green_knight, x: 0.72, size: 98, anim: "nod", flip: true }], heroX: 0.22 }
  ],
  "robin-hood": [
    { chapters: [0, 4], bg: "sherwood_forest", fx: "birds", cast: [{ sprite: S.robin_hood, x: 0.46, size: 88, anim: "bob" }, { sprite: S.little_john, x: 0.72, size: 98, anim: "bob", flip: true }], heroX: 0.20 },
    { chapters: [5, 6], bg: "sherwood_forest", fx: "fireflies", cast: [{ sprite: S.robin_hood, x: 0.44, size: 88, anim: "nod" }, { sprite: S.campfire_brazier, x: 0.60, size: 72, anim: "bob" }, { sprite: S.little_john, x: 0.76, size: 96, anim: "nod", flip: true }], heroX: 0.18 },
    { chapters: [7, 8], bg: "camelot_castle", fx: "stars", tint: "rgba(15,23,42,0.34)", cast: [{ sprite: S.robin_hood, x: 0.48, size: 88, anim: "walk" }, { sprite: S.covered_wagon, x: 0.74, size: 104, anim: "idle" }], heroX: 0.20 },
    { chapters: [9, 12], bg: "medieval_tourney_field", fx: "arrow_flight", cast: [{ sprite: S.robin_hood, x: 0.42, size: 88, anim: "idle" }, { sprite: S.archery_target, x: 0.78, size: 92, anim: "bob" }], heroX: 0.20 },
    { chapters: [13, 14], bg: "sherwood_forest", fx: "sunbeams", cast: [{ sprite: S.robin_hood, x: 0.44, size: 88, anim: "bob" }, { sprite: S.little_john, x: 0.60, size: 96, anim: "bob" }, { sprite: S.royal_king, x: 0.78, size: 92, anim: "nod", flip: true }], heroX: 0.18 }
  ],
  "st-george": [
    { chapters: [0, 1], bg: "camelot_castle", fx: "clouds", tint: "rgba(71,85,105,0.16)", cast: [{ sprite: S.st_george, x: 0.48, size: 106, anim: "walk" }, { sprite: S.shepherd, x: 0.74, size: 84, anim: "nod", flip: true }], heroX: 0.20 },
    { chapters: [2, 3], bg: "foggy_dragon_marsh", fx: "mist_drift", cast: [{ sprite: S.st_george, x: 0.48, size: 106, anim: "walk" }, { sprite: S.princess_sabra, x: 0.74, size: 88, anim: "nod", flip: true }], heroX: 0.20 },
    { chapters: [4, 6], bg: "foggy_dragon_marsh", fx: "dragon_fire", cam: "shake", cast: [{ sprite: S.st_george, x: 0.44, size: 108, anim: "gallop" }, { sprite: S.dragon, x: 0.76, size: 112, anim: "bob" }], heroX: 0.18 },
    { chapters: [7, 8], bg: "camelot_castle", fx: "sunbeams", cast: [{ sprite: S.st_george, x: 0.46, size: 102, anim: "bob" }, { sprite: S.princess_sabra, x: 0.64, size: 88, anim: "bob" }, { sprite: S.dragon, x: 0.82, size: 88, anim: "nod" }], heroX: 0.18 }
  ],
  "trojan-horse": [
    { chapters: [0, 1], bg: "troy_beach_walls", fx: "stars", tint: "rgba(30,27,75,0.28)", cast: [{ sprite: S.odysseus, x: 0.44, size: 88, anim: "nod" }, { sprite: S.campfire_brazier, x: 0.60, size: 68, anim: "bob" }, { sprite: S.ship, x: 0.80, y: 6, size: 112, anim: "bob" }], heroX: 0.18 },
    { chapters: [2, 3], bg: "troy_beach_walls", fx: "sunbeams", cast: [{ sprite: S.odysseus, x: 0.42, size: 88, anim: "bob" }, { sprite: S.trojan_horse, x: 0.68, size: 126, anim: "bob" }], heroX: 0.20 },
    { chapters: [4, 5], bg: "troy_beach_walls", fx: "birds", tint: "rgba(251,191,36,0.12)", cast: [{ sprite: S.trojan_horse, x: 0.64, size: 126, anim: "idle" }, { sprite: S.ship, x: 0.86, y: -10, size: 78, anim: "bob" }], heroX: 0.22 },
    { chapters: [6, 7], bg: "troy_city_square", fx: "torch", tint: "rgba(249,115,22,0.14)", cast: [{ sprite: S.trojan_horse, x: 0.62, size: 126, anim: "walk" }, { sprite: S.villager_traveler, x: 0.82, size: 84, anim: "nod", flip: true }], heroX: 0.20 },
    { chapters: [8, 9], bg: "troy_city_square", fx: "stars", tint: "rgba(15,23,42,0.38)", cast: [{ sprite: S.trojan_horse, x: 0.66, size: 122, anim: "idle" }, { sprite: S.odysseus, x: 0.46, size: 88, anim: "walk" }], heroX: 0.20 }
  ],
  "john-henry": [
    { chapters: [0, 2], bg: "big_bend_tunnel", fx: "steam_puffs", cast: [{ sprite: S.john_henry, x: 0.48, size: 94, anim: "bob" }, { sprite: S.steam_locomotive, x: 0.76, size: 118, anim: "bob" }], heroX: 0.20 },
    { chapters: [3, 4], bg: "big_bend_tunnel", fx: "steam_puffs", cast: [{ sprite: S.john_henry, x: 0.46, size: 94, anim: "idle" }, { sprite: S.steam_drill_machine, x: 0.74, size: 108, anim: "bob" }], heroX: 0.20 },
    { chapters: [5, 7], bg: "big_bend_tunnel", fx: "sparks", cam: "shake", tint: "rgba(245,158,11,0.12)", cast: [{ sprite: S.john_henry, x: 0.46, size: 96, anim: "bob" }, { sprite: S.steam_drill_machine, x: 0.74, size: 108, anim: "bob" }], heroX: 0.20 },
    { chapters: [8, 8], bg: "big_bend_tunnel", fx: "sunbeams", tint: "rgba(245,158,11,0.16)", cast: [{ sprite: S.john_henry, x: 0.48, size: 96, anim: "bob" }, { sprite: S.steam_locomotive, x: 0.76, size: 118, anim: "idle" }], heroX: 0.22 }
  ],

  // ==================== AMERICAN HISTORY (6) ====================
  "mayflower": [
    { chapters: [0, 1], bg: "colonial_harbor", fx: "clouds", cast: [{ sprite: S.pilgrim_settler, x: 0.44, size: 86, anim: "walk" }, { sprite: S.ship, x: 0.72, y: 6, size: 128, anim: "bob" }], heroX: 0.18 },
    { chapters: [2, 4], bg: "ocean_voyage", fx: "rain", cam: "sway", tint: "rgba(15,23,42,0.32)", cast: [{ sprite: S.ship, x: 0.58, y: 12, size: 138, anim: "bob" }], heroX: 0.18 },
    { chapters: [5, 6], bg: "colonial_harbor", fx: "sunbeams", cast: [{ sprite: S.pilgrim_settler, x: 0.46, size: 88, anim: "nod" }, { sprite: S.ancient_scroll, x: 0.62, y: -20, size: 60, anim: "float" }, { sprite: S.ship, x: 0.82, y: 4, size: 112, anim: "bob" }], heroX: 0.20 },
    { chapters: [7, 7], bg: "snowy_forest", fx: "snow", tint: "rgba(30,58,138,0.16)", cast: [{ sprite: S.pilgrim_settler, x: 0.50, size: 88, anim: "idle" }, { sprite: S.campfire_brazier, x: 0.68, size: 70, anim: "bob" }], heroX: 0.22 },
    { chapters: [8, 9], bg: "autumn_settlement", fx: "falling_leaves", cast: [{ sprite: S.pilgrim_settler, x: 0.44, size: 88, anim: "bob" }, { sprite: S.banquet_table, x: 0.62, size: 96, anim: "idle" }, { sprite: S.native_guide, x: 0.80, size: 90, anim: "bob", flip: true }], heroX: 0.18 }
  ],
  "paul-revere": [
    { chapters: [0, 1], bg: "vintage_workshop", fx: "torch", cast: [{ sprite: S.colonial_patriot, x: 0.52, size: 90, anim: "nod" }, { sprite: S.ancient_scroll, x: 0.70, y: -18, size: 58, anim: "float" }], heroX: 0.22 },
    { chapters: [2, 2], bg: "colonial_boston_night", fx: "star_glow", cast: [{ sprite: S.colonial_patriot, x: 0.54, size: 88, anim: "nod" }], heroX: 0.22 },
    { chapters: [3, 3], bg: "colonial_harbor", fx: "stars", tint: "rgba(15,23,42,0.44)", cast: [{ sprite: S.wooden_rowboat, x: 0.52, y: 10, size: 108, anim: "walk" }, { sprite: S.ship, x: 0.80, y: -4, size: 112, anim: "idle" }], heroX: 0.20 },
    { chapters: [4, 6], bg: "colonial_boston_night", fx: "stars", cast: [{ sprite: S.colonial_rider, x: 0.58, size: 110, anim: "gallop" }], heroX: 0.20 },
    { chapters: [7, 8], bg: "colonial_meadow_dawn", fx: "sunbeams", cast: [{ sprite: S.colonial_rider, x: 0.48, size: 104, anim: "bob" }, { sprite: S.colonial_patriot, x: 0.74, size: 90, anim: "bob", flip: true }], heroX: 0.20 }
  ],
  "lewis-clark": [
    { chapters: [0, 3], bg: "american_prairie_river", fx: "clouds", cast: [{ sprite: S.frontier_explorer, x: 0.46, size: 90, anim: "walk" }, { sprite: S.wooden_rowboat, x: 0.72, y: 8, size: 108, anim: "bob" }], heroX: 0.20 },
    { chapters: [4, 5], bg: "american_prairie_river", fx: "wind_streaks", cast: [{ sprite: S.frontier_explorer, x: 0.44, size: 88, anim: "nod" }, { sprite: S.native_guide, x: 0.62, size: 88, anim: "nod", flip: true }, { sprite: S.wild_bison, x: 0.82, size: 96, anim: "walk", flip: true }], heroX: 0.18 },
    { chapters: [6, 10], bg: "snowy_forest", fx: "snow", cast: [{ sprite: S.frontier_explorer, x: 0.46, size: 88, anim: "nod" }, { sprite: S.sacagawea_guide, x: 0.68, size: 90, anim: "walk", flip: true }], heroX: 0.20 },
    { chapters: [11, 12], bg: "rocky_mountains_pass", fx: "wind_streaks", cast: [{ sprite: S.sacagawea_guide, x: 0.48, size: 90, anim: "walk" }, { sprite: S.frontier_explorer, x: 0.66, size: 88, anim: "walk" }, { sprite: S.native_guide, x: 0.82, size: 88, anim: "nod", flip: true }], heroX: 0.20 },
    { chapters: [13, 15], bg: "ocean_voyage", fx: "sunbeams", cast: [{ sprite: S.frontier_explorer, x: 0.46, size: 88, anim: "bob" }, { sprite: S.sacagawea_guide, x: 0.62, size: 88, anim: "bob" }, { sprite: S.wooden_rowboat, x: 0.80, y: 8, size: 104, anim: "bob" }], heroX: 0.18 }
  ],
  "harriet-tubman": [
    { chapters: [0, 3], bg: "moonlit_pine_marsh", fx: "star_glow", cast: [{ sprite: S.harriet_tubman, x: 0.56, size: 92, anim: "walk" }], heroX: 0.22 },
    { chapters: [4, 5], bg: "moonlit_pine_marsh", fx: "fireflies", cast: [{ sprite: S.harriet_tubman, x: 0.46, size: 90, anim: "walk" }, { sprite: S.covered_wagon, x: 0.74, size: 112, anim: "bob" }], heroX: 0.20 },
    { chapters: [6, 7], bg: "colonial_meadow_dawn", fx: "sunbeams", cast: [{ sprite: S.harriet_tubman, x: 0.54, size: 92, anim: "bob" }, { sprite: S.white_dove, x: 0.74, y: -88, size: 60, anim: "soar" }], heroX: 0.22 },
    { chapters: [8, 12], bg: "moonlit_pine_marsh", fx: "fireflies", cast: [{ sprite: S.harriet_tubman, x: 0.48, size: 92, anim: "walk" }, { sprite: S.wooden_rowboat, x: 0.74, y: 8, size: 106, anim: "bob" }], heroX: 0.20 },
    { chapters: [13, 14], bg: "colonial_harbor", fx: "sunbeams", cast: [{ sprite: S.harriet_tubman, x: 0.48, size: 92, anim: "bob" }, { sprite: S.wooden_rowboat, x: 0.74, y: 8, size: 108, anim: "bob" }], heroX: 0.20 }
  ],
  "wright-brothers": [
    { chapters: [0, 2], bg: "vintage_workshop", fx: "torch", cast: [{ sprite: S.wright_inventor, x: 0.50, size: 90, anim: "nod" }, { sprite: S.wright_inventor, x: 0.68, size: 90, anim: "nod", flip: true }], heroX: 0.22 },
    { chapters: [3, 4], bg: "kitty_hawk_dunes", fx: "wind_streaks", cast: [{ sprite: S.wright_inventor, x: 0.44, size: 88, anim: "walk" }, { sprite: S.wright_flyer, x: 0.72, y: -8, size: 120, anim: "bob" }], heroX: 0.20 },
    { chapters: [5, 6], bg: "vintage_workshop", fx: "sparks", cast: [{ sprite: S.wright_inventor, x: 0.46, size: 88, anim: "nod" }, { sprite: S.wright_flyer, x: 0.72, size: 112, anim: "idle" }], heroX: 0.20 },
    { chapters: [7, 9], bg: "kitty_hawk_dunes", fx: "wind_streaks", cast: [{ sprite: S.wright_inventor, x: 0.48, size: 88, anim: "walk" }, { sprite: S.wright_flyer, x: 0.64, y: -48, size: 126, anim: "glide_takeoff" }], heroX: 0.20 }
  ],
  "apollo-11": [
    { chapters: [0, 2], bg: "vintage_workshop", fx: "glow", cast: [{ sprite: S.astronaut, x: 0.50, size: 90, anim: "nod" }, { sprite: S.astronaut, x: 0.70, size: 90, anim: "nod", flip: true }], heroX: 0.22 },
    { chapters: [3, 4], bg: "space_launchpad", fx: "rocket_exhaust", cam: "shake", cast: [{ sprite: S.saturn_v_rocket, x: 0.62, y: -12, size: 138, anim: "liftoff" }], heroX: 0.20 },
    { chapters: [5, 7], bg: "deep_space_orbit", fx: "stars", cast: [{ sprite: S.apollo_capsule, x: 0.46, y: -42, size: 96, anim: "float" }, { sprite: S.apollo_lander, x: 0.72, y: -22, size: 108, anim: "float" }], heroX: 0.20 },
    { chapters: [8, 13], bg: "space_moon", fx: "stars", cast: [{ sprite: S.astronaut, x: 0.46, size: 90, anim: "moon_hop" }, { sprite: S.apollo_lander, x: 0.72, size: 118, anim: "idle" }], heroX: 0.20 },
    { chapters: [14, 15], bg: "ocean_voyage", fx: "waves", cast: [{ sprite: S.apollo_capsule, x: 0.62, y: -24, size: 112, anim: "parachute_descent" }], heroX: 0.20 }
  ],

  // ==================== WORLD HISTORY (6) ====================
  "egypt-pyramids": [
    { chapters: [0, 1], bg: "nile_riverbank", fx: "sunbeams", cast: [{ sprite: S.egyptian_scribe, x: 0.52, size: 88, anim: "nod" }, { sprite: S.ancient_scroll, x: 0.72, y: -20, size: 60, anim: "float" }], heroX: 0.22 },
    { chapters: [2, 3], bg: "egypt_desert", fx: "stars", tint: "rgba(30,27,75,0.30)", cast: [{ sprite: S.pharaoh_ruler, x: 0.52, size: 94, anim: "nod" }, { sprite: S.egyptian_scribe, x: 0.72, size: 86, anim: "nod", flip: true }], heroX: 0.22 },
    { chapters: [4, 6], bg: "egypt_desert", fx: "desert_shimmer", cast: [{ sprite: S.egyptian_scribe, x: 0.46, size: 86, anim: "bob" }, { sprite: S.camel_caravan, x: 0.72, size: 108, anim: "walk" }], heroX: 0.20 },
    { chapters: [7, 7], bg: "stone_dungeon", fx: "torch", tint: "rgba(180,83,9,0.16)", cast: [{ sprite: S.egyptian_scribe, x: 0.50, size: 88, anim: "nod" }, { sprite: S.campfire_brazier, x: 0.70, size: 70, anim: "bob" }], heroX: 0.22 },
    { chapters: [8, 9], bg: "egypt_desert", fx: "sunbeams", tint: "rgba(249,115,22,0.14)", cast: [{ sprite: S.great_sphinx, x: 0.66, size: 124, anim: "idle" }, { sprite: S.pharaoh_ruler, x: 0.44, size: 90, anim: "nod" }], heroX: 0.20 }
  ],
  "great-wall": [
    { chapters: [0, 1], bg: "great_wall", fx: "mist_drift", cast: [{ sprite: S.chinese_emperor, x: 0.56, size: 94, anim: "nod" }, { sprite: S.ancient_scroll, x: 0.74, y: -22, size: 58, anim: "float" }], heroX: 0.22 },
    { chapters: [2, 3], bg: "great_wall", fx: "sparks", cast: [{ sprite: S.chinese_guard, x: 0.50, size: 90, anim: "bob" }, { sprite: S.villager_traveler, x: 0.72, size: 86, anim: "bob", flip: true }], heroX: 0.22 },
    { chapters: [4, 5], bg: "great_wall", fx: "signal_smoke", tint: "rgba(30,41,59,0.22)", cast: [{ sprite: S.chinese_guard, x: 0.54, size: 92, anim: "walk" }, { sprite: S.campfire_brazier, x: 0.74, size: 72, anim: "bob" }], heroX: 0.22 },
    { chapters: [6, 6], bg: "great_wall", fx: "sunbeams", cast: [{ sprite: S.chinese_guard, x: 0.46, size: 90, anim: "nod" }, { sprite: S.camel_caravan, x: 0.74, size: 108, anim: "walk", flip: true }], heroX: 0.20 },
    { chapters: [7, 9], bg: "great_wall", fx: "birds", tint: "rgba(251,191,36,0.14)", cast: [{ sprite: S.chinese_emperor, x: 0.50, size: 92, anim: "nod" }, { sprite: S.chinese_guard, x: 0.72, size: 90, anim: "bob", flip: true }], heroX: 0.22 }
  ],
  "viking-explorers": [
    { chapters: [0, 1], bg: "nordic_fjord", fx: "snow", cast: [{ sprite: S.viking_explorer, x: 0.46, size: 90, anim: "nod" }, { sprite: S.viking_longship, x: 0.74, y: 8, size: 126, anim: "bob" }], heroX: 0.18 },
    { chapters: [2, 4], bg: "ocean_voyage", fx: "aurora_borealis", cam: "sway", tint: "rgba(15,23,42,0.34)", cast: [{ sprite: S.viking_longship, x: 0.60, y: 12, size: 136, anim: "bob" }], heroX: 0.18 },
    { chapters: [5, 6], bg: "nordic_fjord", fx: "steam_puffs", cast: [{ sprite: S.viking_explorer, x: 0.52, size: 92, anim: "walk" }, { sprite: S.campfire_brazier, x: 0.74, size: 70, anim: "bob" }], heroX: 0.22 },
    { chapters: [7, 8], bg: "nordic_fjord", fx: "sunbeams", tint: "rgba(245,158,11,0.12)", cast: [{ sprite: S.viking_explorer, x: 0.46, size: 90, anim: "bob" }, { sprite: S.viking_longship, x: 0.74, y: 6, size: 124, anim: "bob" }], heroX: 0.20 },
    { chapters: [9, 9], bg: "medieval_great_hall", fx: "torch", cast: [{ sprite: S.viking_explorer, x: 0.48, size: 92, anim: "nod" }, { sprite: S.campfire_brazier, x: 0.66, size: 72, anim: "bob" }, { sprite: S.ancient_scroll, x: 0.80, y: -22, size: 58, anim: "float" }], heroX: 0.20 }
  ],
  "marco-polo": [
    { chapters: [0, 2], bg: "venice_canals", fx: "birds", cast: [{ sprite: S.marco_polo, x: 0.46, size: 90, anim: "walk" }, { sprite: S.ship, x: 0.74, y: 8, size: 122, anim: "bob" }], heroX: 0.20 },
    { chapters: [3, 5], bg: "egypt_desert", fx: "desert_shimmer", cast: [{ sprite: S.marco_polo, x: 0.46, size: 88, anim: "walk" }, { sprite: S.camel_caravan, x: 0.72, size: 110, anim: "walk" }], heroX: 0.20 },
    { chapters: [6, 9], bg: "xanadu_palace", fx: "sunbeams", cast: [{ sprite: S.marco_polo, x: 0.46, size: 90, anim: "nod" }, { sprite: S.chinese_emperor, x: 0.72, size: 94, anim: "nod", flip: true }], heroX: 0.20 },
    { chapters: [10, 12], bg: "ocean_voyage", fx: "rain", cam: "sway", cast: [{ sprite: S.ship, x: 0.60, y: 12, size: 132, anim: "bob" }, { sprite: S.marco_polo, x: 0.40, size: 82, anim: "nod" }], heroX: 0.18 },
    { chapters: [13, 14], bg: "venice_canals", fx: "sparks", tint: "rgba(30,27,75,0.18)", cast: [{ sprite: S.marco_polo, x: 0.50, size: 92, anim: "bob" }, { sprite: S.ancient_scroll, x: 0.72, y: -20, size: 64, anim: "float" }], heroX: 0.22 }
  ],
  "leonardo-da-vinci": [
    { chapters: [0, 2], bg: "judean_hills_valley", fx: "birds", cast: [{ sprite: S.leonardo_da_vinci, x: 0.56, size: 92, anim: "nod" }], heroX: 0.24 },
    { chapters: [3, 6], bg: "renaissance_studio", fx: "sunbeams", cast: [{ sprite: S.leonardo_da_vinci, x: 0.50, size: 92, anim: "nod" }, { sprite: S.ancient_scroll, x: 0.72, y: -20, size: 62, anim: "float" }], heroX: 0.22 },
    { chapters: [7, 9], bg: "kitty_hawk_dunes", fx: "wind_streaks", cast: [{ sprite: S.leonardo_da_vinci, x: 0.44, size: 90, anim: "bob" }, { sprite: S.ornithopter_glider, x: 0.70, y: -38, size: 118, anim: "float" }], heroX: 0.20 },
    { chapters: [10, 10], bg: "medieval_great_hall", fx: "sparks", cast: [{ sprite: S.royal_king, x: 0.46, size: 90, anim: "nod" }, { sprite: S.lion, x: 0.72, size: 92, anim: "walk", flip: true }], heroX: 0.20 },
    { chapters: [11, 14], bg: "renaissance_studio", fx: "fireflies", tint: "rgba(251,191,36,0.12)", cast: [{ sprite: S.leonardo_da_vinci, x: 0.50, size: 92, anim: "nod" }, { sprite: S.ornithopter_glider, x: 0.76, y: -12, size: 98, anim: "float" }], heroX: 0.22 }
  ],
  "marie-curie": [
    { chapters: [0, 2], bg: "renaissance_studio", fx: "snow", tint: "rgba(30,58,138,0.22)", cast: [{ sprite: S.marie_curie, x: 0.54, size: 92, anim: "nod" }], heroX: 0.22 },
    { chapters: [3, 4], bg: "vintage_workshop", fx: "sparks", cast: [{ sprite: S.marie_curie, x: 0.50, size: 92, anim: "nod" }, { sprite: S.wright_inventor, x: 0.72, size: 88, anim: "nod", flip: true }], heroX: 0.22 },
    { chapters: [5, 6], bg: "radium_shed_night", fx: "radium_aura", cast: [{ sprite: S.marie_curie, x: 0.54, size: 94, anim: "bob" }], heroX: 0.22 },
    { chapters: [7, 8], bg: "nobel_hall", fx: "sparks", cast: [{ sprite: S.marie_curie, x: 0.56, size: 94, anim: "bob" }], heroX: 0.22 },
    { chapters: [9, 9], bg: "colonial_meadow_dawn", fx: "sunbeams", cast: [{ sprite: S.marie_curie, x: 0.44, size: 90, anim: "bob" }, { sprite: S.little_curie_van, x: 0.74, size: 116, anim: "bob" }], heroX: 0.20 }
  ]
};

/**
 * Per-chapter curated backdrop sequences across all 30 stories (364 chapters).
 * Guarantees ZERO consecutive duplicate backdrops (bgs[i] !== bgs[i - 1]) on every page turn
 * by alternating naturally across wide vistas, close-ups, interiors, and exteriors.
 */
export const STORY_CHAPTER_BGS = {
  // Bible Adventures (12)
  "adam-and-eve": [
    "creation_cosmos", "ocean_voyage", "judean_hills_valley", "creation_cosmos", "galilee_shore",
    "garden_eden", "eden_waterfall_grove", "garden_eden", "eden_waterfall_grove", "garden_eden",
    "olive_garden_night", "eden_waterfall_grove", "garden_eden", "judean_hills_valley", "ancient_town_courtyard"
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
    "judean_hills_valley", "royal_war_tent", "judean_hills_valley", "ancient_town_courtyard", "judean_hills_valley",
    "royal_war_tent", "ancient_town_courtyard", "eden_waterfall_grove", "judean_hills_valley", "royal_war_tent"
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
    "judean_hills_valley", "bethlehem_night", "manger_stable", "bethlehem_night", "judean_hills_valley",
    "bethlehem_night", "manger_stable", "egypt_desert", "manger_stable", "egypt_desert"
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
    "ancient_town_courtyard", "judean_hills_valley", "egypt_desert", "judean_hills_valley", "egypt_desert",
    "judean_hills_valley", "upper_room_table", "ancient_town_courtyard"
  ],

  // Classic Legends (6)
  "king-arthur": [
    "camelot_castle", "snowy_forest", "camelot_castle", "sherwood_forest", "eden_waterfall_grove",
    "medieval_tourney_field", "camelot_castle", "medieval_tourney_field", "camelot_castle", "medieval_tourney_field",
    "medieval_great_hall", "camelot_castle", "misty_lake", "sherwood_forest", "medieval_great_hall", "camelot_castle"
  ],
  "green-knight": [
    "medieval_great_hall", "camelot_castle", "medieval_great_hall", "snowy_forest", "medieval_great_hall",
    "snowy_forest", "misty_lake", "snowy_forest", "camelot_castle", "medieval_great_hall",
    "snowy_forest", "medieval_great_hall", "green_chapel_valley", "snowy_forest", "green_chapel_valley"
  ],
  "robin-hood": [
    "sherwood_forest", "sherwood_oak_camp", "sherwood_forest", "eden_waterfall_grove", "sherwood_oak_camp",
    "sherwood_forest", "sherwood_oak_camp", "camelot_castle", "sherwood_oak_camp", "medieval_tourney_field",
    "camelot_castle", "medieval_tourney_field", "sherwood_forest", "sherwood_oak_camp", "medieval_great_hall"
  ],
  "st-george": [
    "camelot_castle", "judean_hills_valley", "foggy_dragon_marsh", "misty_lake", "foggy_dragon_marsh",
    "misty_lake", "foggy_dragon_marsh", "camelot_castle", "medieval_great_hall"
  ],
  "trojan-horse": [
    "ship_deck_view", "troy_beach_walls", "royal_war_tent", "troy_beach_walls", "ship_deck_view",
    "troy_beach_walls", "troy_city_square", "troy_beach_walls", "troy_city_square", "ocean_voyage"
  ],
  "john-henry": [
    "appalachian_railroad", "frontier_town", "big_bend_tunnel", "vintage_workshop", "big_bend_tunnel",
    "tunnel_interior", "big_bend_tunnel", "tunnel_interior", "appalachian_railroad"
  ],

  // American History (6)
  "mayflower": [
    "colonial_harbor", "ship_deck_view", "ocean_voyage", "ship_deck_view", "ocean_voyage",
    "colonial_harbor", "ship_deck_view", "snowy_forest", "colonial_meadow_dawn", "autumn_settlement"
  ],
  "paul-revere": [
    "vintage_workshop", "colonial_boston_night", "colonial_harbor", "ship_deck_view", "colonial_boston_night",
    "colonial_meadow_dawn", "colonial_boston_night", "colonial_meadow_dawn", "autumn_settlement"
  ],
  "lewis-clark": [
    "vintage_workshop", "colonial_harbor", "american_prairie_river", "ship_deck_view", "american_prairie_river",
    "colonial_meadow_dawn", "snowy_forest", "frontier_town", "american_prairie_river", "eden_waterfall_grove",
    "american_prairie_river", "rocky_mountains_pass", "snowy_forest", "american_prairie_river", "galilee_shore", "ocean_voyage"
  ],
  "harriet-tubman": [
    "colonial_meadow_dawn", "moonlit_pine_marsh", "frontier_town", "moonlit_pine_marsh", "colonial_meadow_dawn",
    "moonlit_pine_marsh", "colonial_meadow_dawn", "autumn_settlement", "moonlit_pine_marsh", "colonial_harbor",
    "moonlit_pine_marsh", "snowy_forest", "moonlit_pine_marsh", "colonial_harbor", "autumn_settlement"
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
    "nordic_fjord", "ship_deck_view", "ocean_voyage", "ship_deck_view", "ocean_voyage",
    "iceland_volcano_glacier", "nordic_fjord", "ship_deck_view", "autumn_settlement", "medieval_great_hall"
  ],
  "marco-polo": [
    "venice_canals", "ship_deck_view", "venice_canals", "silk_road_gate", "rocky_mountains_pass",
    "egypt_desert", "xanadu_palace", "great_wall", "xanadu_palace", "silk_road_gate",
    "great_wall_watchtower", "xanadu_palace", "ocean_voyage", "venice_canals", "paris_attic_study"
  ],
  "leonardo-da-vinci": [
    "tuscan_hills", "renaissance_studio", "tuscan_hills", "renaissance_studio", "tuscan_hills",
    "eden_waterfall_grove", "renaissance_studio", "vintage_workshop", "tuscan_hills", "kitty_hawk_dunes",
    "medieval_great_hall", "renaissance_studio", "tuscan_hills", "renaissance_studio", "nobel_hall"
  ],
  "marie-curie": [
    "paris_attic_study", "snowy_forest", "paris_attic_study", "vintage_workshop", "paris_attic_study",
    "radium_shed_night", "vintage_workshop", "radium_shed_night", "nobel_hall", "colonial_meadow_dawn"
  ]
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
