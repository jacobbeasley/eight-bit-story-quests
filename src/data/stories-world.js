/**
 * 8-Bit Story Quests — World History Tiered Epic Storybooks (Ages 6-10)
 * 6 World History stories: 4 x 10-chapter adventures + 2 x 15-chapter grand epics.
 */

export const WORLD_HISTORY_STORIES = [
  {
    id: "egypt-pyramids",
    shelf: "world_history",
    title: "Ancient Egypt's Pyramids",
    badge: "🔺 Pyramid Architect",
    icon: "🐪",
    scene: "desert",
    pages: [
      {
        heading: "Gift of the Nile",
        text: "More than 4,500 years ago, a sparkling ribbon of water cut through golden desert sands. Every summer, the mighty Nile River flooded its banks and left behind rich, dark mud perfect for growing wheat, figs, and melons. 'Without the Nile, there would be no Egypt,' farmers smiled as they planted seeds. Along this green valley rose one of the most dazzling civilizations the world has ever known."
      },
      {
        heading: "Picture Words on Papyrus",
        text: "Tall green reeds called papyrus swayed along the riverbanks, and clever scribes pressed them into smooth sheets of paper. Instead of using an alphabet like ours, Egyptians painted hundreds of tiny pictures called hieroglyphics—owls, eyes, suns, and waving water lines. Young scribes practiced for years with reed brushes and black ink. Their stories, math problems, and royal records still speak to us across the centuries!"
      },
      {
        heading: "Pharaoh Khufu's Dream",
        text: "One bright morning, Pharaoh Khufu gazed toward the rocky plateau of Giza and imagined a monument that would touch the sky. He summoned his chief architect, Hemiunu, to design the grandest pyramid ever built. 'Make its four sides point to the stars and gleam white in the desert sun!' Khufu declared. Hemiunu unrolled his papyrus plans, ready to turn a royal dream into towering stone."
      },
      {
        heading: "Measuring by the Stars",
        text: "Before a single stone was stacked, Egyptian surveyors used wooden leveling tools, knotted ropes, and the night sky to align the base. By watching how northern stars circled in the dark, they lined up the Great Pyramid almost perfectly with north, south, east, and west. 'Keep the foundation flat as calm water!' Hemiunu called out. Their careful math was so exact that modern engineers still marvel at it today."
      },
      {
        heading: "Floating Stones from Afar",
        text: "Building a mountain of stone required more than two million heavy limestone blocks, plus huge granite slabs from quarries hundreds of miles south. When the Nile rose high during flood season, sturdy wooden boats carried the massive stones right up to harbors near Giza. Crews sang rhythmic rowing songs as they guided the barges safely to shore. The river itself acted like a giant watery highway for the builders!"
      },
      {
        heading: "Ramps, Sleds, and Teamwork",
        text: "How did workers move blocks heavier than a pickup truck without cranes or engines? Teams placed each stone on a wooden sled and poured water onto the sand in front of the runners, making the damp sand slick and easy to glide across. 'Heave together—one, two, pull!' crew leaders shouted as workers hauled blocks up long mud-brick ramps. Step by steady step, the pyramid climbed higher than a forty-story building."
      },
      {
        heading: "The Builders' Village",
        text: "For a long time people guessed enslaved workers built the pyramids, yet archaeologists discovered a lively nearby town made for skilled, paid craftspeople! Bakers pulled warm loaves of bread from clay ovens, doctors cared for sprained ankles, and families lived in tidy mud-brick houses. Work teams even gave themselves proud nicknames like 'Friends of Khufu.' Building the Great Pyramid took about twenty years of proud, organized teamwork."
      },
      {
        heading: "Hidden Chambers Inside",
        text: "Deep inside the mountain of limestone, architects carved steep, echoing hallways and a soaring corridor called the Grand Gallery. At the heart of the pyramid sat the King's Chamber, lined with smooth red granite and topped by clever relieving stones to hold up the crushing weight above. Outside, gleaming white Tura limestone covered the sides like polished snow. A golden capstone may have sparkled at the very peak!"
      },
      {
        heading: "The Great Stone Sphinx",
        text: "Not far from Khufu's pyramid, Pharaoh Khafre's sculptors carved an astonishing guardian straight out of a giant ridge of desert bedrock. With the strong body of a crouching lion and the wise face of a pharaoh, the Great Sphinx watched silently over the sands. 'No desert wind will ever make him blink,' villagers whispered in awe. Even today, the Sphinx stands over sixty feet tall, guarding Giza's ancient secrets."
      },
      {
        heading: "A Wonder Still Standing",
        text: "For nearly 4,000 years, the Great Pyramid of Giza was the tallest human-made structure on Planet Earth! Of all the Seven Wonders of the Ancient World, it is the only one still standing for travelers to visit today. When the sun sets over the desert, its triangles glow warm orange and gold. It remains a timeless reminder of what imagination, math, and teamwork can achieve."
      }
    ],
    quiz: [
      {
        q: "What was Ancient Egypt's picture-writing system called?",
        a: "Hieroglyphics",
        wrong: ["Morse Code", "Alphabet Soup", "Emoji Script"]
      },
      {
        q: "Which mighty river helped Ancient Egypt grow food and float heavy stones?",
        a: "The Nile River",
        wrong: ["The Mississippi River", "The Amazon River", "The Thames River"]
      },
      {
        q: "How did builders make heavy wooden sleds glide more easily across the sand?",
        a: "They poured water onto the sand in front of the sleds",
        wrong: ["They strapped rockets to the stones", "They rolled them on giant ice cubes", "They used helium balloons"]
      },
      {
        q: "Which giant statue with a lion's body and a pharaoh's face guards Giza?",
        a: "The Great Sphinx",
        wrong: ["The Colossus of Rhodes", "The Trojan Horse", "The Statue of Liberty"]
      }
    ]
  },
  {
    id: "great-wall",
    shelf: "world_history",
    title: "The Great Wall of China",
    badge: "🏯 Wall Explorer",
    icon: "🐉",
    scene: "castle",
    pages: [
      {
        heading: "A Dragon Across the Mountains",
        text: "High in northern China, a winding ribbon of gray stone climbs steep emerald ridges and dips into misty valleys. From far away, it looks just like a giant dragon stretching its back across the mountains! Built to protect villages and farmland from northern invaders, the Great Wall is not just one single wall, but a huge network of walls, forts, and towers spanning thousands of miles."
      },
      {
        heading: "Emperor Qin's Bold Plan",
        text: "Over 2,200 years ago, Emperor Qin Shi Huang united China's separate kingdoms into one empire. Earlier rulers had already built smaller earthen walls along their borders, so Qin gave a sweeping command: 'Connect the walls into one mighty shield across the north!' Hundreds of thousands of soldiers, farmers, and artisans marched to the mountains to join the sections together into the very first Great Wall."
      },
      {
        heading: "Earth, Stone, and Sticky Rice",
        text: "Builders were super resourceful and used whatever materials nature offered nearby. In dry deserts, they packed layers of earth and reeds tightly inside wooden frames until the dirt turned hard as rock. In rocky mountains, stonemasons stacked carved granite blocks and kiln-baked bricks. Centuries later, Ming builders even mixed sticky rice soup into their lime mortar, creating a super-strong glue that held bricks tight through earthquakes!"
      },
      {
        heading: "Watchtowers in the Clouds",
        text: "Along the wall's highest peaks stood sturdy square watchtowers spaced close enough for guards to see the next tower down the ridge. Inside these stone shelters, soldiers stored food, fresh water, bows, and bundles of dry firewood. Narrow windows let lookouts scan the valleys below while staying safe from icy mountain winds. Climbing from tower to tower felt like walking a staircase through the clouds!"
      },
      {
        heading: "Smoke by Day, Fire by Night",
        text: "Long before phones or radios existed, the Great Wall had its own lightning-fast messaging system! If a lookout spotted approaching riders, the guard lit a beacon fire mixed with damp straw and herbs to send thick pillars of smoke curling into the blue sky. At night, bright flames blazed from tower to tower. 'One smoke puff means a hundred riders—light the next beacon!' guards shouted, passing warnings hundreds of miles in hours."
      },
      {
        heading: "Guards of the Northern Frontier",
        text: "Life on the Great Wall took grit and courage. In summer, the blazing sun heated the stone walkways; in winter, howling snowstorms dusted the battlements in white. Guards took turns patrolling the wide stone road on top of the wall, where five horses could trot side by side! Around cozy evening campfires inside the forts, soldiers played flutes and wrote letters home to their families."
      },
      {
        heading: "Mountain Passes and Trade Gates",
        text: "The Great Wall was not only a barrier—it also had grand fortified gates like Jiayuguan and Shanhaiguan where peaceful travelers could pass through! Camel caravans loaded with glistening silk, fragrant tea, and colorful porcelain stopped at these gates to trade and pay tolls. Merchants shared news from distant deserts and cities. In this way, the wall helped guard the famous Silk Road trade routes."
      },
      {
        heading: "The Ming Dynasty Rebuild",
        text: "Many of the famous brick-and-stone sections visitors walk on today were built about 500 years ago during the Ming Dynasty. Skilled engineers designed clever drainage spouts so heavy rainstorms would not wash the wall away. Masons carved tiny marks into the bricks to show which workshop made them—if a brick cracked, everyone knew who needed to make a stronger one! Their craftsmanship turned the wall into an architectural masterpiece."
      },
      {
        heading: "Legends of the Wall",
        text: "Over the centuries, storytellers wove magical tales around the Great Wall. One famous legend tells of a kind mason who calculated that building a towering gate required exactly 99,999 bricks—plus one extra brick just in case! When the gate was finished, that single leftover brick sat proudly on a ledge, and nobody dared move it. Stories like these kept the memory of the wall's clever builders alive."
      },
      {
        heading: "Walking Through History",
        text: "Stretching more than 13,000 miles across all its branches and eras, the Great Wall of China is one of the greatest building feats in human history. Today, hikers from every corner of the globe climb its stone steps to watch golden sunrises spill over the mountains. Though it no longer guards against armies, the stone dragon stands proudly as a monument to perseverance, ingenuity, and history."
      }
    ],
    quiz: [
      {
        q: "How did guards send fast messages between watchtowers on the Great Wall?",
        a: "Smoke signals by day and bright fires by night",
        wrong: ["Text messages", "Paper airplanes", "Giant megaphones"]
      },
      {
        q: "What surprising kitchen ingredient did Ming builders mix into their mortar?",
        a: "Sticky rice",
        wrong: ["Chocolate syrup", "Peanut butter", "Orange juice"]
      },
      {
        q: "Which emperor first ordered China's earlier border walls to be connected together?",
        a: "Emperor Qin Shi Huang",
        wrong: ["Pharaoh Khufu", "Julius Caesar", "Kublai Khan"]
      },
      {
        q: "Besides protecting the border, what happened at the Great Wall's fortified gates?",
        a: "Silk Road merchants passed through to trade goods",
        wrong: ["Submarines docked inside", "Hot-air balloons launched daily", "Penguins nested in the towers"]
      }
    ]
  },
  {
    id: "viking-explorers",
    shelf: "world_history",
    title: "Viking Explorers",
    badge: "🛶 Longship Navigator",
    icon: "⚓",
    scene: "sea",
    pages: [
      {
        heading: "Homes of Snow and Fjords",
        text: "More than a thousand years ago, in the northern lands of Norway, Sweden, and Denmark, lived bold seafarers known as the Vikings. Their villages nestled beside deep, glassy sea inlets called fjords, surrounded by pine forests and snowy cliffs. Most Vikings were farmers, blacksmiths, weavers, and craftspeople who loved stories and feasts. Yet with mountains behind them and the wide ocean ahead, the sea always called their names!"
      },
      {
        heading: "Carving the Dragon Ship",
        text: "Viking shipbuilders were the finest woodworkers of their age. Using sharp axes and oak planks overlapped like fish scales, they built sleek, flexible wooden vessels called longships. A longship sat shallow in the water so it could glide over ocean waves and zip right up narrow rivers! At the front prow, woodcarvers often perched a fierce carved dragon head to protect the crew and show off their pride."
      },
      {
        heading: "Raising the Striped Sail",
        text: "When spring ice melted from the fjords, explorers loaded barrels of dried fish, fresh water, wool cloaks, and tools aboard their ships. Huge square sails woven from sheep's wool—often dyed in bold red and white stripes—snapped open in the breeze! 'Oars in the water, friends—catch the wind!' the captain called. With both oars and wind power, Viking longships were the fastest ships on the northern seas."
      },
      {
        heading: "Navigators of Sun and Stars",
        text: "Without modern compasses or GPS satellites, how did Vikings find their way across foggy, endless oceans? Navigators watched the height of the noon Sun, followed the steady North Star at night, and memorized the color of the waves and the flight paths of seabirds. Many historians believe they also used clear calcite crystals called sunstones to spot where the Sun hid behind thick clouds!"
      },
      {
        heading: "Across the Stormy North Sea",
        text: "Braving towering gray swells and freezing spray, Viking crews sailed west into the open North Atlantic. At night, sailors huddled beneath thick woolen tents stretched over the oars to stay warm. Whenever a lookout spotted floating driftwood or a flock of coastal puffins, cheers rang out across the deck. 'Land lies just beyond the mist!' they shouted, proving how closely they read nature's clues."
      },
      {
        heading: "Settling Fire and Ice in Iceland",
        text: "In the late 800s, Viking explorers reached an extraordinary island of bubbling hot springs, smoking volcanoes, and sparkling glaciers: Iceland! Families sailed over with sheep, sturdy ponies, and timber to build cozy turf-roofed homes. On a rocky plain called Thingvellir, Icelanders gathered every summer for the Althing—one of the world's oldest parliaments—where people debated laws and settled arguments peacefully."
      },
      {
        heading: "Erik the Red's Green Land",
        text: "A fiery-bearded explorer named Erik the Red loved pushing even farther west. Sailing across icy waters from Iceland, he discovered a vast, snow-capped island with grassy green valleys along its southern fjords. Hoping to encourage new settlers to join him, Erik gave it a clever name: 'If we call it Greenland, people will want to sail there!' Soon, Viking farms dotted Greenland's chilly coast."
      },
      {
        heading: "Leif Erikson Sails West",
        text: "Erik's son, Leif Erikson, heard an exciting tale from a sailor who had been blown off course and glimpsed mysterious forested shores even farther west. Around the year 1000, Leif bought a sturdy ship, gathered a crew of thirty-five explorers, and set sail into the unknown. 'Let us see what lands lie beyond the horizon!' Leif declared. After passing icy flat rocks and timber-covered coasts, they found a lush, welcoming bay."
      },
      {
        heading: "The Shores of Vinland",
        text: "Leif and his crew landed on the green shores of North America—nearly 500 years before Christopher Columbus! They marveled at rivers jumping with plump salmon, tall trees for shipbuilding, and sweet wild berries growing in the meadows. Leif named this fertile new land Vinland and built warm wooden-and-turf houses to spend the winter. Centuries later, archaeologists uncovered a real Viking settlement at L'Anse aux Meadows in Canada!"
      },
      {
        heading: "Sagas Remembered Forever",
        text: "Long after the longships returned to harbor, Vikings gathered beside crackling hearth fires to tell epic adventures called sagas. Poets recited the daring voyages of Erik the Red, Leif Erikson, and clever sailors who crossed icy seas in open wooden boats. Eventually, those tales were written down on parchment in Iceland so they would never be forgotten. The Vikings' curiosity proved that brave hearts and sharp observation can cross any ocean."
      }
    ],
    quiz: [
      {
        q: "What were the Vikings' fast, sleek wooden ships called?",
        a: "Longships",
        wrong: ["Submarines", "Steamers", "Gondolas"]
      },
      {
        q: "Which Viking explorer sailed all the way to North America around the year 1000?",
        a: "Leif Erikson",
        wrong: ["Julius Caesar", "Sir Gawain", "Orville Wright"]
      },
      {
        q: "What name did Leif Erikson give to the berry-rich land he found in North America?",
        a: "Vinland",
        wrong: ["Atlantis", "Narnia", "El Dorado"]
      },
      {
        q: "How did Viking navigators find their way without modern GPS?",
        a: "By watching the Sun, North Star, ocean currents, and seabirds",
        wrong: ["By following underwater train tracks", "By using cell phone maps", "By asking polar bears"]
      }
    ]
  },
  {
    id: "marco-polo",
    shelf: "world_history",
    title: "Marco Polo's Silk Road",
    badge: "🐫 Silk Road Traveler",
    icon: "🗺️",
    scene: "desert",
    pages: [
      {
        heading: "The Boy of Venice's Canals",
        text: "In the bustling Italian city of Venice, sparkling canals took the place of dusty streets, and wooden gondolas glided past colorful stone palaces. Young Marco Polo loved watching merchant ships unload cinnamon, velvet, and shiny glass beads at the crowded harbor. He dreamed of seeing the faraway kingdoms where those treasures came from. 'One day,' Marco promised himself, 'I will sail beyond the horizon too!'"
      },
      {
        heading: "Returning with Tales of the East",
        text: "When Marco was fifteen, two sun-tanned travelers knocked on his door—his father Niccolo and his uncle Maffeo! They had been gone for years on a daring journey all the way to the court of Kublai Khan, the mighty Mongol emperor of China. Over dinner, they shared astonishing stories of golden palaces and wise scholars. Best of all, Kublai Khan had invited them back—and this time, Marco was coming along!"
      },
      {
        heading: "Setting Sail at Seventeen",
        text: "In 1271, seventeen-year-old Marco Polo packed his travel cloak, a notebook, and a heart full of curiosity. He, his father, and his uncle boarded a sailing ship from Venice and crossed the blue Mediterranean Sea to the port of Acre. From there, they traded sea waves for dusty caravan trails. Ahead of them stretched thousands of miles of the legendary Silk Road—a journey that would take more than three years!"
      },
      {
        heading: "Across Deserts and Trading Bazaars",
        text: "Riding sturdy horses and swaying Bactrian camels, the Polos wound through bustling bazaars scented with saffron, roasted pistachios, and sweet dates. Merchants spoke dozens of languages, swapping turquoise gems, woven carpets, and gleaming metalwork. Marco listened carefully, quickly learning new words and customs wherever they camped. Every dusty crossroads felt like stepping into a brand-new storybook!"
      },
      {
        heading: "Climbing the Roof of the World",
        text: "Soon the flat plains gave way to the towering, snow-capped Pamir Mountains—a frozen range so high travelers called it the Roof of the World. The air grew thin and chilly, and Marco spotted wild mountain sheep with giant curling horns leaping across icy cliffs. 'Wrap your cloaks tight and watch your footing!' Uncle Maffeo called over the whistling wind. For forty days, the caravan wound carefully through the clouds."
      },
      {
        heading: "The Singing Sands of the Gobi",
        text: "After descending the mountains, the travelers faced the vast, rippling dunes of the Gobi Desert. By day, heat shimmered above the sand; by night, the wind sweeping across the dunes made an eerie humming sound like distant drums and music! Marco stayed close to the caravan's jingling camel bells so he would never get lost. Finding a shady oasis with cool spring water felt more precious than gold."
      },
      {
        heading: "Welcome to Xanadu",
        text: "At last, in 1275, the weary Polos reached Shangdu—also called Xanadu—the summer capital of Kublai Khan! Marco gasped at the sight of a gleaming marble palace surrounded by gardens, fountains, and tame deer grazing beneath shady trees. Musicians played gentle melodies as silk banners fluttered in the breeze. After more than three years of deserts and mountains, young Marco had finally arrived in the Great Khan's empire!"
      },
      {
        heading: "Inside Kublai Khan's Grand Palace",
        text: "Kublai Khan welcomed the Polos warmly on a grand wooden throne inlaid with gold and jewels. The wise emperor loved hearing about distant lands, and he was especially impressed by Marco's sharp eyes and knack for languages. 'Tell me everything you observe across my empire, young Marco,' the Khan requested. Soon, Marco became one of the emperor's trusted messengers and special observers."
      },
      {
        heading: "Magic Paper Money",
        text: "Walking through the bustling markets of the capital city, Marco saw something that made his jaw drop: nobody was lugging around heavy pouches of gold or silver coins! Instead, shoppers paid for dumplings, silk robes, and porcelain bowls using lightweight sheets of mulberry-bark paper stamped with the emperor's bright red seal. 'Paper worth as much as gold!' Marco scribbled in amazement. Europeans had never seen paper money before!"
      },
      {
        heading: "Silks, Spices, and Coal That Burns",
        text: "Everywhere Marco traveled in China, new wonders awaited. He watched artisans weave shimmering silk finer than spiderwebs and marveled at black rocks dug from the hillsides that burned hotter and longer than firewood—coal! He tasted steaming bowls of savory noodles, admired grand stone bridges with carved lions, and noticed bustling harbors larger than any in Italy. China's inventions were centuries ahead of Europe."
      },
      {
        heading: "The Lightning-Fast Postal Riders",
        text: "To send royal messages across his giant empire, Kublai Khan built an incredible relay network called the Yam. Every twenty-five miles stood a cozy post station stocked with fresh, speedy horses! Express riders wore belts of jingling silver bells so the next rider could hear them coming, leap into the saddle, and gallop off without losing a second. News could travel over two hundred miles in a single day!"
      },
      {
        heading: "Seventeen Years of Missions",
        text: "For seventeen whole years, Marco Polo traveled across China and neighboring lands on missions for Kublai Khan. He visited misty river cities with thousands of stone bridges, tropical islands fragrant with cloves and pepper, and lively festivals lit by glowing paper lanterns. Unlike many travelers who only wrote about trade prices, Marco asked about people's daily lives, animals, and stories. Year by year, his memory filled with treasures."
      },
      {
        heading: "The Great Sea Voyage Home",
        text: "Finally, the Polos longed to see Venice again, and Kublai Khan agreed to let them escort a Mongol princess by sea to Persia. Setting sail in fourteen mighty Chinese junks with watertight compartments, they glided past spice islands, across the Indian Ocean, and around the coast of India. Storms tossed the fleet, yet the sturdy ships carried them safely westward. After two more years of travel, the domes of Venice finally appeared!"
      },
      {
        heading: "Back in Venice in Ragged Cloaks",
        text: "After twenty-four years away, Marco, his father, and his uncle knocked on their old family door wearing worn, dusty Mongol coats. At first, their relatives did not even recognize them! So the Polos invited everyone to a grand feast, then sliced open the hidden seams of their ragged travel cloaks. Out tumbled a sparkling waterfall of rubies, sapphires, diamonds, and emeralds—proving their epic journey was completely real!"
      },
      {
        heading: "A Book That Opened the World",
        text: "A few years later, while held in a prison in Genoa during a city rivalry, Marco shared his adventures with a talented writer named Rustichello. Together they created 'The Travels of Marco Polo,' a book bursting with paper money, singing deserts, and glowing eastern cities. Readers across Europe passed copies from hand to hand in wonder. Centuries later, explorers like Christopher Columbus still carried Marco's book to dream of new horizons!"
      }
    ],
    quiz: [
      {
        q: "What famous trade route did Marco Polo travel from Italy to China?",
        a: "The Silk Road",
        wrong: ["Route 66", "The Oregon Trail", "The Milky Way"]
      },
      {
        q: "Who was the powerful Mongol emperor of China who welcomed the Polo family?",
        a: "Kublai Khan",
        wrong: ["Emperor Qin", "King Arthur", "Pharaoh Khufu"]
      },
      {
        q: "What surprising invention did Marco Polo see people using to buy goods in China?",
        a: "Paper money stamped with the emperor's seal",
        wrong: ["Credit cards", "Smartphones", "Wooden nickels"]
      },
      {
        q: "What mysterious black stones did Marco Polo see people burning for heat?",
        a: "Coal",
        wrong: ["Meteorites", "Obsidian glass", "Lava marbles"]
      },
      {
        q: "How did the Polos prove to their relatives in Venice that they had truly traveled to the East?",
        a: "They cut open the seams of their old coats and poured out hidden jewels",
        wrong: ["They showed them photographs", "They brought back a live dragon", "They mailed a postcard"]
      }
    ]
  },
  {
    id: "leonardo-da-vinci",
    shelf: "world_history",
    title: "Leonardo da Vinci's Workshop",
    badge: "🎨 Renaissance Genius",
    icon: "🎨",
    scene: "castle",
    pages: [
      {
        heading: "The Curious Boy of Vinci",
        text: "In the sunny green hills of Tuscany, Italy, near a little village called Vinci, lived a bright-eyed boy named Leonardo. While other children played games in the square, Leonardo wandered through olive groves watching lizards dart, butterflies flutter, and creeks swirl over smooth pebbles. He sketched everything he saw on scraps of paper. 'Why does water curl into spirals?' he wondered, already thinking like both an artist and a scientist."
      },
      {
        heading: "Apprentice in Verrocchio's Workshop",
        text: "When Leonardo's father showed his son's lifelike drawings to Andrea del Verrocchio, a famous artist in Florence, Verrocchio invited the teenager to join his bustling workshop! There, young Leonardo learned to grind colorful minerals into paint, sculpt bronze statues, build stage scenery, and even hoist heavy church domes. The workshop smelled of linseed oil, sawdust, and creativity. Every corner hummed with new skills to master!"
      },
      {
        heading: "The Angel That Amazed the Master",
        text: "One day, Verrocchio asked young Leonardo to paint a small kneeling angel in the corner of a big painting. Leonardo mixed soft, glowing shades of light and shadow until the angel's curls and silk robe looked astonishingly alive! When Verrocchio stepped back to look, he gasped in admiration. Legend says the master smiled and realized his student's brush had already soared even higher than his own."
      },
      {
        heading: "Secret Mirror-Writing Notebooks",
        text: "Wherever Leonardo went, he carried a leather-bound notebook tucked into his belt so he would never lose a clever idea. Because Leonardo was left-handed, he wrote backward from right to left so his hand would not smudge the wet ink! If you hold his pages up to a mirror, every sentence flips right-side around. Over his lifetime, he filled thousands of pages with drawings, questions, grocery lists, and inventions."
      },
      {
        heading: "Watching the Wings of Birds",
        text: "Nothing fascinated Leonardo more than the graceful flight of birds gliding across the Italian sky. Sometimes he bought caged birds at the market just so he could open the door, watch them leap into the air, and sketch every feather in motion! 'Look how the wing tips bend to catch the breeze,' he whispered to his notebooks. He believed nature was the wisest inventor of all."
      },
      {
        heading: "Studying Flowers, Rivers, and Stars",
        text: "Leonardo refused to guess how the world worked—he wanted to see it with his own eyes! He sketched the spiral patterns of lily petals, mapped the twisting paths of rivers, and wondered why seashells turned up high on mountaintops. He even figured out why the daytime sky looks blue and why the dark part of a crescent moon still glows faintly with sunlight bounced off Earth!"
      },
      {
        heading: "How the Human Body Moves",
        text: "To paint people who looked truly alive, Leonardo studied how bones, joints, and muscles work together like levers and ropes. He drew detailed diagrams of the human hand, the spine, and the beating heart with astonishing accuracy. His famous drawing 'Vitruvian Man' showed how human proportions fit neatly inside both a circle and a square. Science and art were never separate worlds to Leonardo—they were best friends!"
      },
      {
        heading: "Bridges, Gears, and Clever Machines",
        text: "In his notebooks, Leonardo dreamed up ingenious machines far ahead of his time. He sketched a self-supporting wooden bridge that soldiers could assemble in minutes without a single nail or rope! He drew toothed gears, ball bearings to reduce friction, a giant rotating crane, and even a spring-powered wooden cart that could roll forward all by itself—an early ancestor of the modern robot!"
      },
      {
        heading: "Parachutes and Diving Suits",
        text: "What if a person wanted to float safely down from the clouds or walk along the bottom of the sea? Leonardo sketched a pyramid-shaped linen parachute centuries before airplanes ever flew, writing that someone could jump from any height without harm. On another page, he designed a leather diving suit with glass goggles and bamboo breathing tubes! Five hundred years later, brave testers built his parachute—and it really worked!"
      },
      {
        heading: "Dreaming of Flying Machines",
        text: "Inspired by bats and hawks, Leonardo designed soaring gliders and a flapping-wing contraption called an ornithopter, plus a spiraling 'aerial screw' that looked like a distant cousin of a helicopter! He tested wooden wing frames and measured how wind pushed against canvas sails. Although human muscles weren't strong enough to flap heavy wooden wings, his sketches inspired dreamers of flight for generations."
      },
      {
        heading: "A Mechanical Lion for a King",
        text: "Leonardo also loved delighting people with playful engineering! When the King of France visited Italy, Leonardo built a life-sized mechanical lion powered by hidden gears and springs. To everyone's astonishment, the lion stepped smoothly across the royal hall, paused right in front of the king, and opened its chest to reveal a bouquet of golden lilies! The whole room burst into cheers and applause."
      },
      {
        heading: "Painting a Famous Supper",
        text: "In Milan, Leonardo painted 'The Last Supper' directly onto a grand dining hall wall. Instead of posing everyone stiffly in a row, he captured a single dramatic moment full of surprise, expressive hands, and swirling emotion. He used clever perspective lines so the painted room seemed to stretch right out of the real wall! Visitors still stand in quiet awe before its beauty today."
      },
      {
        heading: "The Mysterious Smile of Mona Lisa",
        text: "Of all Leonardo's paintings, none is more famous than the portrait of Lisa Gherardini—the Mona Lisa. Using a soft, smoky shading technique called sfumato, Leonardo blended tiny layers of paint so gently that no brush strokes showed at all. Look at her eyes, and her gentle smile seems to twinkle; look right at her lips, and it shifts softly! Leonardo loved the painting so much he carried it with him on his travels."
      },
      {
        heading: "A Workshop Full of Wonder",
        text: "Even in his later years, living in a peaceful manor house in France invited by King Francis I, Leonardo never stopped sketching, inventing, and asking questions. His tables overflowed with magnifying lenses, fossils, paintbrushes, and wooden models. Friends loved visiting just to hear what new puzzle he was exploring that morning. To Leonardo, every single day was an invitation to discover something marvelous."
      },
      {
        heading: "Never Stop Asking 'Why?'",
        text: "People call Leonardo da Vinci the ultimate Renaissance genius because he poured his whole heart into art, science, music, and engineering alike. Yet his greatest superpower wasn't magic—it was paying close attention! He proved that when you look closely at a falling leaf, a swirling brook, or a bird in flight and ask 'How does that work?', you can unlock wonders nobody has ever imagined before."
      }
    ],
    quiz: [
      {
        q: "What famous portrait with a mysterious smile did Leonardo da Vinci paint?",
        a: "The Mona Lisa",
        wrong: ["Starry Night", "The Great Wave", "American Gothic"]
      },
      {
        q: "Why did Leonardo write backward in mirror-writing in his notebooks?",
        a: "He was left-handed and it kept him from smudging wet ink",
        wrong: ["His pen only worked upside down", "He wanted cats to read it", "He forgot the alphabet"]
      },
      {
        q: "Which future inventions did Leonardo sketch centuries before they were built?",
        a: "Parachutes, diving suits, and flying machines",
        wrong: ["Microwaves and televisions", "Skateboards and scooters", "Video game consoles"]
      },
      {
        q: "What playful mechanical animal did Leonardo build to surprise the King of France?",
        a: "A walking mechanical lion that opened to reveal lilies",
        wrong: ["A flying rubber duck", "A dancing penguin", "A singing giraffe"]
      },
      {
        q: "Where did Leonardo get his best ideas for flying machines and art?",
        a: "By closely observing nature, birds, water, and the human body",
        wrong: ["By reading futuristic comic books", "By guessing with his eyes closed", "By copying blueprints from robots"]
      }
    ]
  },
  {
    id: "marie-curie",
    shelf: "world_history",
    title: "Marie Curie's Glowing Lab",
    badge: "🔬 Nobel Scientist",
    icon: "🔬",
    scene: "night",
    pages: [
      {
        heading: "A Book-Loving Girl in Warsaw",
        text: "In Warsaw, Poland, a curious little girl named Maria Sklodowska loved peering into her father's glass cabinet filled with gleaming brass scales, barometers, and physics tubes. 'What are those shining instruments for, Papa?' she asked eagerly. At just four years old, she taught herself to read so she could explore her family's bookshelves. Even as a child, Maria had a sparkling memory and an unstoppable love for learning."
      },
      {
        heading: "Dreams of Studying Science",
        text: "When Maria grew older, strict rules in Poland did not allow women to attend the local university. Did that stop her? Not for a second! She joined a secret traveling school called the Flying University and worked as a governess to save money for her older sister's medical studies in Paris. 'First you go to Paris, Bronya, and then it will be my turn!' Maria promised with quiet determination."
      },
      {
        heading: "Cold Nights in Paris",
        text: "At twenty-four, Maria moved to Paris, where people called her Marie, and enrolled at the famous Sorbonne University. She lived in a tiny sixth-floor attic room that grew so icy in winter she piled every coat and blanket she owned onto her bed! Still, she studied physics and chemistry late into the night by lamplight. Her hard work paid off when she graduated at the very top of her physics class!"
      },
      {
        heading: "Meeting Pierre Curie",
        text: "While searching for laboratory space to study magnetism, Marie met a brilliant, gentle French physicist named Pierre Curie. The two immediately bonded over their shared passion for experiments, cycling through the countryside, and uncovering nature's secrets. Soon they married and became one of the greatest science teams in history. Side by side in the lab, they cheered on each other's discoveries!"
      },
      {
        heading: "The Mystery of Invisible Rays",
        text: "Around that time, a scientist noticed that a heavy mineral called uranium gave off strange, invisible rays that could fog photographic film even in the dark. Fascinated, Marie decided to investigate where this hidden energy came from. Using a delicate electric meter Pierre had invented, she tested dozens of minerals. 'This energy comes from deep inside the atoms themselves!' Marie realized, coining a brand-new word: radioactivity."
      },
      {
        heading: "Stirring Tons of Pitchblende",
        text: "Marie noticed something astonishing: a dark rocky ore called pitchblende gave off way more energy than uranium alone could explain! That meant an undiscovered, super-powerful element must be hiding inside. Working in a drafty wooden shed with a leaky roof, Marie and Pierre boiled, stirred, and filtered literal tons of pitchblende ore with heavy iron rods. Month after exhausting month, they refused to give up!"
      },
      {
        heading: "A Magical Blue Glow",
        text: "After nearly four years of patient chemistry, Marie and Pierre finally isolated a tiny pinch of pure white powder from mountains of black rock. One evening, they walked back into their dark shed just to check on their glass vials. 'Look, Pierre—they are shining!' Marie whispered in wonder. Like tiny fairy lights in the night, the vials glowed with an eerie, unforgettable soft blue light!"
      },
      {
        heading: "Two New Elements: Polonium and Radium",
        text: "Marie and Pierre had discovered not one, but TWO brand-new elements for the periodic table! Marie proudly named the first element polonium in honor of her homeland, Poland. They named the second, intensely glowing element radium, from the Latin word for ray. Their breakthrough proved that atoms were not solid little marbles—they held incredible hidden energy inside!"
      },
      {
        heading: "History's First Double Nobel Winner",
        text: "In 1903, Marie Curie became the very first woman ever to win a Nobel Prize, sharing the Physics prize with Pierre and Henri Becquerel. Eight years later, in 1911, she won a second Nobel Prize—this time all by herself in Chemistry! That made Marie Curie the very first person in history to win TWO Nobel Prizes in two different sciences, a record of brilliance that still inspires young scientists everywhere."
      },
      {
        heading: "Little Curies on Wheels",
        text: "Marie believed science should always be used to help people. During World War I, she realized X-rays could help doctors spot broken bones and shrapnel quickly, saving thousands of lives. So she learned to drive, outfitted twenty vans with portable X-ray machines nicknamed 'Little Curies,' and trained over a hundred nurses to run them! Marie Curie's courage and kindness lit up the world even brighter than her glowing lab."
      }
    ],
    quiz: [
      {
        q: "What historic honor did Marie Curie become the first person to achieve?",
        a: "Winning TWO Nobel Prizes in two different sciences",
        wrong: ["Walking on the Moon", "Sailing around the world", "Building a pyramid"]
      },
      {
        q: "What two brand-new elements did Marie and Pierre Curie discover?",
        a: "Polonium and radium",
        wrong: ["Gold and silver", "Helium and neon", "Iron and copper"]
      },
      {
        q: "What word did Marie Curie invent to describe the invisible energy coming from atoms?",
        a: "Radioactivity",
        wrong: ["Gravity", "Electricity", "Magnetism"]
      },
      {
        q: "How did Marie Curie use X-rays to help people during World War I?",
        a: "She created mobile X-ray vans called 'Little Curies' for doctors",
        wrong: ["She built X-ray telescopes", "She made glowing toys", "She cooked food with them"]
      }
    ]
  }
];
