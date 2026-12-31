/**
 * 8-Bit Story Quests — 30 Illustrated Storybooks across 4 Shelves (Ages 6-10)
 */

export const SHELVES = [
  { id: "bible", name: "Bible Adventures", icon: "📖", color: "#2563eb", bg: "#dbeafe" },
  { id: "legends", name: "Classic Legends", icon: "⚔️", color: "#7c3aed", bg: "#f3e8ff" },
  { id: "us_history", name: "American History", icon: "🦅", color: "#dc2626", bg: "#fee2e2" },
  { id: "world_history", name: "World History", icon: "🌍", color: "#059669", bg: "#d1fae5" }
];

export const STORIES = [
  // ==================== BIBLE ADVENTURES (12) ====================
  {
    id: "adam-and-eve", shelf: "bible", title: "Creation & Adam and Eve", badge: "🌿 Garden Keeper", icon: "🌳", scene: "garden",
    pages: [
      { heading: "A Brand-New World", text: "In the beginning, God spoke and filled the dark universe with dazzling light! He shaped sparkling oceans, tall mountains, twinkling stars, and playful animals of every kind." },
      { heading: "The Garden of Eden", text: "God planted a lush garden called Eden, full of rivers and sweet fruit trees. Then He created the first people, Adam and Eve, to care for the garden and walk in friendship with Him." },
      { heading: "A Hard Choice & A Promise", text: "God gave them one rule: do not eat from one special tree. When a tricky serpent tempted them, they disobeyed and had to leave Eden—yet God still loved them and promised a Savior would one day make everything right." }
    ],
    quiz: [
      { q: "What was the name of the beautiful garden where Adam and Eve lived?", a: "Eden", wrong: ["Babylon", "Egypt", "Camelot"] },
      { q: "Even after Adam and Eve disobeyed, what did God promise?", a: "He still loved them and promised a Savior", wrong: ["He forgot about Earth", "He turned off the sun", "He took away all trees"] }
    ]
  },
  {
    id: "noahs-ark", shelf: "bible", title: "Noah's Ark", badge: "🌈 Rainbow Builder", icon: "⛵", scene: "sea",
    pages: [
      { heading: "A Giant Wooden Boat", text: "Long ago, God asked faithful Noah to build an enormous wooden ark—even though not a single drop of rain had started falling yet! Noah obeyed and hammered plank after plank." },
      { heading: "Two by Two", text: "Soon, elephants, giraffes, lions, turtles, and colorful birds marched into the ark two by two! When the rain poured for forty days and nights, everyone inside stayed safe and dry." },
      { heading: "The Rainbow Promise", text: "After the waters went down, a dove brought back a fresh green olive leaf. God painted a bright rainbow across the sky as His promise of love and care." }
    ],
    quiz: [
      { q: "How many days and nights did it rain during Noah's flood?", a: "40 days and nights", wrong: ["3 days", "100 days", "7 days"] },
      { q: "What colorful sign did God put in the sky as His promise?", a: "A rainbow", wrong: ["A comet", "A volcano", "A snowstorm"] }
    ]
  },
  {
    id: "josephs-coat", shelf: "bible", title: "Joseph's Colorful Coat", badge: "🧥 Dream Forgiver", icon: "🎨", scene: "desert",
    pages: [
      { heading: "A Coat of Many Colors", text: "Jacob gave his son Joseph a gorgeous, richly colored coat. Joseph also had special dreams from God, which made his older brothers jealous." },
      { heading: "From Prison to Palace", text: "Joseph's brothers sent him far away to Egypt. Even through unfair hard times, Joseph trusted God—and God gave him wisdom to explain Pharaoh's dreams and save Egypt from a seven-year famine!" },
      { heading: "Choosing Forgiveness", text: "When Joseph's brothers came to Egypt looking for food, Joseph didn't get even. He hugged them with tears of joy, showing that God can turn bad things into something good." }
    ],
    quiz: [
      { q: "How did Joseph help Pharaoh and the people of Egypt?", a: "He explained Pharaoh's dreams and stored grain for a famine", wrong: ["He built a spaceship", "He dug a gold mine", "He sailed to Rome"] },
      { q: "How did Joseph treat his brothers when they came to Egypt?", a: "He forgave them and shared food", wrong: ["He chased them away", "He hid all the grain", "He ignored them"] }
    ]
  },
  {
    id: "david-goliath", shelf: "bible", title: "David & Goliath", badge: "🪨 Brave Shepherd", icon: "🛡️", scene: "meadow",
    pages: [
      { heading: "A Giant Challenge", text: "A towering warrior named Goliath shouted challenges at Israel's army every morning. Everyone shook in their sandals—except a young shepherd boy named David." },
      { heading: "Five Smooth Stones", text: "King Saul's heavy armor was way too big for David. Instead, David picked up his shepherd's staff, his leather sling, and five smooth stones from a clear stream, trusting God to be with him." },
      { heading: "Courage Beats Size", text: "With one steady swing of his sling, David's stone struck Goliath right on the forehead, and the giant tumbled down! David proved that courage and faith matter far more than being the biggest." }
    ],
    quiz: [
      { q: "What was David's job before he faced Goliath?", a: "A shepherd", wrong: ["A sailor", "A baker", "A blacksmith"] },
      { q: "What did David use instead of heavy armor?", a: "A sling, five smooth stones, and trust in God", wrong: ["A catapult", "A magic wand", "A chariot"] }
    ]
  },
  {
    id: "daniel-lions", shelf: "bible", title: "Daniel in the Lions' Den", badge: "🦁 Faithful Friend", icon: "🦁", scene: "castle",
    pages: [
      { heading: "Praying Three Times a Day", text: "Daniel was an honest, wise helper to King Darius. Some jealous officials tricked the king into making a law that nobody could pray to anyone except the king for thirty days." },
      { heading: "Into the Den", text: "Daniel kept praying to God by his open window anyway, because he loved God most of all. Sadly, the king had to follow his own law and put Daniel into a den of hungry lions." },
      { heading: "Shutting the Lions' Mouths", text: "All night long, God sent an angel to keep the lions calm and gentle like sleepy kittens! At sunrise, Daniel walked out without a single scratch, and King Darius praised God." }
    ],
    quiz: [
      { q: "Why was Daniel put into the lions' den?", a: "He kept praying to God even when a bad law forbade it", wrong: ["He stole the king's crown", "He broke a statue", "He lost a race"] },
      { q: "Who kept Daniel safe from the lions all night?", a: "God sent an angel to shut the lions' mouths", wrong: ["A friendly mouse", "A secret tunnel", "A loud trumpet"] }
    ]
  },
  {
    id: "jonah-fish", shelf: "bible", title: "Jonah & the Big Fish", badge: "🐋 Second-Chance Sailor", icon: "🐋", scene: "sea",
    pages: [
      { heading: "Running the Wrong Way", text: "God asked Jonah to bring a message of kindness and warning to the city of Nineveh. Jonah didn't want to go, so he hopped on a ship sailing in the exact opposite direction!" },
      { heading: "Inside the Big Fish", text: "A wild storm tossed the ship! When Jonah went overboard to save the sailors, God sent a gigantic fish to swallow Jonah safely. For three days inside the fish's belly, Jonah prayed and said he was sorry." },
      { heading: "A City Listens", text: "The big fish spit Jonah right onto dry land! This time Jonah obeyed, went to Nineveh, and the whole city listened and turned back to God." }
    ],
    quiz: [
      { q: "How long was Jonah inside the belly of the big fish?", a: "Three days and three nights", wrong: ["One hour", "Two months", "Ten weeks"] },
      { q: "What did Jonah do after the big fish put him back on land?", a: "He obeyed God and went to Nineveh", wrong: ["He built a castle", "He climbed a mountain", "He sailed away again"] }
    ]
  },
  {
    id: "queen-esther", shelf: "bible", title: "Queen Esther", badge: "👑 Courageous Queen", icon: "👑", scene: "castle",
    pages: [
      { heading: "A Kind New Queen", text: "Esther was a brave, kind young woman raised by her cousin Mordecai. When King Xerxes looked for a new queen, he chose Esther—not knowing she was part of the Jewish people." },
      { heading: "For Such a Time as This", text: "A wicked official named Haman made a terrible plan to harm Esther's people. Mordecai reminded Esther that perhaps she had become queen 'for such a time as this' to speak up!" },
      { heading: "Bravery Saves a Nation", text: "Even though visiting the king uninvited was risky, Esther prayed, fasted, and invited the king to a banquet. There she courageously told the truth, and the king protected Esther's people!" }
    ],
    quiz: [
      { q: "Who encouraged Esther with the words 'for such a time as this'?", a: "Her cousin Mordecai", wrong: ["King Saul", "Jonah", "Goliath"] },
      { q: "How did Queen Esther help save her people?", a: "She prayed and bravely spoke the truth to the king", wrong: ["She hid in a cave", "She sailed across the sea", "She built a wall"] }
    ]
  },
  {
    id: "birth-of-jesus", shelf: "bible", title: "The Birth of Jesus", badge: "⭐ Star of Bethlehem", icon: "🌟", scene: "night",
    pages: [
      { heading: "Journey to Bethlehem", text: "An angel told Mary that she would have a very special baby—God's own Son, named Jesus! Mary and Joseph traveled to the little town of Bethlehem, where every inn was completely full." },
      { heading: "A Cozy Manger", text: "That night, baby Jesus was born in a humble stable and laid gently in a manger filled with soft hay. Suddenly, the dark hills lit up with singing angels announcing good news of great joy!" },
      { heading: "Shepherds & Wise Men", text: "Excited shepherds hurried to visit baby Jesus, and wise men from far away followed a brilliant star in the sky, bringing gifts of gold, frankincense, and myrrh to honor the newborn King." }
    ],
    quiz: [
      { q: "In what town was baby Jesus born?", a: "Bethlehem", wrong: ["Rome", "Athens", "London"] },
      { q: "What guided the Wise Men from far away to find Jesus?", a: "A bright star in the sky", wrong: ["A treasure map", "A compass", "A singing bird"] }
    ]
  },
  {
    id: "miracles-of-jesus", shelf: "bible", title: "Miracles of Jesus", badge: "🍞 Five Loaves & Two Fish", icon: "✨", scene: "sea",
    pages: [
      { heading: "A Picnic for 5,000!", text: "Crowds of more than five thousand hungry people gathered on a grassy hillside to hear Jesus teach. One generous boy shared his lunch: just five small loaves of bread and two little fish." },
      { heading: "More Than Enough", text: "Jesus thanked God for the food and began passing it out. Amazingly, the bread and fish kept multiplying until every single person was full—with twelve whole baskets left over!" },
      { heading: "Calming the Storm", text: "Another night on the Sea of Galilee, giant waves rocked the disciples' boat. Jesus stood up and said, 'Peace! Be still!' Instantly, the howling wind stopped and the sea became smooth as glass." }
    ],
    quiz: [
      { q: "What did the boy share to help feed over 5,000 people?", a: "Five loaves of bread and two fish", wrong: ["Ten apples", "Three pizzas", "A sack of oats"] },
      { q: "What happened when Jesus said 'Peace! Be still!' to the storm?", a: "The wind stopped and the waves became calm", wrong: ["It started snowing", "The boat flew away", "Fish jumped into the clouds"] }
    ]
  },
  {
    id: "resurrection-salvation", shelf: "bible", title: "Easter: Resurrection & Salvation", badge: "🌅 Empty Tomb Hero", icon: "🌅", scene: "meadow",
    pages: [
      { heading: "The Greatest Love", text: "Jesus loved people so deeply that He came to rescue the world from sin and sadness. Even though Jesus had never done anything wrong, He willingly gave His life on a wooden cross out of pure love for us." },
      { heading: "Sunday Morning Surprise!", text: "Friends laid Jesus' body in a stone tomb sealed with a huge boulder. Three days later, on Easter Sunday morning, the giant stone was rolled away and the tomb was EMPTY!" },
      { heading: "Alive Forever & Salvation", text: "An angel announced, 'He is not here—He has risen!' Jesus appeared to His joyful friends, showing that His love is stronger than death. Because of Jesus, anyone who trusts in Him receives forgiveness, salvation, and forever friendship with God!" }
    ],
    quiz: [
      { q: "What did Jesus' friends discover on the third day (Easter Sunday)?", a: "The stone was rolled away and the tomb was empty—Jesus was alive!", wrong: ["The tomb was locked forever", "It was covered in snow", "Everyone was asleep"] },
      { q: "What gift does Jesus offer to everyone who trusts in Him?", a: "Forgiveness, salvation, and forever friendship with God", wrong: ["A golden chariot", "A castle in Egypt", "A giant ship"] }
    ]
  },
  {
    id: "adventures-of-paul", shelf: "bible", title: "The Adventures of Paul", badge: "✉️ Joyful Messenger", icon: "⛵", scene: "sea",
    pages: [
      { heading: "A Bright Light on the Road", text: "A man named Saul used to argue against Jesus' followers—until a dazzling light from heaven stopped him on the road to Damascus! After meeting Jesus, Saul's heart changed completely, and he became known as Paul." },
      { heading: "Singing in Prison", text: "Paul traveled thousands of miles sharing the good news of Jesus! Once, when Paul and his friend Silas were unfairly locked in prison, they didn't grumble—they sang joyful songs to God at midnight, and an earthquake swung the doors open!" },
      { heading: "Letters That Still Shine", text: "Even after shipwrecks and storms, Paul wrote encouraging letters to churches across the Mediterranean—letters full of love, joy, and kindness that people still read in the Bible today." }
    ],
    quiz: [
      { q: "What did Paul and Silas do at midnight while locked in prison?", a: "They prayed and sang joyful songs to God", wrong: ["They dug a tunnel with spoons", "They yelled at the guards", "They went to sleep immediately"] },
      { q: "How did Paul encourage faraway churches?", a: "By traveling and writing letters full of hope and love", wrong: ["By sending carrier pigeons", "By building statues", "By lighting bonfires"] }
    ]
  },
  {
    id: "good-samaritan", shelf: "bible", title: "The Good Samaritan", badge: "❤️ Kind Neighbor", icon: "🤝", scene: "desert",
    pages: [
      { heading: "A Traveler in Trouble", text: "Jesus told a story about a traveler walking down a rocky road to Jericho who was robbed and left hurt by the side of the path." },
      { heading: "Who Will Stop?", text: "Two busy people walked past on the far side of the road without stopping. Then came a Samaritan—someone from a different town—who felt deep kindness the moment he saw the hurt man." },
      { heading: "Love Your Neighbor", text: "The Good Samaritan bandaged the man's scrapes, lifted him onto his own donkey, and paid for a cozy room at an inn so he could heal. Jesus smiled and said, 'Go and do the same!'" }
    ],
    quiz: [
      { q: "How did the Good Samaritan help the hurt traveler?", a: "He bandaged him, put him on his donkey, and paid for his care", wrong: ["He walked past quickly", "He gave him a map", "He laughed and left"] },
      { q: "What lesson was Jesus teaching with this story?", a: "Be a kind, loving neighbor to anyone in need", wrong: ["Never travel on rocky roads", "Always walk faster", "Donkeys are faster than horses"] }
    ]
  },

  // ==================== CLASSIC LEGENDS (6) ====================
  {
    id: "king-arthur", shelf: "legends", title: "King Arthur & the Sword in the Stone", badge: "⚔️ True King", icon: "🗡️", scene: "castle",
    pages: [
      { heading: "The Mysterious Sword", text: "In old England, a gleaming sword stood stuck deep inside a giant stone anvil. Golden letters read: 'Whoever pulls this sword from this stone is the true King of Britain!'" },
      { heading: "Young Arthur's Errand", text: "Mighty knights tugged with all their strength, yet the sword wouldn't budge an inch. One day, a humble young squire named Arthur needed a spare sword for his brother's tournament, walked up, and slid it right out effortlessly!" },
      { heading: "The Round Table", text: "Everyone gasped in amazement! Arthur became a fair, gentle king who built a giant Round Table so every knight sat as an equal friend dedicated to helping others." }
    ],
    quiz: [
      { q: "Who was finally able to pull the sword out of the stone?", a: "Young squire Arthur", wrong: ["A giant dragon", "The strongest knight", "A passing baker"] },
      { q: "Why did King Arthur make his famous table ROUND?", a: "So every knight sat as an equal friend", wrong: ["So it could roll down hills", "Because wood was scarce", "To fit a giant pie"] }
    ]
  },
  {
    id: "green-knight", shelf: "legends", title: "Sir Gawain & the Green Knight", badge: "🛡️ Honest Knight", icon: "🌲", scene: "castle",
    pages: [
      { heading: "A Surprising Holiday Visitor", text: "During a festive winter feast at Camelot, a giant knight dressed completely in bright emerald green rode into the hall and proposed a brave game of honor." },
      { heading: "Keeping a Promise", text: "Young Sir Gawain stepped forward to protect King Arthur and promised to meet the Green Knight at the Green Chapel one year later. Through snowy forests and chilly mountains, Gawain kept his word!" },
      { heading: "The Lesson of Honesty", text: "At the Green Chapel, the Green Knight revealed the whole quest was a test of courage and truthfulness. Gawain admitted one tiny mistake honestly, and the Green Knight cheered him as one of the truest knights in all the land!" }
    ],
    quiz: [
      { q: "What color was the mysterious knight who visited Camelot?", a: "Bright emerald green", wrong: ["Neon pink", "Polka-dot blue", "Bright orange"] },
      { q: "What qualities did Sir Gawain's quest test?", a: "Courage, keeping promises, and honesty", wrong: ["Baking cakes", "Sailing ships", "Juggling apples"] }
    ]
  },
  {
    id: "robin-hood", shelf: "legends", title: "Robin Hood of Sherwood", badge: "🏹 Sherwood Hero", icon: "🏹", scene: "meadow",
    pages: [
      { heading: "Deep in Sherwood Forest", text: "Under the leafy oak trees of Sherwood Forest lived Robin Hood and his Merry Men—including giant Little John and cheerful Friar Tuck." },
      { heading: "The Golden Arrow Contest", text: "The greedy Sheriff of Nottingham taxed the poor villagers unfairly. When the Sheriff held an archery contest to trap Robin, Robin showed up in clever disguise and split the bullseye arrow right down the middle!" },
      { heading: "Helping the Villagers", text: "Robin Hood shared treasure back with hungry families so nobody in Nottingham went without bread, becoming a beloved legend of generosity." }
    ],
    quiz: [
      { q: "Where did Robin Hood and his Merry Men live?", a: "Sherwood Forest", wrong: ["The Sahara Desert", "Mount Everest", "Atlantis"] },
      { q: "How did Robin Hood win the archery contest?", a: "He split the bullseye arrow right down the middle", wrong: ["He threw a boomerang", "He used a slingshot", "He bribed the judges"] }
    ]
  },
  {
    id: "st-george", shelf: "legends", title: "St. George & the Dragon", badge: "🐉 Village Protector", icon: "🐉", scene: "castle",
    pages: [
      { heading: "A Smoke-Puffing Dragon", text: "Long ago, a grumpy dragon made its lair right beside a village's only clean water spring, frightening everyone away with puffs of fiery smoke." },
      { heading: "A Brave Knight Rides In", text: "A kind knight named George heard the villagers' cries for help. Riding his swift white horse with his shining shield, George rode straight toward the dragon's cave." },
      { heading: "Peace Restored", text: "With courage and skill, George outmaneuvered the dragon and brought safety back to the town, reminding everyone to stand up bravely for those who need help." }
    ],
    quiz: [
      { q: "What was the dragon blocking from the villagers?", a: "Their clean water spring", wrong: ["Their ice cream shop", "Their library", "Their train station"] },
      { q: "Why did St. George face the dragon?", a: "To protect the villagers and bring peace", wrong: ["To steal the dragon's hat", "To win a race", "To find a lost shoe"] }
    ]
  },
  {
    id: "trojan-horse", shelf: "legends", title: "The Trojan Horse", badge: "🐴 Clever Thinker", icon: "🐴", scene: "sea",
    pages: [
      { heading: "The Unbreakable Walls", text: "For ten long years, Greek ships camped outside the towering stone walls of Troy. No ladder or battering ram could get inside." },
      { heading: "Odysseus's Giant Idea", text: "Clever Odysseus said, 'Let's use brains instead of muscles!' Carpenters built a gigantic, hollow wooden horse on wheels, and a few brave heroes hid quietly inside." },
      { heading: "Into the City", text: "Thinking the wooden horse was a peace trophy, the Trojans rolled it right through their own gates! That night, the heroes climbed out and opened the gates, proving a smart plan can beat brute force." }
    ],
    quiz: [
      { q: "Who came up with the clever idea for the giant wooden horse?", a: "Odysseus", wrong: ["King Arthur", "Robin Hood", "Marco Polo"] },
      { q: "Why did the wooden horse trick work?", a: "It was hollow inside so heroes could hide while it was rolled through the gates", wrong: ["It could fly over the walls", "It was made of invisible glass", "It swam underwater"] }
    ]
  },
  {
    id: "john-henry", shelf: "legends", title: "John Henry the Steel-Driver", badge: "🔨 Mighty Hammer", icon: "🚂", scene: "meadow",
    pages: [
      { heading: "Tunnel Through the Mountain", text: "As railroads stretched across America, tall and mighty John Henry swung two heavy steel hammers with a rhythm that made sparks dance through the tunnel!" },
      { heading: "Man vs. Steam Drill", text: "One day a salesman brought a noisy new steam-powered drill and boasted it could beat any worker. John Henry grinned, gripped his hammers, and accepted the friendly race!" },
      { heading: "Heart & Determination", text: "Clang! Boom! John Henry hammered faster and steadier than the clanking machine, finishing his tunnel first and becoming a tall-tale hero of grit and teamwork." }
    ],
    quiz: [
      { q: "What machine did John Henry race against?", a: "A steam-powered drill", wrong: ["A rocket ship", "A submarine", "A bicycle"] },
      { q: "What tools was John Henry famous for swinging?", a: "Heavy steel hammers", wrong: ["Paintbrushes", "Fishing rods", "Telescopes"] }
    ]
  },

  // ==================== AMERICAN HISTORY (6) ====================
  {
    id: "mayflower", shelf: "us_history", title: "The Mayflower Voyage", badge: "⛵ Pilgrim Explorer", icon: "🦃", scene: "sea",
    pages: [
      { heading: "Sailing Across the Atlantic", text: "In 1620, 102 passengers called the Pilgrims boarded a wooden ship named the Mayflower and sailed across the stormy Atlantic Ocean in search of religious freedom." },
      { heading: "The Mayflower Compact", text: "Before stepping ashore at Plymouth, the Pilgrims wrote the Mayflower Compact—a promise to make fair laws together and help one another." },
      { heading: "Friendship & Thanksgiving", text: "The first winter was freezing, but Native American neighbors like Squanto taught them how to plant corn and fish. That autumn, they celebrated together with the very first Thanksgiving feast!" }
    ],
    quiz: [
      { q: "What was the name of the Pilgrims' ship in 1620?", a: "The Mayflower", wrong: ["The Titanic", "The Santa Maria", "The Nautilus"] },
      { q: "Who helped teach the Pilgrims how to plant corn and survive?", a: "Squanto and Native American neighbors", wrong: ["Pirates", "Vikings", "Knights"] }
    ]
  },
  {
    id: "paul-revere", shelf: "us_history", title: "Paul Revere's Midnight Ride", badge: "🏮 Midnight Rider", icon: "🐎", scene: "night",
    pages: [
      { heading: "One if by Land, Two if by Sea", text: "In April 1775, silversmith Paul Revere set up a clever lantern signal in Boston's Old North Church: hang one lantern if British troops marched by land, or two if they crossed by sea!" },
      { heading: "Two Glowing Lanterns!", text: "When two bright lanterns flickered in the dark steeple, Paul Revere rowed quietly across the river, hopped on a fast horse named Brown Beauty, and galloped into the moonlit night!" },
      { heading: "Warning the Towns", text: "Riding from house to house, Paul Revere and fellow riders warned the colonists in time, helping spark the birth of American independence." }
    ],
    quiz: [
      { q: "What did TWO lanterns in the Old North Church steeple mean?", a: "The troops were coming by sea", wrong: ["Dinner was ready", "It was going to snow", "The parade started"] },
      { q: "What was Paul Revere's daytime job in Boston?", a: "A silversmith", wrong: ["An astronaut", "A train conductor", "A volcano scientist"] }
    ]
  },
  {
    id: "lewis-clark", shelf: "us_history", title: "Lewis & Clark's Expedition", badge: "🧭 Trailblazer", icon: "🧭", scene: "meadow",
    pages: [
      { heading: "Mapping the Unknown West", text: "In 1804, President Thomas Jefferson asked Meriwether Lewis and William Clark to lead the Corps of Discovery across the uncharted American West all the way to the Pacific Ocean!" },
      { heading: "Sacagawea's Brilliant Guide", text: "Along the way, a remarkable Shoshone woman named Sacagawea joined them—carrying her baby on her back! She translated languages, found edible plants, and guided them safely over the Rocky Mountains." },
      { heading: "Ocean in View!", text: "After traveling over 8,000 miles and sketching hundreds of brand-new animals and plants, the explorers finally cheered at the sparkling waves of the Pacific Ocean!" }
    ],
    quiz: [
      { q: "Which brave Shoshone woman helped guide Lewis and Clark?", a: "Sacagawea", wrong: ["Queen Esther", "Marie Curie", "Betsy Ross"] },
      { q: "Which ocean did Lewis and Clark finally reach?", a: "The Pacific Ocean", wrong: ["The Indian Ocean", "The Arctic Ocean", "The Mediterranean Sea"] }
    ]
  },
  {
    id: "harriet-tubman", shelf: "us_history", title: "Harriet Tubman's Courage", badge: "🌟 North Star Guide", icon: "🌟", scene: "night",
    pages: [
      { heading: "Following the North Star", text: "Harriet Tubman escaped from slavery by traveling bravely at night, using the bright North Star in the sky as her compass to find freedom." },
      { heading: "Conductor of Freedom", text: "Once free, Harriet didn't stop! She risked her own life to return South again and again as a 'conductor' on the Underground Railroad—a secret network of safe houses and kind helpers." },
      { heading: "Never Lost a Passenger", text: "Harriet proudly said she never ran her train off the track and never lost a single passenger, leading dozens of families to freedom with unstoppable courage." }
    ],
    quiz: [
      { q: "What star in the night sky helped guide travelers north to freedom?", a: "The North Star", wrong: ["Mars", "Saturn", "The Sun"] },
      { q: "What was the 'Underground Railroad'?", a: "A secret network of safe houses and helpers leading people to freedom", wrong: ["A real subway train", "A roller coaster", "A gold mine"] }
    ]
  },
  {
    id: "wright-brothers", shelf: "us_history", title: "The Wright Brothers' First Flight", badge: "✈️ Sky Pioneer", icon: "✈️", scene: "meadow",
    pages: [
      { heading: "Bicycle Shop Dreamers", text: "Brothers Orville and Wilbur Wright ran a bicycle shop in Ohio, yet they spent every spare minute studying how birds tilt their wings to glide through the wind." },
      { heading: "Windy Kitty Hawk", text: "They built a homemade wind tunnel to test hundreds of wing shapes, then packed their wooden Flyer airplane to the breezy sand dunes of Kitty Hawk, North Carolina." },
      { heading: "Twelve Historic Seconds!", text: "On December 17, 1903, Orville lay on the wing, the propellers whirred, and the Flyer lifted right off the sand for 12 amazing seconds—changing human travel forever!" }
    ],
    quiz: [
      { q: "What kind of shop did Orville and Wilbur Wright run before inventing the airplane?", a: "A bicycle shop", wrong: ["A bakery", "A shoe store", "A flower shop"] },
      { q: "Where did the Wright Brothers make their famous first flight in 1903?", a: "Kitty Hawk, North Carolina", wrong: ["The Moon", "Paris, France", "Mount Rushmore"] }
    ]
  },
  {
    id: "apollo-11", shelf: "us_history", title: "Apollo 11 Moon Landing", badge: "🚀 Moon Walker", icon: "🚀", scene: "space",
    pages: [
      { heading: "3... 2... 1... Liftoff!", text: "In July 1969, a towering Saturn V rocket roared off the launchpad in Florida, carrying astronauts Neil Armstrong, Buzz Aldrin, and Michael Collins 240,000 miles toward the Moon!" },
      { heading: "The Eagle Has Landed", text: "While Michael orbited overhead, Neil and Buzz steered the spindly lunar lander Eagle over craters and boulders until it touched down gently on the dusty Sea of Tranquility." },
      { heading: "One Giant Leap", text: "Neil Armstrong climbed down the ladder and pressed the very first human footprint into lunar dust, saying: 'That's one small step for man, one giant leap for mankind!'" }
    ],
    quiz: [
      { q: "Who was the very first human to walk on the Moon?", a: "Neil Armstrong", wrong: ["Paul Revere", "Leonardo da Vinci", "Marco Polo"] },
      { q: "What was the name of the Apollo 11 lunar lander?", a: "Eagle", wrong: ["Mayflower", "Pegasus", "Comet"] }
    ]
  },

  // ==================== WORLD HISTORY (6) ====================
  {
    id: "egypt-pyramids", shelf: "world_history", title: "Ancient Egypt's Pyramids", badge: "🔺 Pyramid Architect", icon: "🐪", scene: "desert",
    pages: [
      { heading: "Gift of the Nile", text: "Over 4,500 years ago, Ancient Egypt flourished beside the mighty Nile River, where farmers grew wheat and artists invented picture-writing called hieroglyphics." },
      { heading: "Millions of Stone Blocks", text: "Skilled builders stacked more than two million massive limestone blocks using ramps, sleds, and teamwork to raise the Great Pyramid of Giza—the tallest structure on Earth for nearly 4,000 years!" },
      { heading: "Wonders Still Standing", text: "Guarded by the giant stone Sphinx, the Pyramids still shimmer in the desert sun today as one of the Seven Wonders of the Ancient World." }
    ],
    quiz: [
      { q: "What was Ancient Egypt's picture-writing system called?", a: "Hieroglyphics", wrong: ["Morse Code", "Alphabet Soup", "Emoji Script"] },
      { q: "Which mighty river helped Ancient Egypt grow food?", a: "The Nile River", wrong: ["The Mississippi River", "The Amazon River", "The Thames River"] }
    ]
  },
  {
    id: "great-wall", shelf: "world_history", title: "The Great Wall of China", badge: "🏯 Wall Explorer", icon: "🐉", scene: "castle",
    pages: [
      { heading: "A Dragon of Stone", text: "Winding like a giant stone dragon across misty mountain ridges, the Great Wall of China stretches for thousands of miles across northern China!" },
      { heading: "Signal Towers", text: "Watchtowers stood along the wall so guards could send super-fast messages across miles of hills using puffs of smoke by day and glowing signal fires by night." },
      { heading: "Built Over Centuries", text: "Generations of stonemasons and workers built and repaired the wall using bricks, stone, and even sticky rice mortar to keep it standing strong!" }
    ],
    quiz: [
      { q: "How did guards send fast messages between towers on the Great Wall?", a: "Smoke signals by day and fires by night", wrong: ["Text messages", "Paper airplanes", "Megaphones"] },
      { q: "What surprising kitchen ingredient was sometimes mixed into the mortar?", a: "Sticky rice", wrong: ["Chocolate syrup", "Peanut butter", "Orange juice"] }
    ]
  },
  {
    id: "viking-explorers", shelf: "world_history", title: "Viking Explorers", badge: "🛶 Longship Navigator", icon: "⚓", scene: "sea",
    pages: [
      { heading: "Swift Dragon Longships", text: "Over a thousand years ago, Scandinavian sailors called Vikings crafted sleek wooden longships with striped sails and carved dragon heads on the bow." },
      { heading: "Sunstones & Stars", text: "Without modern GPS, Viking navigators crossed icy northern oceans by watching the Sun, the North Star, ocean currents, and seabirds!" },
      { heading: "Leif Erikson's Voyage", text: "Explorer Leif Erikson sailed all the way to Greenland and even reached the green shores of North America—naming the land Vinland nearly 500 years before Columbus!" }
    ],
    quiz: [
      { q: "What were the Vikings' fast wooden ships called?", a: "Longships", wrong: ["Submarines", "Steamers", "Gondolas"] },
      { q: "Which Viking explorer sailed all the way to North America?", a: "Leif Erikson", wrong: ["Julius Caesar", "Sir Gawain", "Orville Wright"] }
    ]
  },
  {
    id: "marco-polo", shelf: "world_history", title: "Marco Polo's Silk Road", badge: "🐫 Silk Road Traveler", icon: "🗺️", scene: "desert",
    pages: [
      { heading: "Setting Out from Venice", text: "At just 17 years old, Marco Polo set off from Venice, Italy with his father and uncle on an epic journey across deserts and snow-capped mountains along the Silk Road." },
      { heading: "Wonders of the East", text: "In China, Marco marveled at things Europeans had never seen before: paper money, sparkling silk, spicy noodles, eyeglasses, and super-fast postal riders!" },
      { heading: "A Book That Inspired the World", text: "After 24 years away, Marco returned home and shared his adventures in a famous book that sparked curiosity and exploration across the globe." }
    ],
    quiz: [
      { q: "What famous trade route did Marco Polo travel from Italy to China?", a: "The Silk Road", wrong: ["Route 66", "The Oregon Trail", "The Milky Way"] },
      { q: "What surprising invention did Marco Polo see people using to buy goods in China?", a: "Paper money", wrong: ["Credit cards", "Smartphones", "Wooden nickels"] }
    ]
  },
  {
    id: "leonardo-da-vinci", shelf: "world_history", title: "Leonardo da Vinci's Workshop", badge: "🎨 Renaissance Genius", icon: "🎨", scene: "castle",
    pages: [
      { heading: "Curiosity About Everything", text: "In Renaissance Italy, Leonardo da Vinci filled thousands of notebook pages with sketches of birds, flowers, human muscles, bridges, and even secret mirror-writing!" },
      { heading: "Artist & Inventor", text: "Not only did Leonardo paint masterpieces like the Mona Lisa, he also dreamed up early designs for parachutes, diving suits, and flapping flying machines centuries before airplanes existed!" },
      { heading: "Never Stop Asking Why", text: "Leonardo's secret superpower was simple: he looked closely at nature and never stopped asking 'How does that work?'" }
    ],
    quiz: [
      { q: "What famous painting did Leonardo da Vinci create?", a: "The Mona Lisa", wrong: ["Starry Night", "The Great Wave", "American Gothic"] },
      { q: "What future inventions did Leonardo sketch in his notebooks?", a: "Flying machines, parachutes, and diving suits", wrong: ["Microwaves and TVs", "Skateboards", "Video games"] }
    ]
  },
  {
    id: "marie-curie", shelf: "world_history", title: "Marie Curie's Glowing Lab", badge: "🔬 Nobel Scientist", icon: "🔬", scene: "night",
    pages: [
      { heading: "A Love for Science", text: "Growing up in Poland, young Marie loved reading science books so much she moved to Paris to study physics and chemistry, often working late into chilly nights." },
      { heading: "A Mysterious Blue Glow", text: "Working with her husband Pierre, Marie discovered two brand-new elements—polonium and radium—that glowed with an amazing invisible energy she named radioactivity!" },
      { heading: "Helping People Around the World", text: "Marie Curie became the very first person to win TWO Nobel Prizes, and she even drove mobile X-ray vans to help doctors heal injured people!" }
    ],
    quiz: [
      { q: "What historic honor did Marie Curie become the first person to achieve?", a: "Winning TWO Nobel Prizes", wrong: ["Walking on the Moon", "Sailing around the world", "Building a pyramid"] },
      { q: "How did Marie Curie use X-rays to help people?", a: "She brought mobile X-ray vans to help doctors heal the injured", wrong: ["She built X-ray telescopes", "She made glowing toys", "She cooked food with them"] }
    ]
  }
];

export function getStory(id) {
  return STORIES.find((s) => s.id === id) || STORIES[0];
}
