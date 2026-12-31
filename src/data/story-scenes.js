/**
 * Bespoke per-chapter 8-bit theater scene compositions for all 30 stories (90 chapters).
 * Combines custom pixel-art panoramic backdrops, transparent pixel-art character/object sprites,
 * foreground props, and live canvas atmosphere animations.
 */

export const BACKDROP_PATHS = {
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
  vintage_workshop: "./assets/backdrops/vintage_workshop.png"
};

export const STORY_SPRITE_PATHS = {
  green_knight: "./assets/story-sprites/green_knight.png",
  royal_king: "./assets/story-sprites/royal_king.png",
  shepherd: "./assets/story-sprites/shepherd_traveler.png",
  lion: "./assets/story-sprites/gentle_lion.png",
  ship: "./assets/story-sprites/wooden_ship.png",
  trojan_horse: "./assets/story-sprites/trojan_horse.png",
  apollo_lander: "./assets/story-sprites/apollo_lander.png",
  sword_stone: "./assets/story-sprites/sword_stone.png",
  dragon: "./assets/story-sprites/dragon.png"
};

const S = STORY_SPRITE_PATHS;

/**
 * Each story ID maps to 3 chapter scenes: [Ch1, Ch2, Ch3].
 * - bg: key in BACKDROP_PATHS
 * - fx: "sunbeams" | "stars" | "snow" | "rain" | "rainbow" | "waves" | "fireflies" | "torch" | "glow" | "clouds" | "birds" | "sparks" | "launch"
 * - cast: [{ sprite, x (0..1), y (offset from ground), size, anim, flip? }]
 * - props: [{ icon, x (0..1), y (0..1), size, anim? }]
 * - heroX: 0..1 (where the player's hero walks/stands)
 */
export const STORY_SCENES = {
  // ==================== BIBLE ADVENTURES (12) ====================
  "adam-and-eve": [
    { bg: "space_moon", fx: "sunbeams", cast: [], props: [{ icon: "🌍", x: 0.52, y: 0.42, size: 54, anim: "float" }, { icon: "✨", x: 0.28, y: 0.25, size: 28, anim: "float" }, { icon: "☀️", x: 0.78, y: 0.24, size: 42, anim: "float" }], heroX: 0.22 },
    { bg: "garden_eden", fx: "birds", cast: [{ sprite: S.lion, x: 0.74, size: 82, anim: "nod" }], props: [{ icon: "🍎", x: 0.44, y: 0.36, size: 28, anim: "float" }, { icon: "🦋", x: 0.60, y: 0.28, size: 26, anim: "fly" }], heroX: 0.26 },
    { bg: "sunrise_tomb", fx: "sunbeams", cast: [{ sprite: S.shepherd, x: 0.66, size: 82, anim: "nod" }], props: [{ icon: "🌈", x: 0.78, y: 0.24, size: 44, anim: "float" }, { icon: "❤️", x: 0.50, y: 0.34, size: 28, anim: "float" }], heroX: 0.30 }
  ],
  "noahs-ark": [
    { bg: "frontier_town", fx: "clouds", cast: [{ sprite: S.shepherd, x: 0.36, size: 82, anim: "nod" }, { sprite: S.ship, x: 0.72, size: 120, anim: "idle" }], props: [{ icon: "🔨", x: 0.48, y: 0.56, size: 28, anim: "bob" }], heroX: 0.18 },
    { bg: "ocean_voyage", fx: "rain", cast: [{ sprite: S.ship, x: 0.56, y: 12, size: 132, anim: "bob" }, { sprite: S.lion, x: 0.78, size: 70, anim: "nod" }], props: [{ icon: "🐘", x: 0.34, y: 0.74, size: 32, anim: "bob" }, { icon: "🦒", x: 0.26, y: 0.72, size: 34, anim: "bob" }], heroX: 0.16 },
    { bg: "ocean_voyage", fx: "rainbow", cast: [{ sprite: S.ship, x: 0.62, y: 10, size: 124, anim: "bob" }, { sprite: S.shepherd, x: 0.34, size: 78, anim: "nod" }], props: [{ icon: "🕊️", x: 0.52, y: 0.26, size: 34, anim: "fly" }, { icon: "🌿", x: 0.55, y: 0.30, size: 20, anim: "fly" }], heroX: 0.18 }
  ],
  "josephs-coat": [
    { bg: "egypt_desert", fx: "sunbeams", cast: [{ sprite: S.shepherd, x: 0.58, size: 84, anim: "nod" }], props: [{ icon: "🧥", x: 0.70, y: 0.52, size: 36, anim: "float" }, { icon: "🌟", x: 0.45, y: 0.24, size: 28, anim: "float" }], heroX: 0.26 },
    { bg: "persian_palace", fx: "torch", cast: [{ sprite: S.royal_king, x: 0.68, size: 86, anim: "nod" }, { sprite: S.shepherd, x: 0.44, size: 82, anim: "idle" }], props: [{ icon: "🌾", x: 0.82, y: 0.68, size: 34, anim: "bob" }], heroX: 0.22 },
    { bg: "persian_palace", fx: "sunbeams", cast: [{ sprite: S.royal_king, x: 0.62, size: 86, anim: "nod" }, { sprite: S.shepherd, x: 0.46, size: 82, anim: "nod" }], props: [{ icon: "❤️", x: 0.54, y: 0.30, size: 32, anim: "float" }, { icon: "🍞", x: 0.80, y: 0.72, size: 30, anim: "bob" }], heroX: 0.24 }
  ],
  "david-goliath": [
    { bg: "sunrise_tomb", fx: "clouds", cast: [{ sprite: S.shepherd, x: 0.38, size: 78, anim: "idle" }, { sprite: S.green_knight, x: 0.74, size: 112, anim: "nod" }], props: [{ icon: "🛡️", x: 0.64, y: 0.62, size: 32, anim: "bob" }], heroX: 0.20 },
    { bg: "garden_eden", fx: "birds", cast: [{ sprite: S.shepherd, x: 0.54, size: 84, anim: "nod" }], props: [{ icon: "🪨", x: 0.66, y: 0.76, size: 26, anim: "bob" }, { icon: "🪨", x: 0.72, y: 0.78, size: 24, anim: "bob" }, { icon: "💧", x: 0.78, y: 0.74, size: 24, anim: "float" }], heroX: 0.26 },
    { bg: "sunrise_tomb", fx: "sunbeams", cast: [{ sprite: S.shepherd, x: 0.54, size: 86, anim: "bob" }], props: [{ icon: "⭐", x: 0.54, y: 0.26, size: 36, anim: "float" }, { icon: "🏆", x: 0.74, y: 0.68, size: 34, anim: "float" }], heroX: 0.28 }
  ],
  "daniel-lions": [
    { bg: "persian_palace", fx: "torch", cast: [{ sprite: S.royal_king, x: 0.70, size: 86, anim: "nod" }, { sprite: S.shepherd, x: 0.44, size: 82, anim: "idle" }], props: [{ icon: "📜", x: 0.58, y: 0.48, size: 30, anim: "float" }], heroX: 0.22 },
    { bg: "bethlehem_night", fx: "stars", cast: [{ sprite: S.shepherd, x: 0.46, size: 82, anim: "idle" }, { sprite: S.lion, x: 0.68, size: 86, anim: "nod" }, { sprite: S.lion, x: 0.82, size: 78, anim: "nod" }], props: [{ icon: "✨", x: 0.56, y: 0.30, size: 30, anim: "float" }], heroX: 0.22 },
    { bg: "sunrise_tomb", fx: "sunbeams", cast: [{ sprite: S.shepherd, x: 0.46, size: 84, anim: "bob" }, { sprite: S.lion, x: 0.66, size: 84, anim: "nod" }, { sprite: S.royal_king, x: 0.82, size: 84, anim: "nod" }], props: [{ icon: "😇", x: 0.56, y: 0.24, size: 34, anim: "float" }], heroX: 0.22 }
  ],
  "jonah-fish": [
    { bg: "ocean_voyage", fx: "clouds", cast: [{ sprite: S.ship, x: 0.64, y: 12, size: 126, anim: "bob" }, { sprite: S.shepherd, x: 0.36, size: 78, anim: "idle" }], props: [{ icon: "🧭", x: 0.82, y: 0.30, size: 30, anim: "float" }], heroX: 0.18 },
    { bg: "ocean_voyage", fx: "rain", cast: [{ sprite: S.ship, x: 0.36, y: 14, size: 110, anim: "bob" }], props: [{ icon: "🐋", x: 0.68, y: 0.64, size: 64, anim: "bob" }, { icon: "💦", x: 0.68, y: 0.38, size: 28, anim: "float" }], heroX: 0.16 },
    { bg: "egypt_desert", fx: "sunbeams", cast: [{ sprite: S.shepherd, x: 0.56, size: 84, anim: "bob" }], props: [{ icon: "🐋", x: 0.82, y: 0.72, size: 42, anim: "bob" }, { icon: "❤️", x: 0.56, y: 0.26, size: 30, anim: "float" }], heroX: 0.26 }
  ],
  "queen-esther": [
    { bg: "persian_palace", fx: "sunbeams", cast: [{ sprite: S.royal_king, x: 0.68, size: 86, anim: "nod" }], props: [{ icon: "👑", x: 0.52, y: 0.34, size: 36, anim: "float" }, { icon: "✨", x: 0.44, y: 0.26, size: 24, anim: "float" }], heroX: 0.28 },
    { bg: "persian_palace", fx: "torch", cast: [{ sprite: S.shepherd, x: 0.56, size: 82, anim: "nod" }], props: [{ icon: "📜", x: 0.70, y: 0.52, size: 32, anim: "float" }, { icon: "⭐", x: 0.56, y: 0.24, size: 28, anim: "float" }], heroX: 0.28 },
    { bg: "persian_palace", fx: "sunbeams", cast: [{ sprite: S.royal_king, x: 0.66, size: 88, anim: "nod" }], props: [{ icon: "🍽️", x: 0.48, y: 0.74, size: 32, anim: "idle" }, { icon: "🎉", x: 0.78, y: 0.30, size: 34, anim: "float" }], heroX: 0.26 }
  ],
  "birth-of-jesus": [
    { bg: "bethlehem_night", fx: "stars", cast: [{ sprite: S.shepherd, x: 0.56, size: 80, anim: "walk" }], props: [{ icon: "🌟", x: 0.66, y: 0.20, size: 42, anim: "float" }, { icon: "🫏", x: 0.72, y: 0.72, size: 34, anim: "bob" }], heroX: 0.24 },
    { bg: "bethlehem_night", fx: "stars", cast: [{ sprite: S.shepherd, x: 0.44, size: 80, anim: "nod" }], props: [{ icon: "🌟", x: 0.54, y: 0.18, size: 44, anim: "float" }, { icon: "👶", x: 0.62, y: 0.74, size: 34, anim: "bob" }, { icon: "😇", x: 0.76, y: 0.28, size: 36, anim: "float" }], heroX: 0.22 },
    { bg: "bethlehem_night", fx: "stars", cast: [{ sprite: S.shepherd, x: 0.42, size: 78, anim: "nod" }, { sprite: S.royal_king, x: 0.72, size: 84, anim: "nod" }], props: [{ icon: "🌟", x: 0.56, y: 0.18, size: 46, anim: "float" }, { icon: "🎁", x: 0.60, y: 0.76, size: 30, anim: "bob" }], heroX: 0.20 }
  ],
  "miracles-of-jesus": [
    { bg: "garden_eden", fx: "clouds", cast: [{ sprite: S.shepherd, x: 0.58, size: 84, anim: "nod" }], props: [{ icon: "🍞", x: 0.42, y: 0.72, size: 32, anim: "bob" }, { icon: "🐟", x: 0.74, y: 0.72, size: 32, anim: "bob" }], heroX: 0.22 },
    { bg: "garden_eden", fx: "sunbeams", cast: [{ sprite: S.shepherd, x: 0.54, size: 86, anim: "bob" }], props: [{ icon: "🧺", x: 0.38, y: 0.74, size: 32, anim: "bob" }, { icon: "🧺", x: 0.70, y: 0.74, size: 32, anim: "bob" }, { icon: "✨", x: 0.54, y: 0.26, size: 32, anim: "float" }], heroX: 0.20 },
    { bg: "ocean_voyage", fx: "rainbow", cast: [{ sprite: S.ship, x: 0.58, y: 12, size: 128, anim: "bob" }], props: [{ icon: "✨", x: 0.58, y: 0.24, size: 36, anim: "float" }], heroX: 0.20 }
  ],
  "resurrection-salvation": [
    { bg: "sunrise_tomb", fx: "clouds", cast: [{ sprite: S.shepherd, x: 0.62, size: 82, anim: "idle" }], props: [{ icon: "✝️", x: 0.48, y: 0.42, size: 42, anim: "float" }, { icon: "❤️", x: 0.76, y: 0.30, size: 32, anim: "float" }], heroX: 0.24 },
    { bg: "sunrise_tomb", fx: "sunbeams", cast: [], props: [{ icon: "🪨", x: 0.72, y: 0.72, size: 42, anim: "idle" }, { icon: "✨", x: 0.54, y: 0.38, size: 40, anim: "float" }, { icon: "🌸", x: 0.38, y: 0.76, size: 28, anim: "bob" }], heroX: 0.26 },
    { bg: "sunrise_tomb", fx: "sunbeams", cast: [{ sprite: S.shepherd, x: 0.62, size: 86, anim: "bob" }], props: [{ icon: "😇", x: 0.46, y: 0.28, size: 38, anim: "float" }, { icon: "🌅", x: 0.78, y: 0.26, size: 38, anim: "float" }], heroX: 0.28 }
  ],
  "adventures-of-paul": [
    { bg: "egypt_desert", fx: "sunbeams", cast: [{ sprite: S.shepherd, x: 0.58, size: 84, anim: "nod" }], props: [{ icon: "✨", x: 0.58, y: 0.22, size: 44, anim: "float" }], heroX: 0.26 },
    { bg: "bethlehem_night", fx: "stars", cast: [{ sprite: S.shepherd, x: 0.56, size: 84, anim: "bob" }], props: [{ icon: "🎵", x: 0.46, y: 0.30, size: 30, anim: "float" }, { icon: "🎶", x: 0.68, y: 0.26, size: 30, anim: "float" }], heroX: 0.24 },
    { bg: "ocean_voyage", fx: "clouds", cast: [{ sprite: S.ship, x: 0.64, y: 12, size: 126, anim: "bob" }], props: [{ icon: "✉️", x: 0.40, y: 0.34, size: 34, anim: "float" }, { icon: "📜", x: 0.82, y: 0.34, size: 32, anim: "float" }], heroX: 0.20 }
  ],
  "good-samaritan": [
    { bg: "egypt_desert", fx: "clouds", cast: [{ sprite: S.shepherd, x: 0.62, size: 82, anim: "idle" }], props: [{ icon: "🪨", x: 0.76, y: 0.76, size: 30, anim: "idle" }], heroX: 0.26 },
    { bg: "egypt_desert", fx: "sunbeams", cast: [{ sprite: S.shepherd, x: 0.56, size: 84, anim: "walk" }], props: [{ icon: "❤️", x: 0.56, y: 0.28, size: 34, anim: "float" }], heroX: 0.24 },
    { bg: "sunrise_tomb", fx: "sunbeams", cast: [{ sprite: S.shepherd, x: 0.56, size: 84, anim: "nod" }], props: [{ icon: "🫏", x: 0.72, y: 0.72, size: 38, anim: "bob" }, { icon: "🤝", x: 0.42, y: 0.30, size: 34, anim: "float" }], heroX: 0.24 }
  ],

  // ==================== CLASSIC LEGENDS (6) ====================
  "king-arthur": [
    { bg: "camelot_castle", fx: "sunbeams", cast: [{ sprite: S.sword_stone, x: 0.58, size: 92, anim: "idle" }], props: [{ icon: "✨", x: 0.58, y: 0.30, size: 30, anim: "float" }], heroX: 0.26 },
    { bg: "camelot_castle", fx: "sparks", cast: [{ sprite: S.sword_stone, x: 0.52, size: 92, anim: "bob" }, { sprite: S.royal_king, x: 0.74, size: 84, anim: "nod" }], props: [{ icon: "✨", x: 0.52, y: 0.26, size: 34, anim: "float" }], heroX: 0.26 },
    { bg: "persian_palace", fx: "torch", cast: [{ sprite: S.royal_king, x: 0.54, size: 88, anim: "nod" }, { sprite: S.green_knight, x: 0.76, size: 84, anim: "nod" }], props: [{ icon: "👑", x: 0.54, y: 0.24, size: 32, anim: "float" }], heroX: 0.26 }
  ],
  "green-knight": [
    { bg: "persian_palace", fx: "torch", cast: [{ sprite: S.royal_king, x: 0.44, size: 84, anim: "nod" }, { sprite: S.green_knight, x: 0.72, size: 96, anim: "nod" }], props: [{ icon: "🎄", x: 0.86, y: 0.70, size: 36, anim: "idle" }], heroX: 0.20 },
    { bg: "snowy_forest", fx: "snow", cast: [{ sprite: S.green_knight, x: 0.74, size: 90, anim: "idle" }], props: [{ icon: "🛡️", x: 0.48, y: 0.64, size: 30, anim: "bob" }], heroX: 0.28 },
    { bg: "snowy_forest", fx: "snow", cast: [{ sprite: S.green_knight, x: 0.64, size: 94, anim: "bob" }], props: [{ icon: "⭐", x: 0.50, y: 0.26, size: 34, anim: "float" }, { icon: "🤝", x: 0.78, y: 0.34, size: 32, anim: "float" }], heroX: 0.30 }
  ],
  "robin-hood": [
    { bg: "garden_eden", fx: "birds", cast: [{ sprite: S.green_knight, x: 0.62, size: 84, anim: "nod" }], props: [{ icon: "🏹", x: 0.46, y: 0.54, size: 34, anim: "bob" }], heroX: 0.26 },
    { bg: "camelot_castle", fx: "clouds", cast: [{ sprite: S.green_knight, x: 0.46, size: 84, anim: "idle" }], props: [{ icon: "🎯", x: 0.78, y: 0.58, size: 42, anim: "idle" }, { icon: "🏹", x: 0.62, y: 0.54, size: 30, anim: "fly" }], heroX: 0.22 },
    { bg: "garden_eden", fx: "sunbeams", cast: [{ sprite: S.green_knight, x: 0.62, size: 86, anim: "bob" }], props: [{ icon: "💰", x: 0.48, y: 0.74, size: 30, anim: "bob" }, { icon: "🍞", x: 0.76, y: 0.74, size: 30, anim: "bob" }], heroX: 0.26 }
  ],
  "st-george": [
    { bg: "camelot_castle", fx: "sparks", cast: [{ sprite: S.dragon, x: 0.72, size: 98, anim: "bob" }], props: [{ icon: "🔥", x: 0.56, y: 0.60, size: 34, anim: "float" }, { icon: "💧", x: 0.40, y: 0.76, size: 28, anim: "bob" }], heroX: 0.20 },
    { bg: "camelot_castle", fx: "clouds", cast: [{ sprite: S.green_knight, x: 0.44, size: 86, anim: "walk" }, { sprite: S.dragon, x: 0.74, size: 96, anim: "bob" }], props: [{ icon: "🛡️", x: 0.56, y: 0.56, size: 32, anim: "bob" }], heroX: 0.20 },
    { bg: "sunrise_tomb", fx: "sunbeams", cast: [{ sprite: S.green_knight, x: 0.58, size: 88, anim: "bob" }], props: [{ icon: "🎉", x: 0.74, y: 0.34, size: 36, anim: "float" }, { icon: "💧", x: 0.42, y: 0.76, size: 30, anim: "bob" }], heroX: 0.26 }
  ],
  "trojan-horse": [
    { bg: "ocean_voyage", fx: "clouds", cast: [{ sprite: S.ship, x: 0.38, y: 12, size: 118, anim: "bob" }, { sprite: S.ship, x: 0.74, y: 14, size: 110, anim: "bob" }], props: [{ icon: "🏰", x: 0.88, y: 0.58, size: 42, anim: "idle" }], heroX: 0.16 },
    { bg: "camelot_castle", fx: "clouds", cast: [{ sprite: S.trojan_horse, x: 0.62, size: 118, anim: "bob" }], props: [{ icon: "🔨", x: 0.42, y: 0.58, size: 30, anim: "bob" }], heroX: 0.22 },
    { bg: "camelot_castle", fx: "stars", cast: [{ sprite: S.trojan_horse, x: 0.64, size: 118, anim: "idle" }], props: [{ icon: "✨", x: 0.48, y: 0.30, size: 32, anim: "float" }], heroX: 0.26 }
  ],
  "john-henry": [
    { bg: "frontier_town", fx: "sparks", cast: [{ sprite: S.shepherd, x: 0.60, size: 86, anim: "bob" }], props: [{ icon: "🔨", x: 0.48, y: 0.54, size: 34, anim: "bob" }, { icon: "🚂", x: 0.82, y: 0.70, size: 42, anim: "bob" }], heroX: 0.24 },
    { bg: "frontier_town", fx: "sparks", cast: [{ sprite: S.shepherd, x: 0.52, size: 88, anim: "bob" }], props: [{ icon: "⚙️", x: 0.74, y: 0.66, size: 40, anim: "bob" }, { icon: "💨", x: 0.78, y: 0.44, size: 30, anim: "float" }], heroX: 0.22 },
    { bg: "frontier_town", fx: "sunbeams", cast: [{ sprite: S.shepherd, x: 0.56, size: 88, anim: "bob" }], props: [{ icon: "🏆", x: 0.72, y: 0.64, size: 38, anim: "float" }, { icon: "⭐", x: 0.56, y: 0.24, size: 34, anim: "float" }], heroX: 0.24 }
  ],

  // ==================== AMERICAN HISTORY (6) ====================
  "mayflower": [
    { bg: "ocean_voyage", fx: "rain", cast: [{ sprite: S.ship, x: 0.60, y: 12, size: 132, anim: "bob" }], props: [{ icon: "🧭", x: 0.82, y: 0.26, size: 30, anim: "float" }], heroX: 0.20 },
    { bg: "ocean_voyage", fx: "clouds", cast: [{ sprite: S.ship, x: 0.66, y: 12, size: 124, anim: "bob" }], props: [{ icon: "📜", x: 0.42, y: 0.40, size: 36, anim: "float" }, { icon: "🪶", x: 0.46, y: 0.36, size: 26, anim: "float" }], heroX: 0.22 },
    { bg: "frontier_town", fx: "sunbeams", cast: [{ sprite: S.shepherd, x: 0.64, size: 84, anim: "nod" }], props: [{ icon: "🌽", x: 0.46, y: 0.74, size: 32, anim: "bob" }, { icon: "🦃", x: 0.78, y: 0.74, size: 34, anim: "bob" }], heroX: 0.26 }
  ],
  "paul-revere": [
    { bg: "bethlehem_night", fx: "stars", cast: [{ sprite: S.shepherd, x: 0.54, size: 82, anim: "idle" }], props: [{ icon: "🏮", x: 0.72, y: 0.28, size: 34, anim: "float" }, { icon: "⛪", x: 0.72, y: 0.58, size: 40, anim: "idle" }], heroX: 0.24 },
    { bg: "bethlehem_night", fx: "stars", cast: [], props: [{ icon: "🏮", x: 0.66, y: 0.24, size: 34, anim: "float" }, { icon: "🏮", x: 0.73, y: 0.24, size: 34, anim: "float" }, { icon: "🐎", x: 0.52, y: 0.72, size: 46, anim: "bob" }], heroX: 0.24 },
    { bg: "frontier_town", fx: "sunbeams", cast: [{ sprite: S.shepherd, x: 0.62, size: 84, anim: "bob" }], props: [{ icon: "🔔", x: 0.78, y: 0.34, size: 36, anim: "bob" }, { icon: "🇺🇸", x: 0.44, y: 0.40, size: 36, anim: "float" }], heroX: 0.24 }
  ],
  "lewis-clark": [
    { bg: "frontier_town", fx: "clouds", cast: [{ sprite: S.shepherd, x: 0.58, size: 84, anim: "walk" }], props: [{ icon: "🧭", x: 0.74, y: 0.34, size: 34, anim: "float" }, { icon: "🗺️", x: 0.44, y: 0.38, size: 32, anim: "float" }], heroX: 0.24 },
    { bg: "snowy_forest", fx: "snow", cast: [{ sprite: S.shepherd, x: 0.62, size: 84, anim: "walk" }], props: [{ icon: "⛰️", x: 0.80, y: 0.50, size: 42, anim: "idle" }], heroX: 0.26 },
    { bg: "ocean_voyage", fx: "sunbeams", cast: [{ sprite: S.shepherd, x: 0.56, size: 84, anim: "bob" }], props: [{ icon: "🌊", x: 0.76, y: 0.76, size: 36, anim: "bob" }, { icon: "🎉", x: 0.56, y: 0.26, size: 34, anim: "float" }], heroX: 0.24 }
  ],
  "harriet-tubman": [
    { bg: "bethlehem_night", fx: "stars", cast: [{ sprite: S.shepherd, x: 0.58, size: 82, anim: "walk" }], props: [{ icon: "🌟", x: 0.66, y: 0.18, size: 42, anim: "float" }], heroX: 0.26 },
    { bg: "bethlehem_night", fx: "fireflies", cast: [{ sprite: S.shepherd, x: 0.60, size: 84, anim: "walk" }], props: [{ icon: "🏮", x: 0.76, y: 0.56, size: 34, anim: "float" }, { icon: "🌟", x: 0.50, y: 0.20, size: 36, anim: "float" }], heroX: 0.26 },
    { bg: "sunrise_tomb", fx: "sunbeams", cast: [{ sprite: S.shepherd, x: 0.60, size: 86, anim: "bob" }], props: [{ icon: "🕊️", x: 0.72, y: 0.28, size: 36, anim: "fly" }, { icon: "❤️", x: 0.46, y: 0.30, size: 32, anim: "float" }], heroX: 0.26 }
  ],
  "wright-brothers": [
    { bg: "vintage_workshop", fx: "glow", cast: [], props: [{ icon: "🚲", x: 0.54, y: 0.70, size: 44, anim: "bob" }, { icon: "📐", x: 0.72, y: 0.42, size: 34, anim: "float" }], heroX: 0.26 },
    { bg: "frontier_town", fx: "clouds", cast: [], props: [{ icon: "✈️", x: 0.62, y: 0.54, size: 46, anim: "bob" }, { icon: "💨", x: 0.46, y: 0.48, size: 30, anim: "float" }], heroX: 0.24 },
    { bg: "frontier_town", fx: "birds", cast: [], props: [{ icon: "✈️", x: 0.64, y: 0.28, size: 50, anim: "fly" }, { icon: "🎉", x: 0.44, y: 0.56, size: 34, anim: "float" }], heroX: 0.26 }
  ],
  "apollo-11": [
    { bg: "frontier_town", fx: "launch", cast: [{ sprite: S.apollo_lander, x: 0.64, y: -32, size: 96, anim: "float" }], props: [{ icon: "🚀", x: 0.46, y: 0.36, size: 52, anim: "float" }, { icon: "🔥", x: 0.46, y: 0.58, size: 34, anim: "bob" }], heroX: 0.20 },
    { bg: "space_moon", fx: "stars", cast: [{ sprite: S.apollo_lander, x: 0.62, y: -12, size: 112, anim: "float" }], props: [{ icon: "✨", x: 0.44, y: 0.28, size: 28, anim: "float" }], heroX: 0.24 },
    { bg: "space_moon", fx: "stars", cast: [{ sprite: S.apollo_lander, x: 0.68, size: 112, anim: "idle" }], props: [{ icon: "🇺🇸", x: 0.46, y: 0.66, size: 38, anim: "idle" }, { icon: "👨‍🚀", x: 0.38, y: 0.72, size: 40, anim: "bob" }], heroX: 0.20 }
  ],

  // ==================== WORLD HISTORY (6) ====================
  "egypt-pyramids": [
    { bg: "egypt_desert", fx: "sunbeams", cast: [{ sprite: S.royal_king, x: 0.64, size: 84, anim: "nod" }], props: [{ icon: "📜", x: 0.46, y: 0.46, size: 34, anim: "float" }, { icon: "🐪", x: 0.80, y: 0.74, size: 38, anim: "bob" }], heroX: 0.24 },
    { bg: "egypt_desert", fx: "clouds", cast: [{ sprite: S.shepherd, x: 0.58, size: 82, anim: "bob" }], props: [{ icon: "🧱", x: 0.74, y: 0.74, size: 34, anim: "idle" }, { icon: "📐", x: 0.44, y: 0.40, size: 32, anim: "float" }], heroX: 0.24 },
    { bg: "egypt_desert", fx: "sunbeams", cast: [{ sprite: S.lion, x: 0.68, size: 86, anim: "idle" }], props: [{ icon: "✨", x: 0.50, y: 0.26, size: 32, anim: "float" }], heroX: 0.26 }
  ],
  "great-wall": [
    { bg: "great_wall", fx: "clouds", cast: [{ sprite: S.dragon, x: 0.70, size: 88, anim: "bob" }], props: [], heroX: 0.26 },
    { bg: "great_wall", fx: "torch", cast: [{ sprite: S.green_knight, x: 0.64, size: 84, anim: "nod" }], props: [{ icon: "🔥", x: 0.78, y: 0.44, size: 34, anim: "float" }, { icon: "💨", x: 0.78, y: 0.26, size: 30, anim: "float" }], heroX: 0.26 },
    { bg: "great_wall", fx: "sunbeams", cast: [{ sprite: S.shepherd, x: 0.62, size: 84, anim: "nod" }], props: [{ icon: "🍚", x: 0.46, y: 0.72, size: 32, anim: "bob" }, { icon: "🧱", x: 0.76, y: 0.74, size: 32, anim: "idle" }], heroX: 0.24 }
  ],
  "viking-explorers": [
    { bg: "ocean_voyage", fx: "clouds", cast: [{ sprite: S.ship, x: 0.62, y: 12, size: 132, anim: "bob" }], props: [{ icon: "🛡️", x: 0.40, y: 0.66, size: 30, anim: "bob" }], heroX: 0.20 },
    { bg: "bethlehem_night", fx: "stars", cast: [{ sprite: S.ship, x: 0.62, y: 10, size: 126, anim: "bob" }], props: [{ icon: "🌟", x: 0.50, y: 0.20, size: 38, anim: "float" }, { icon: "🧭", x: 0.36, y: 0.34, size: 30, anim: "float" }], heroX: 0.20 },
    { bg: "garden_eden", fx: "sunbeams", cast: [{ sprite: S.ship, x: 0.74, y: 8, size: 112, anim: "bob" }, { sprite: S.green_knight, x: 0.46, size: 82, anim: "nod" }], props: [], heroX: 0.22 }
  ],
  "marco-polo": [
    { bg: "snowy_forest", fx: "snow", cast: [{ sprite: S.shepherd, x: 0.58, size: 84, anim: "walk" }], props: [{ icon: "🐫", x: 0.74, y: 0.72, size: 40, anim: "bob" }, { icon: "🗺️", x: 0.42, y: 0.36, size: 32, anim: "float" }], heroX: 0.24 },
    { bg: "great_wall", fx: "sunbeams", cast: [{ sprite: S.royal_king, x: 0.68, size: 86, anim: "nod" }], props: [{ icon: "🍜", x: 0.48, y: 0.72, size: 32, anim: "bob" }, { icon: "💵", x: 0.56, y: 0.34, size: 32, anim: "float" }], heroX: 0.24 },
    { bg: "vintage_workshop", fx: "glow", cast: [{ sprite: S.shepherd, x: 0.60, size: 84, anim: "nod" }], props: [{ icon: "📖", x: 0.46, y: 0.52, size: 38, anim: "float" }, { icon: "🌍", x: 0.78, y: 0.36, size: 36, anim: "float" }], heroX: 0.24 }
  ],
  "leonardo-da-vinci": [
    { bg: "vintage_workshop", fx: "glow", cast: [{ sprite: S.shepherd, x: 0.62, size: 84, anim: "nod" }], props: [{ icon: "📓", x: 0.46, y: 0.54, size: 36, anim: "float" }, { icon: "🪶", x: 0.76, y: 0.40, size: 30, anim: "float" }], heroX: 0.24 },
    { bg: "vintage_workshop", fx: "sparks", cast: [], props: [{ icon: "🖼️", x: 0.48, y: 0.44, size: 44, anim: "idle" }, { icon: "🪂", x: 0.72, y: 0.32, size: 40, anim: "float" }], heroX: 0.24 },
    { bg: "garden_eden", fx: "birds", cast: [{ sprite: S.shepherd, x: 0.60, size: 84, anim: "nod" }], props: [{ icon: "🐦", x: 0.48, y: 0.26, size: 32, anim: "fly" }, { icon: "💡", x: 0.74, y: 0.30, size: 34, anim: "float" }], heroX: 0.24 }
  ],
  "marie-curie": [
    { bg: "vintage_workshop", fx: "glow", cast: [], props: [{ icon: "📚", x: 0.52, y: 0.68, size: 40, anim: "idle" }, { icon: "🔬", x: 0.72, y: 0.66, size: 42, anim: "bob" }], heroX: 0.26 },
    { bg: "vintage_workshop", fx: "glow", cast: [], props: [{ icon: "🧪", x: 0.54, y: 0.60, size: 42, anim: "float" }, { icon: "✨", x: 0.54, y: 0.36, size: 34, anim: "float" }, { icon: "⚛️", x: 0.74, y: 0.40, size: 38, anim: "float" }], heroX: 0.26 },
    { bg: "frontier_town", fx: "sunbeams", cast: [], props: [{ icon: "🏅", x: 0.50, y: 0.34, size: 38, anim: "float" }, { icon: "🏅", x: 0.58, y: 0.34, size: 38, anim: "float" }, { icon: "🚑", x: 0.74, y: 0.72, size: 44, anim: "bob" }], heroX: 0.24 }
  ]
};

export function getChapterScene(storyId, pageIdx, totalPages = 3) {
  const list = STORY_SCENES[storyId];
  if (list && list.length > 0) {
    const safeTotal = Math.max(1, Number(totalPages) || list.length);
    const actIdx = safeTotal <= list.length
      ? Math.min(Math.max(0, pageIdx), list.length - 1)
      : Math.min(list.length - 1, Math.floor((Math.max(0, pageIdx) / safeTotal) * list.length));
    const base = list[actIdx];
    // Gently advance hero position across chapters within each act so every chapter feels alive
    const frac = safeTotal > 1 ? Math.max(0, Math.min(1, pageIdx / (safeTotal - 1))) : 0;
    const heroX = Math.max(0.14, Math.min(0.42, (base.heroX ?? 0.24) + (frac - 0.5) * 0.08));
    return { ...base, heroX };
  }
  return { bg: "garden_eden", fx: "clouds", cast: [], props: [], heroX: 0.28 };
}
