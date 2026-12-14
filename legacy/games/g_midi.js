function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
(function () {
  var PUZ = [{
    "g": "###RAFT##MAPLE#RATIONLAD#EATADDICT#NIECE##DONE###",
    "a": ["River floater", "Syrup tree", "Limited share", "Young fella", "Have lunch", "Hooked person", "Sister's daughter", "Finished"],
    "d": ["Snitch", "Each", "Parade vehicle", "Campsite shelter", "Make angry", "Car stereo", "Touch down", "Rink surface"]
  }, {
    "g": "FUSE###INTER##SCALES#TUG#ACT#TEASER##DRONE###KNEE",
    "a": ["Join together", "Bury", "Piano practice", "Pull", "Play part", "Movie preview", "Flying camera", "Leg joint"],
    "d": ["Clenched hand", "Full-length", "Put on, as a play", "Slippery swimmer", "Why", "Movie part", "Oak or maple", "Noah's boat"]
  }, {
    "g": "PALE###ALIAS##PASTOR#ART#NAG#MENACE##DETER###WARM",
    "a": ["Ghostly white", "Fake name", "Church leader", "Museum display", "Pester", "Dennis the ___", "Discourage", "Toasty"],
    "d": ["Daddy", "Morning wake-up call", "On the roster", "Have lunch", "Piano piece", "Speedster", "Bug that makes you sick", "Brand-___"]
  }, {
    "g": "SHAH###TOWER##ENAMEL#WOK#FEW#REFUGE##NASAL###BELL",
    "a": ["Old Iranian ruler", "Tall building", "Tooth coating", "Stir-fry pan", "Not many", "Shelter", "Of the nose", "Ring-a-ling maker"],
    "d": ["Beef ___", "Respect", "Stir from sleep", "Skirt edge", "Say no", "Allowed by law", "Water source", "Fabulous, for short"]
  }, {
    "g": "###WISH##PENCE#HOTTERLIT#ANDENTICE#AGENT##PERK###",
    "a": ["Birthday candle hope", "British coins", "More sizzling", "Turned on, as a lamp", "Plus", "Lure", "Sports rep or spy", "Job bonus"],
    "d": ["Soaked", "Unbroken", "Movie part", "Group of cattle", "Clay worker", "Door swinger", "Jump", "Pen filler"]
  }, {
    "g": "###MESH##SEINE#DENTALBAN#HIMENAMEL#ACTOR##KEEP###",
    "a": ["Netting", "River in Paris", "Of teeth", "Forbid", "That guy", "Tooth coating", "Oscar nominee", "Hold onto"],
    "d": ["Guys", "One or the other", "Slow mover", "Ship's steering wheel", "Congress chamber", "Prom activity", "Bird's bill", "Floor cleaner"]
  }, {
    "g": "###SPAM##BULGE#CAMERAPAN#NETORNATE#EVERY##MERE###",
    "a": ["Junk email", "Swell out", "Phone feature for selfies", "Frying ___", "Hoop's dangler", "Fancy", "Each", "Just a"],
    "d": ["Total", "Lots", "See eye to eye", "Burger patty", "Big sign at a game", "Slice, as a turkey", "Verse", "\"We ___ the champions\""]
  }, {
    "g": "ALUM###LUNAR##ACIDIC#SIT#DUD#DESIRE##DENSE###AGED",
    "a": ["Graduate, for short", "Of the moon", "Sour, like lemon juice", "Dog command", "Firework that fizzles", "Want", "Thick", "Like fine cheese"],
    "d": ["\"Sadly...\"", "Clear-headed", "Joined", "Angry", "Horseback ___", "Hex", "Good ___ (kind act)", "Ocean"]
  }, {
    "g": "RAGE###ALARM##STRAIT#HAD#SOY#REFUTE##NASAL###TELL",
    "a": ["Fury", "Morning wake-up call", "Narrow waterway", "Owned", "Tofu bean", "Prove wrong", "Of the nose", "Say"],
    "d": ["Poison ivy result", "Wedding spot at church", "Veggie patch", "Time period", "Use the wrong way", "Sum", "Shout", "Plump"]
  }, {
    "g": "###MESA##BASIC#HITTERFAR#AGEUPDATE#SPINE##EYED###",
    "a": ["Flat-topped hill", "Simple", "Batter", "Not near", "Birthday number", "Phone download", "Backbone", "Looked at"],
    "d": ["Yoga need", "Big property", "Castle attack", "Farm measure", "One under par", "Glad", "Join together", "Plus"]
  }, {
    "g": "###OPAL##CARVE#MOTIONBOY#MIDERODED#EATER##SLEW###",
    "a": ["October birthstone", "Slice, as a turkey", "Movement", "Son", "Halfway", "Worn away", "Picky ___", "Lots"],
    "d": ["Granola grain", "First coat of paint", "Steer clear of", "Loan", "Road Runner's foe", "Lesson of a story", "Hive dwellers", "Morning moisture on grass"]
  }, {
    "g": "###ITCH##SNARE#CENSORNOW#TWOERASED#WAGED##SLEW###",
    "a": ["Mosquito bite result", "Trap", "Bleep out", "Right away", "Pair", "Wiped out", "Fought, as a war", "Lots"],
    "d": ["Place to stay", "Tried, as food", "Stadium throng", "Superman, e.g.", "Sewer contents", "Reef material", "Headlines", "Use a needle"]
  }, {
    "g": "###POST##CIRCA#SENIORRAN#GUTOUTFIT#OCEAN##FERN###",
    "a": ["Mail", "Around, with a date", "Twelfth grader", "Sprinted", "Instinct", "Clothes for the day", "Atlantic, e.g.", "Leafy shade plant"],
    "d": ["Bowling target", "Starting point", "Talent finder", "Sour", "Middle", "Pasta topper", "Top of a house", "Big supporter"]
  }, {
    "g": "###BATS##MERIT#REGIMEGOD#SEWRUINED#AGAIN##YELL###",
    "a": ["Cave dwellers", "Deserve", "Government", "Zeus, e.g.", "Use a needle", "Wrecked", "One more time", "Shout"],
    "d": ["Plead", "Gotten up", "Clocked", "Beef ___", "Middle", "Blush", "Like an elephant", "Zero"]
  }, {
    "g": "###WISH##PENCE#CUTTERFAR#ENDINSANE#ROUND##MEET###",
    "a": ["Birthday candle hope", "British coins", "Paper slicer, e.g.", "Not near", "Finish", "Wild", "Like a ball", "Track event"],
    "d": ["Soaked", "Mean to", "Movie part", "Group of cattle", "Chase", "Paddled boat", "Solid", "Picnic pest"]
  }, {
    "g": "ECHO###ALOUD##SEPTIC#YAP#VET#RESIDE##RADAR###PERM",
    "a": ["Canyon sound", "Out loud", "___ tank", "Little dog's bark", "Pet doctor", "Live", "Speed trap device", "Curly hairdo"],
    "d": ["A piece of cake", "See-through", "Grass-___", "Not safe", "Split up", "Closet wood", "School semester", "Maple tree fluid"]
  }, {
    "g": "###TENT##HONOR#POTATOARM#METLOADED#ANGEL##SEEN###",
    "a": ["Campsite shelter", "Respect", "French fry source", "Bicep's place", "Ran into", "Full", "Christmas tree topper", "Spotted"],
    "d": ["Toddler", "Tooth coating", "Famous", "Horse gait", "Tribute", "Lying face down", "\"Sadly...\"", "Lion's home"]
  }, {
    "g": "###PAST##TASTE#CENTERFAN#RAMANNUAL#DAISY##ELSE###",
    "a": ["History", "Flavor", "Middle", "Big supporter", "Male sheep", "Once a year", "\"He loves me\" flower", "Otherwise"],
    "d": ["Frying ___", "Off course", "Swipe a base", "School semester", "Sport with love and deuce", "Panama waterway", "Grow dim", "Employ"]
  }, {
    "g": "###FISH##HENCE#VIEWERPIG#ANDASHORE#STEAD##TART###",
    "a": ["Goldfish, e.g.", "Therefore", "TV watcher", "Oinker", "Plus", "On the beach", "Place, in a way", "Sour"],
    "d": ["Charge", "Toward the inside", "Movie part", "Group of cattle", "Farther up", "View", "History", "Granola grain"]
  }, {
    "g": "###PEEP##CANAL#POTATOCRY#METLOOSEN#UNTIL##BEES###",
    "a": ["Chick's sound", "Panama waterway", "French fry source", "Weep", "Ran into", "Untie a bit", "Up to", "Hive dwellers"],
    "d": ["Gentle tap", "Tooth coating", "Gobbled up", "Story line", "Road Runner's foe", "Lying face down", "Golf bag item", "Bro's sibling"]
  }, {
    "g": "###SURF##DINER#RETINAKEG#SETNARROW#OCEAN##THEM###",
    "a": ["Ride waves", "Burger joint", "Part of the eye", "Barrel", "Volleyball move", "Not wide", "Atlantic, e.g.", "Those people"],
    "d": ["Dog command", "All together", "Extend, as a library book", "College house", "Diploma or thermometer unit", "Get to", "Tie in a rope", "Male sheep"]
  }, {
    "g": "###ROAM##MAPLE#TEMPERWED#OREAMIDST#SPARE##HOLY###",
    "a": ["Wander", "Syrup tree", "Short fuse", "Marry", "Mine find", "Surrounded by", "Bowling score", "Sacred"],
    "d": ["Male sheep", "Be against", "Wide awake", "Just a", "Middle", "Song speed", "Laundry", "Not wet"]
  }, {
    "g": "###SASH##CIRCA#MORTALRAP#ILLOPPOSE#ALERT##MERE###",
    "a": ["Pageant ribbon", "Around, with a date", "Human", "Hip-hop music", "Sick", "Be against", "Wide awake", "Just a"],
    "d": ["Knight's title", "Painter, e.g.", "Fish covering", "School corridor", "Penny metal", "Syrup tree", "Wander", "Mine find"]
  }, {
    "g": "TALE###AVIAN##COTTON#KIT#VET#DERIVE##RACER###GERM",
    "a": ["Story", "Birdlike", "T-shirt fabric", "First-aid ___", "Pet doctor", "Get from a source", "Speedster", "Bug that makes you sick"],
    "d": ["Thumb ___", "Steer clear of", "Puppies born together", "Have lunch", "Beginner", "Not ever", "School semester", "Cleaning cloth"]
  }, {
    "g": "EATS###ALIAS##COMPEL#HUB#RAN#DELETE##RENEW###TEXT",
    "a": ["Chows down", "Fake name", "Force", "Wheel's center", "Sprinted", "Erase", "Extend, as a library book", "Phone message"],
    "d": ["Every one", "Out loud", "Logger's cry", "Maple tree fluid", "Calm", "Paint type", "Little salamander", "Allow"]
  }, {
    "g": "###BASS##RURAL#MOTIVECAB#SEWUNUSED#RISEN##LATE###",
    "a": ["Low voice", "Country", "Reason for a crime", "Taxi", "Use a needle", "Brand new", "Up, like dough", "Tardy"],
    "d": ["However", "Gotten up", "Rescued", "Lots", "Strong", "Craze", "Bicep exercise", "Look"]
  }, {
    "g": "###CASH##MANIA#BANNERBID#AGEUSABLE#COMES##KNEE###",
    "a": ["Bills and coins", "Craze", "Big sign at a game", "Auction offer", "Birthday number", "Workable", "Arrives", "Leg joint"],
    "d": ["Soda container", "Historical records", "Castle attack", "Tortoise's racer", "Ma'am, in Paris", "Buffalo", "Male deer", "Spelling contest"]
  }, {
    "g": "###PLAN##BRAVE#HOODIEMIX#DADARISEN#TENOR##EDGY###",
    "a": ["Game ___", "Fearless", "Sweatshirt with a hood", "Stir together", "Pop", "Gotten up", "Singing voice", "Nervous"],
    "d": ["Expert", "Firefighter's tool", "Birdlike", "Must have", "Sport with gloves and a ring", "Given the job", "Buddy", "Tofu bean"]
  }, {
    "g": "###PUTT##GENIE#TRAUMAZOO#SIRERODED#SAVED##THEN###",
    "a": ["Golf tap", "Wish granter", "ER case", "Animal park", "Knight's title", "Worn away", "Rescued", "After that"],
    "d": ["Pod veggie", "Brand new", "Shy", "Rip", "Record track", "Hebrew scripture", "Lemon peel", "Lion's home"]
  }, {
    "g": "ECHO###ALOUD##ROSTER#NUT#RIB#DEVISE##LEVEL###TENT",
    "a": ["Canyon sound", "Out loud", "Team list", "Squirrel's snack", "Barbecue bone", "Come up with", "Flat", "Campsite shelter"],
    "d": ["Make, as money", "Sky puff", "Cheap place to stay", "Not safe", "Get from a source", "Up, like dough", "Pants holder-upper", "Pet doctor"]
  }, {
    "g": "###SENT##PIXIE#VORTEXTIN#ACTIODINE#ELECT##RARE###",
    "a": ["Mailed", "Short haircut", "Whirlpool", "Can metal", "Play part", "Element in table salt", "Vote in", "Barely cooked"],
    "d": ["Knight's title", "Still around", "Sister's daughter", "Phone message", "Think over", "Big violin", "Cake layer", "Rink surface"]
  }, {
    "g": "###MUCH##VENUE#SONATASKY#BIDLIABLE#ALGAE##BLED###",
    "a": ["A lot", "Concert hall, e.g.", "Piano piece", "Where clouds float", "Auction offer", "Responsible", "Pond scum", "Ran, like dye"],
    "d": ["Guys", "Can't", "Adorable one", "Coach, e.g.", "Sea trip", "Talent", "Concrete block", "Not good"]
  }, {
    "g": "###HASH##CASTE#FASTERHIS#REDANIMAL#RENAL##DROP###",
    "a": ["Corned beef ___", "Social class", "Quicker", "Belonging to him", "Stop sign color", "Zoo resident", "Of the kidneys", "Let fall"],
    "d": ["Owns", "Of the stars", "Strong metal", "Group of cattle", "Vegas place", "More refined", "Not easy", "Road guide"]
  }, {
    "g": "###HASH##VISTA#LETTERDEN#REDRADIAL#IVORY##PERK###",
    "a": ["Corned beef ___", "View", "Mail item", "Lion's home", "Stop sign color", "Kind of tire", "Piano key material", "Job bonus"],
    "d": ["Single or double", "Off course", "Strong metal", "Not easy", "Seller", "Go away", "Leaky faucet sound", "Annoy"]
  }, {
    "g": "VISA###ADORE##SERENE#TAR#GAG#LOCATE##WAGER###PERM",
    "a": ["Travel stamp", "Love to pieces", "Calm", "Road goo", "Joke", "Find", "Bet", "Curly hairdo"],
    "d": ["Huge", "Perfect", "Sadness", "\"We ___ the champions\"", "Take part", "Picky ___", "Bug that makes you sick", "Baseball hat"]
  }, {
    "g": "###FAST##TORAH#THRIVEORE#SEEDASHED#OCEAN##REST###",
    "a": ["Quick", "Hebrew scripture", "Flourish", "Mine find", "Look", "Ran quickly", "Atlantic, e.g.", "Nap"],
    "d": ["In favor of", "Gotten up", "Rescued", "You, old-style", "Big research papers", "Copy over", "Smell", "Head topper"]
  }, {
    "g": "###SPUR##PIANO#FOSSILOIL#TOEUNISON#RACER##SLEW###",
    "a": ["Cowboy boot add-on", "Instrument with 88 keys", "Dinosaur bone", "Car fluid", "Foot digit", "All together", "Speedster", "Lots"],
    "d": ["Bro's sibling", "Church leader", "Labor group", "Part in a play", "Cops", "Last", "Not yours", "Use a needle"]
  }, {
    "g": "###LUNA##TOPIC#FATHERWAX#ICEEDIBLE#RENAL##EDGY###",
    "a": ["___ moth", "Subject", "Dad", "Candle stuff", "Rink surface", "Safe to eat", "Of the kidneys", "Nervous"],
    "d": ["Parking ___", "Like a hard climb", "Sister's daughter", "Farm measure", "Exhausting", "Like old jeans", "\"We ___ robbed!\"", "Body of water by the coast"]
  }, {
    "g": "###SWAP##REACH#PETITEAIM#TOWKAISER#INNER##NODE###",
    "a": ["Trade", "Get to", "Small-sized", "Point at the target", "Pull, as a car", "Crusty roll", "Interior", "Network point"],
    "d": ["Volleyball move before a spike", "Server", "Oscar nominee, maybe", "\"That was close!\"", "Jog the memory of", "Instrument with 88 keys", "Related (to)", "\"I ___ what you did there\""]
  }, {
    "g": "###TWIT##WHINE#THENCEGEE#NUNRANGER#OCCUR##WHEY###",
    "a": ["Silly goof", "Complain like a tired toddler", "From there, old-style", "\"Golly!\"", "Sister of the cloth", "Park worker in a flat hat", "Take place", "Curds' partner"],
    "d": ["Most common word in English", "Trophy taker", "Rack up, as fees", "Thirteen-year-old, e.g.", "From where, old-style", "Lead a class", "Get taller", "Fella"]
  }, {
    "g": "LEVY###AXIOM##CASUAL#EMU#RAW#SATIRE##LUNGE###GEEK",
    "a": ["Tax to collect", "Self-evident truth", "Like Friday dress at work", "Australian bird that can't fly", "Like sushi fish", "The Onion's specialty", "Fencing thrust", "Tech whiz"],
    "d": ["Shoe string", "Finals, e.g.", "Seen with the eyes", "\"Who, me?\" reply", "Of the sea", "Big", "Monday through Sunday", "Yank"]
  }, {
    "g": "###NAME##HONEY#BOTTLEEAR#ITSLYRICS#MOORS##SURE###",
    "a": ["What a name tag shows", "Sweetener a bear goes after", "Message holder found on a beach", "Corn unit on the cob", "Belonging to the thing", "Words in a song", "Ties up at the dock", "\"You bet!\""],
    "d": ["Word before \"so fast!\"", "Class clown's goofy behavior", "Turns to a puddle, like a snowman in March", "Sizes up", "Movie genre for Halloween night", "Louisiana swamp", "Shady trees lining old streets", "Heated anger"]
  }, {
    "g": "DATA###IDOLS##AMULET#LIT#DID#NEBULA##DICEY###BEDS",
    "a": ["Phone plan allotment", "Teen bedroom poster subjects", "Lucky charm worn on a chain", "Turned on, like a candle", "Pulled off, as a task", "Cloud of space dust", "Risky", "Bunks and cribs"],
    "d": ["Old phone's rotary part", "Office manager, for short", "Bragged about loudly", "Every last one", "Tempt", "Like most bathroom floors", "Seven of them make a week", "Baby's mealtime cover"]
  }, {
    "g": "SHOO###HAUNT##ALTERS#MOB#AHA#SIGNED##DICED###GETS",
    "a": ["\"Scram, cat!\"", "Spook, like a ghost", "Takes in, as a dress", "Rowdy crowd", "\"I've got it!\"", "Put a name on, like a jersey", "Cut into cubes", "Understands"],
    "d": ["Phony", "Angel rings", "Topped at auction", "Loneliest number", "Hypnotic state", "Bed layer", "Throws in", "Band's booking"]
  }, {
    "g": "###HEAR##CARGO#MADRASBAR#APEOCTANE#SHORT##HONK###",
    "a": ["Catch with your ears", "Ship's load", "Plaid cotton fabric", "Chocolate ___", "Copy", "Gas pump rating", "Not tall", "Goose's call"],
    "d": ["Ate, as for lunch", "Straying off course", "Wide open, like a stunned mouth", "Climbed, like the sun", "Milk container", "Tough-guy", "Nonsense!", "Noah's big boat"]
  }, {
    "g": "###HOME##SEPIA#SIRENSHUE#ROTUPROAR#NERDS##GRAD###",
    "a": ["Where the heart is", "Old-photo brown", "Ambulance wails", "Shade", "Go bad", "Big commotion", "Brainiacs", "Diploma holder"],
    "d": ["That woman", "Carmen and Tosca", "Under 18", "Sunrise direction", "Mountain range", "Awesome", "Put on the wall", "Not divisible by two"]
  }, {
    "g": "PATH###EUROS##GROWTH#SAW#ROB#SEDATE##LITER###PALM",
    "a": ["Garden walkway", "Money in Paris and Rome", "Increase", "Woodworker's cutter", "Hold up, like a bank", "Calm and quiet", "Soda bottle size", "Beach tree"],
    "d": ["Coat hooks on a wall", "Vibes people give off", "Gardener's hand shovel", "\"___ are you?\"", "Rock layers", "Place with room service", "Raised strip along a road", "Chip partner"]
  }, {
    "g": "TACT###SLOOP##ABROAD#RUN#GOB#MELODY##RIDGE###PAYS",
    "a": ["Diplomatic touch", "One-masted sailboat", "Overseas", "Baseball point", "Big glob", "Tune", "Mountain crest", "Picks up the check"],
    "d": ["Old Russian ruler", "Taylor Swift release", "Boxer's rest spot", "Also", "Tiered Asian tower", "Shady", "Playoff rest weeks", "Edge of a cup"]
  }, {
    "g": "SMOG###PORES##AVATAR#NET#LUG#DOCILE##RAVEL###DADS",
    "a": ["City haze", "Skin openings", "Online profile pic", "Tennis divider", "Haul", "Tame", "Tangle", "Pops"],
    "d": ["Bridge length", "Touched, emotionally", "Speech maker", "Obtain", "Spit", "Reigned", "Sets, like Jell-O", "Rotten fellow"]
  }, {
    "g": "##NEW###PIVOT#LATERALAIR#DUOGRADING#STINT###EGG##",
    "a": ["Fresh out of the box", "Basketball footwork move", "Sideways football pass", "What you breathe", "Twosome", "Teacher's weekend chore", "Short stretch on the job", "Omelet need"],
    "d": ["Fertilizer compound", "Night before a holiday", "Choice of phrasing", "Socks come in them", "Trash talk", "Video call delay", "Campfire fuel", "Volleyball save"]
  }, {
    "g": "GALA###AMISS##SOCKET#HUH#SAC#RETAKE##NAMED###GENE",
    "a": ["Black-tie party", "Out of order", "Light bulb holder", "\"Come again?\"", "Pouch, in biology", "Second go at a test", "Called", "DNA unit"],
    "d": ["Deep cut", "Love affair, in French", "Crusty growth on rocks", "Pose a question", "Bagel seed", "Not single", "Hand over", "Game of \"You're it!\""]
  }, {
    "g": "MAMA###OWING##SANDAL#SKI#PAL#ENMITY##GONER###OGRE",
    "a": ["\"___ Mia!\"", "In debt", "Flip-flop cousin", "Slalom gear", "Pen ___ (letter-writing friend)", "Bad blood", "Doomed one", "Shrek, for one"],
    "d": ["Green growth on the north side of a tree", "Up and alert", "Coal country work", "Word in \"rock ___ roll\"", "Wide open, like a hole", "\"See ya ___!\"", "Ancient Greek harp", "Barnyard sound"]
  }, {
    "g": "SAND###PROUD##AGREED#TOM#CUP#NATIVE##LADEN###NETS",
    "a": ["Sandcastle stuff", "Beaming with pride", "\"Deal!\"", "Male turkey", "Coffee mug", "Born there", "Loaded down", "Hockey goals"],
    "d": ["Small quarrel", "Gas in some light bulbs", "Ordinary", "Owed, like a library book", "Make up your mind", "Fluffy comforter cover", "Pig enclosures", "Summer glow"]
  }, {
    "g": "###NOSE##ZONED#SOWINGCON#ODEALIENS#GANGS##ERGO###",
    "a": ["Smelling organ", "Spaced out", "Planting seeds", "Swindle", "Poem of praise", "Space visitors", "Crews", "Hence, in logic"],
    "d": ["This very moment", "Burger toppings that make you cry", "Mails off", "Rim", "City rules for what gets built where", "Like rooftop panels", "Hamster's home", "Sense of self"]
  }, {
    "g": "CLAW###HOGAN##OBEYED#PEN#WOK#STABLE##SPILT###PESO",
    "a": ["Crab's pincher", "Navajo home", "Followed orders", "Ballpoint, e.g.", "Stir-fry pan with a round bottom", "Steady", "Like milk you shouldn't cry over", "Mexican money"],
    "d": ["Karate move", "Earring spots", "Hollywood dealmakers", "Path", "First-day rookie", "American Girl products", "Low-carb diet", "Home-screen icon"]
  }, {
    "g": "###WOES##CHUTE#RHYTHMBAA#LEILINGER#ASCOT##HEED###",
    "a": ["Troubles", "Water park slide", "Drummer's beat", "Lamb's cry", "Hawaiian flower necklace", "Hang around after the party", "Fancy neck scarf", "Pay attention to"],
    "d": ["Toddler's endless question", "Spot to plug in a charger", "Old-time knockout gas", "Big rig", "Shot at winning", "Bump in pay", "Dull and boring", "Thor, for one"]
  }, {
    "g": "###BOTH##RUPEE#SETTLESUP#ILLTRAINS#AGING##TERN###",
    "a": ["The two together", "Money in India", "Agree to a deal out of court", "\"What's ___?\"", "Under the weather", "Amtrak fleet", "Getting older", "Gull's seaside cousin"],
    "d": ["\"Yes, ___...\"", "___ out (choosing not to join)", "Poker player's giveaways", "Back of the foot", "Fix up", "Power spike", "Batting average, e.g.", "Countryside lodge"]
  }, {
    "g": "###COST##NACHO#MENTORMEW#ANTACTIVE#SCONE##HANK###",
    "a": ["Price tag amount", "Cheesy chip", "Trusted guide", "Kitten's sound", "Picnic crasher", "On the go", "Tea-time pastry", "Coil of yarn"],
    "d": ["Soup container", "Eight notes up the scale", "Glowed", "Wrong you can sue over", "Fig ___ (cookie)", "Hot spot for fans", "Smoosh, like potatoes", "Squid's defense"]
  }, {
    "g": "ACID###MAMAS##PRAYED#SAG#CAB#TENURE##SIREN###LEST",
    "a": ["Sour substance in batteries", "Moms", "Said grace", "Droop", "Yellow taxi", "Job security for a professor", "Fire truck wail", "For fear that"],
    "d": ["Guitar speakers", "Gem weight unit", "Pictures", "Sunup to sundown", "Locked tight", "Truth-or-___ picks", "Not straight", "Zero, in soccer"]
  }, {
    "g": "###GOSH##LOTTO#LATTESPUP#EWEESTERS#ATOMS##TYPO###",
    "a": ["\"Golly!\" alternative", "Ticket game with big jackpots", "Coffee shop orders with foam", "Young dog", "Mother sheep", "Fruity chemistry compounds", "Matter's building blocks", "Spelling slip"],
    "d": ["Received", "Playful river swimmers", "Simmers, like a grudge", "Garden waterer", "Portable computer", "Hearty, like a cheer", "Bog fuel", "Moody rock genre"]
  }, {
    "g": "###PUSH##DUNNO#LOTIONNAG#OWEORGANS#EVENS##LADY###",
    "a": ["Door sign opposite PULL", "\"Beats me\"", "Sunscreen, e.g.", "Bug repeatedly", "Have an IOU out", "Heart and lungs", "2, 4 and 6", "Woman of grace"],
    "d": ["Set down", "Labor groups", "Blankets in white", "Sharpen, as a skill", "Stubbornly determined", "Caterpillar, technically", "Christmas carol word", "Whichever"]
  }, {
    "g": "SCAM###HUMAN##OPINED#WIG#EEL#DOODLE##SALVE###TEES",
    "a": ["Fake prize phone call, e.g.", "Not a robot", "Gave a two cents' worth", "Clown's rainbow hairpiece", "Snakelike swimmer at the aquarium", "Notebook margin sketch", "Soothing ointment", "Golf ball holders"],
    "d": ["Netflix offering", "Valentine's Day archer", "Pals, south of the border", "Chess piece, informally", "Haystack hider", "Dig deep into", "Wine sediment", "Oatmeal grain"]
  }, {
    "g": "###ORBS##DWELL#BONSAIMOM#IMPORANGE#ONION##TEND###",
    "a": ["Glowing spheres", "Reside", "Tiny potted tree", "Mother's Day honoree", "Little rascal", "Fruit or color", "Tear-jerking veggie", "Look after, as a garden"],
    "d": ["Possess", "Quit the job", "Point the finger", "Banana peel mishap", "Website address part", "Carried", "Up for debate", "Head bob of agreement"]
  }, {
    "g": "###OARS##MURAL#PATINALAX#SKYOLIVES#SEMIS##TRAM###",
    "a": ["Rowboat pair", "Painting on a building's side", "Green coating on old copper", "Loose, like rules", "Where clouds drift", "Martini garnishes", "Playoff round before the finals", "Ski resort cable car"],
    "d": ["Not home", "Comes up", "Puts in order", "Totally crush it, in slang", "Highest points, mathematically", "More washed out", "Unable to find the way", "Pep"]
  }, {
    "g": "###HERE##SITES#MISHAPSUM#ICYASPECT#KILNS##ICED###",
    "a": ["\"Present!\" alternative", "Web pages", "Small accident", "Bottom line of an addition problem", "Slippery, like a January sidewalk", "Angle of a problem", "Pottery ovens", "Like summer tea"],
    "d": ["___ and hers towels", "Moral code", "Respond", "Catch sight of", "Easy as pie", "Spotify stream", "Bushy-tailed South American monkey", "Finale"]
  }, {
    "g": "###AREA##TRUST#PRESTOCHI#HEMRAPPER#ISLES##BEEP###",
    "a": ["Length times width", "Faith", "\"Ta-da!\" word for a magician", "Greek letter that looks like an X", "Pants edge to take up", "Drake or Eminem", "Small islands", "Microwave's done signal"],
    "d": ["\"We ___ family\"", "Hurries", "Fruity-smelling compound", "Tiny building block of matter", "Three-base hit", "Moon stage", "Baby's bed", "Rally spirit"]
  }, {
    "g": "###HOUR##PAUSE#PASTELARC#CRYHIKERS#EMERY##META###",
    "a": ["Sixty minutes", "Button on a remote", "Soft Easter color", "Rainbow's shape", "Shed tears", "Trail walkers", "___ board (nail file)", "Self-referential"],
    "d": ["Holds onto", "Public protest", "App's audience", "Count (on)", "Ketchup serving at a drive-thru", "Like 2, 3, 5 and 7", "Throat-clearing \"Excuse me\"", "The Roaring Twenties, e.g."]
  }, {
    "g": "###FALL##MOVIE#CORONAFLU#WEDLESSEN#EASED##ANEW###",
    "a": ["Leaf-raking season", "Theater showing", "Sun's glowing ring", "Winter bug", "Got married", "Ease up", "Let up", "From the top"],
    "d": ["Supporting", "Openly declared", "Sheets and towels", "Pencil core", "Chocolate dessert", "Spotless", "Dog's itchy pest", "Hem a skirt, say"]
  }, {
    "g": "###WAIT##PANDA#GOSSIPSUN#WOETICKET#USHER##NEON###",
    "a": ["\"Hold on!\"", "Bamboo-munching bear", "Juicy rumor", "Beach day essential", "Sorrow", "Concert entry", "Theater seat guide", "Bright sign glow"],
    "d": ["Existed", "Pick up the phone", "Numbskull", "Duct ___", "Rain cape", "Outward look", "Shock", "Barbie's beau"]
  }, {
    "g": "###HOGS##PIXEL#DOMINOTAD#DUGELITES#CLUES##HYMN###",
    "a": ["Takes more than a fair share", "Tiny dot on a screen", "Spotted tile that topples", "Smidgen", "Shoveled", "Top players", "Detective's finds", "Church song"],
    "d": ["Object form of \"he\"", "Rust and other oxygen compounds", "Category above species", "Long, tiring trudge", "Medal stand", "Dawdle", "Gadgets and gizmos", "Number of fingers"]
  }, {
    "g": "RANT###ALOHA##MOTELS#POI#LID#FOREGO##NIGHT###BETS",
    "a": ["Angry tirade", "Hawaiian hello", "Roadside stops for the night", "Hawaiian taro paste", "Jar top", "Skip", "When stars come out", "Wagers"],
    "d": ["Skate park slope", "Standoffish", "Idea", "Article before \"end\"", "Claim without proof", "Sense for seeing", "Polka ___", "Tease playfully"]
  }, {
    "g": "###YARD##POSER#NAUSEAFIT#ELMACROSS#CHOPS##EELS###",
    "a": ["Three feet", "Fake who's trying too hard", "Seasick feeling", "In good shape", "Shade tree with toothy leaves", "Clue direction that isn't down", "Karate moves", "Slithery sushi swimmers"],
    "d": ["Second person", "Size up", "Fishing rod spools", "Small sip of whisky", "Beat a cop walks", "Cozy little specialty", "Clock's front", "Photo ___"]
  }, {
    "g": "###NEAT##COMMA#RETAINCAM#ITSOVERLY#MENUS##ANTE###",
    "a": ["Tidy", "Pause mark in a sentence", "Keep", "Doorbell video device", "___ a wrap!", "Too", "Restaurant handouts", "Poker chip to start a hand"],
    "d": ["\"Just kidding!\"", "Messages with subject lines", "Friendship between nations", "Beach glows", "Sidewalk stuff", "Poe's nevermore bird", "Very long, deep sleep", "Regret"]
  }, {
    "g": "##SHE###WHIPS#GRATINGNIP#TOYUNIFORM#GNOME###GEE##",
    "a": ["That girl", "Beats, like cream", "Annoying, like a squeaky voice", "Little bite", "Lego set, e.g.", "Team jersey and pants", "Garden statue with a pointy hat", "\"Wow, thanks!\""],
    "d": ["Molding, like clay", "Chart-topper", "Perfect example", "Twist out water", "Noisy sleeper's sound", "African antelope", "Basketball court spot", "Enemy"]
  }, {
    "g": "###ORCS##SNEAK#CLEAVEIRE#PEWNEEDED#FAVOR##OMEN###",
    "a": ["Tolkien brutes", "Tiptoe", "Split with a big knife", "Wrath", "Sanctuary bench", "Required", "Kind deed", "Sign of things to come"],
    "d": ["Single", "Grim ___", "Gave in", "Slant, like stats", "Shirt arm", "Coffee add-in", "Facts, for short", "Put on, like a coat"]
  }];
  function make(N, cfg) {
    var dayN = function dayN() {
      var _KEY$split$map = KEY.split("-").map(Number),
        _KEY$split$map2 = _slicedToArray(_KEY$split$map, 3),
        y = _KEY$split$map2[0],
        m = _KEY$split$map2[1],
        d = _KEY$split$map2[2];
      return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2026, 10, 4)) / 864e5);
    };
    var pIdx = function pIdx() {
      return (dayN() % PUZ.length + PUZ.length) % PUZ.length;
    };
    var rk = cfg.rk || function () {
      return "bdd:den:midi:" + KEY + ":" + (me ? me.id : "");
    };
    var rr = function rr(c, x, y, w, h, r) {
      c.beginPath();
      if (c.roundRect) c.roundRect(x, y, w, h, r);else c.rect(x, y, w, h);
    };
    var mmss = function mmss(t) {
      return "".concat(Math.floor(t / 60), ":").concat(String(Math.floor(t % 60)).padStart(2, "0"));
    };
    var KB = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM<"];
    var scoreOf = function scoreOf(s) {
      return Math.max(100, 700 + Math.round(300 * Math.max(0, 1 - s.el / 900)) - (s.checked ? 150 : 0));
    };
    function words(p) {
      var blk = function blk(i) {
          return p.g[i] === "#";
        },
        W = [],
        num = {};
      var n = 0;
      for (var i = 0; i < N * N; i++) {
        if (blk(i)) continue;
        var r = Math.floor(i / N),
          c = i % N;
        var ac = (c === 0 || blk(i - 1)) && c + 2 < N && !blk(i + 1) && !blk(i + 2);
        var dn = (r === 0 || blk(i - N)) && r + 2 < N && !blk(i + N) && !blk(i + 2 * N);
        if (ac || dn) num[i] = ++n;
        if (ac) {
          var cells = [];
          for (var k = c; k < N && !blk(r * N + k); k++) cells.push(r * N + k);
          W.push({
            dir: 0,
            cells: cells,
            n: n
          });
        }
        if (dn) {
          var _cells = [];
          for (var _k = r; _k < N && !blk(_k * N + c); _k++) _cells.push(_k * N + c);
          W.push({
            dir: 1,
            cells: _cells,
            n: n
          });
        }
      }
      var a = 0,
        d = 0;
      W.forEach(function (w) {
        w.clue = w.dir ? p.d[d++] : p.a[a++];
      });
      return {
        W: W,
        num: num
      };
    }
    defGame(Object.assign({
      key: "midi",
      name: "The Midi",
      icon: "📰",
      max: 1000,
      cat: "den",
      puzzle: true,
      blurb: "Daily: a 7×7 crossword.",
      how: "A 7×7 crossword, a step up from the Mini. Tap a square to pick it; tap it again to switch between Across and Down. The clue shows above the keyboard; tap the arrows on either side to jump between clues. Type to fill in. Check marks any wrong squares red, but it costs 150 points, so only if you're stuck. One puzzle a day, the same for everyone. Score: 700 for solving plus up to 300 for speed (it fades over 15 minutes).",
      reset: function reset(G) {
        var p = cfg.puz ? cfg.puz() : PUZ[pIdx()],
          _words = words(p),
          W = _words.W,
          num = _words.num,
          s = G.s = {
            p: p,
            W: W,
            num: num,
            cur: 0,
            dir: 0,
            msg: "",
            msgT: 0,
            btns: [],
            postT: 0,
            wrong: []
          };
        var r = store.get(rk());
        if (r && r.fill) Object.assign(s, {
          fill: r.fill,
          el: r.el || 0,
          done: r.done,
          posted: r.posted,
          checked: r.checked,
          st: r.st
        });else Object.assign(s, {
          fill: Array(N * N).fill(""),
          el: 0,
          done: false,
          checked: false
        });
        s.cur = W[0].cells.find(function (i) {
          return !s.fill[i];
        });
        if (s.cur === undefined) s.cur = W[0].cells[0];
      },
      persist: function persist(G) {
        var s = G.s;
        store.set(rk(), {
          fill: s.fill,
          el: s.el,
          done: s.done,
          posted: s.posted,
          checked: s.checked,
          st: s.st,
          score: s.done ? scoreOf(s) : 0
        });
      },
      word: function word(s, i, dir) {
        return s.W.find(function (w) {
          return w.dir === dir && w.cells.includes(i);
        });
      },
      curWord: function curWord(s) {
        return this.word(s, s.cur, s.dir) || this.word(s, s.cur, 1 - s.dir);
      },
      info: function info(G) {
        var s = G.s,
          sc = scoreOf(s);
        return {
          score: sc,
          title: s.checked ? "Solved!" : "Solved it clean! 🐶",
          sub: "The Midi in ".concat(mmss(s.el)).concat(s.checked ? " (used Check)" : "", ". ").concat(sc, " pts."),
          share: "The Midi #".concat(dayN() + 1, " \u23F1\uFE0F ").concat(mmss(s.el)).concat(s.checked ? " ✔️" : "")
        };
      },
      jump: function jump(G, step) {
        var s = G.s,
          w = this.curWord(s),
          k = s.W.indexOf(w),
          nw = s.W[(k + step + s.W.length) % s.W.length];
        s.dir = nw.dir;
        s.cur = nw.cells.find(function (i) {
          return !s.fill[i];
        });
        if (s.cur === undefined) s.cur = nw.cells[0];
      },
      advance: function advance(G) {
        var s = G.s,
          w = this.curWord(s),
          at = w.cells.indexOf(s.cur);
        var nxt = w.cells.slice(at + 1).find(function (i) {
          return !s.fill[i];
        });
        if (nxt !== undefined) {
          s.cur = nxt;
          return;
        }
        if (w.cells.every(function (i) {
          return s.fill[i];
        })) {
          for (var d = 1; d <= s.W.length; d++) {
            var nw = s.W[(s.W.indexOf(w) + d) % s.W.length],
              b = nw.cells.find(function (i) {
                return !s.fill[i];
              });
            if (b !== undefined) {
              s.dir = nw.dir;
              s.cur = b;
              return;
            }
          }
        } else if (at < w.cells.length - 1) s.cur = w.cells[at + 1];
      },
      press: function press(G, k) {
        var s = G.s;
        if (s.done) return;
        if (k === "<") {
          if (s.fill[s.cur]) s.fill[s.cur] = "";else {
            var w = this.curWord(s),
              at = w.cells.indexOf(s.cur);
            if (at > 0) {
              s.cur = w.cells[at - 1];
              s.fill[s.cur] = "";
            }
          }
          s.wrong = s.wrong.filter(function (i) {
            return i !== s.cur;
          });
          return this.persist(G);
        }
        s.fill[s.cur] = k;
        s.wrong = s.wrong.filter(function (i) {
          return i !== s.cur;
        });
        if (s.fill.every(function (f, i) {
          return s.p.g[i] === "#" || f;
        })) {
          if (s.fill.every(function (f, i) {
            return s.p.g[i] === "#" || f === s.p.g[i];
          })) {
            s.done = true;
            s.postT = 1.2;
            s.msg = "Solved!";
            s.msgT = 1.5;
            G.sfx("win");
            this.persist(G);
            return;
          }
          s.msg = "Not quite. Something's off.";
          s.msgT = 1.8;
          G.buzz();
        }
        this.advance(G);
        this.persist(G);
      },
      check: function check(G) {
        var s = G.s;
        if (s.done) return;
        s.checked = true;
        s.wrong = s.fill.map(function (f, i) {
          return f && f !== s.p.g[i] ? i : -1;
        }).filter(function (i) {
          return i >= 0;
        });
        s.msg = s.wrong.length ? "".concat(s.wrong.length, " square").concat(s.wrong.length === 1 ? " is" : "s are", " wrong") : "Everything so far is right";
        s.msgT = 1.8;
        this.persist(G);
      },
      update: function update(G, dt) {
        var _this = this;
        var s = G.s;
        if (cfg.race && !s.st) return;
        if (!s.done) {
          s.el = cfg.race ? (Date.now() - s.st) / 1000 : s.el + dt;
          s.ck = (s.ck || 0) + dt;
          if (s.ck > 2) {
            s.ck = 0;
            this.persist(G);
          }
        }
        if (s.msgT > 0) s.msgT -= dt;
        if (s.done && !s.posted && s.postT > 0) {
          s.postT -= dt;
          if (s.postT <= 0) {
            s.posted = true;
            this.persist(G);
            (cfg.post || function (G, s) {
              return G.post(scoreOf(s), _this.info(G));
            })(G, s);
          }
        }
      },
      draw: function draw(G, c) {
        var s = G.s,
          dk = G.dark(),
          ink = dk ? "#fff" : "#121213",
          W = G.W,
          H = G.H;
        s.btns = [];
        c.fillStyle = dk ? "#121213" : "#fff";
        c.fillRect(0, 0, W, H);
        if (cfg.race && !s.st) {
          c.fillStyle = ink;
          c.textAlign = "center";
          c.textBaseline = "middle";
          c.font = "700 24px ".concat(G.UI);
          c.fillText("⚔️ Face-off", W / 2, H * 0.28);
          c.font = "500 15px ".concat(G.UI);
          cfg.intro().forEach(function (t, i) {
            return c.fillText(t, W / 2, H * 0.28 + 40 + i * 24, W - 40);
          });
          var bw = Math.min(240, W - 60);
          s.btns.push(Object.assign(G.pill(c, W / 2 - bw / 2, H * 0.28 + 60 + cfg.intro().length * 24, bw, 50, "Start the clock", true), {
            k: "go"
          }));
          return;
        }
        var kbH = s.done ? 0 : Math.min(176, H * 0.27),
          clueH = 54,
          barH = 34;
        var size = Math.min(W - 24, H - kbH - clueH - barH - 24),
          cs = size / N,
          gx = (W - size) / 2,
          gy = barH + 4;
        c.fillStyle = ink;
        c.font = "600 15px ".concat(G.UI);
        c.textAlign = "left";
        c.textBaseline = "middle";
        c.fillText("⏱ " + mmss(s.el), 14, barH / 2 + 2);
        if (!s.done) s.btns.push(Object.assign(G.pill(c, W - 96, 4, 84, barH - 6, "Check"), {
          k: "chk"
        }));
        var w = s.done ? null : this.curWord(s);
        for (var i = 0; i < N * N; i++) {
          var r = Math.floor(i / N),
            col = i % N,
            x = gx + col * cs,
            y = gy + r * cs;
          if (s.p.g[i] === "#") {
            c.fillStyle = dk ? "#000" : "#121213";
            c.fillRect(x, y, cs, cs);
            continue;
          }
          c.fillStyle = i === s.cur && !s.done ? "#ffda00" : w && w.cells.includes(i) ? dk ? "#2e4a6b" : "#a7d8ff" : dk ? "#1e1e20" : "#fff";
          c.fillRect(x, y, cs, cs);
          if (s.num[i]) {
            c.fillStyle = i === s.cur && !s.done ? "#121213" : ink;
            c.font = "500 ".concat(Math.round(cs * 0.26), "px ").concat(G.UI);
            c.textAlign = "left";
            c.textBaseline = "top";
            c.fillText(s.num[i], x + 2.5, y + 2);
          }
          if (s.fill[i]) {
            c.fillStyle = s.wrong.includes(i) ? "#e0312b" : s.done ? "#2b6cb0" : i === s.cur ? "#121213" : ink;
            c.font = "600 ".concat(Math.round(cs * 0.58), "px ").concat(G.UI);
            c.textAlign = "center";
            c.textBaseline = "middle";
            c.fillText(s.fill[i], x + cs / 2, y + cs * 0.58);
            if (s.wrong.includes(i)) {
              c.strokeStyle = "#e0312b";
              c.lineWidth = 1.5;
              c.beginPath();
              c.moveTo(x + 3, y + cs - 3);
              c.lineTo(x + cs - 3, y + 3);
              c.stroke();
            }
          }
          s.btns.push({
            x: x,
            y: y,
            w: cs,
            h: cs,
            cell: i
          });
        }
        c.strokeStyle = dk ? "#555" : "#121213";
        c.lineWidth = 1;
        for (var k = 0; k <= N; k++) {
          c.beginPath();
          c.moveTo(gx + k * cs, gy);
          c.lineTo(gx + k * cs, gy + size);
          c.stroke();
          c.beginPath();
          c.moveTo(gx, gy + k * cs);
          c.lineTo(gx + size, gy + k * cs);
          c.stroke();
        }
        c.lineWidth = 2;
        c.strokeRect(gx, gy, size, size);
        var cy = s.done ? gy + size + 10 : Math.max(gy + size + 10, H - kbH - clueH + 2);
        if (!s.done) {
          c.fillStyle = dk ? "#2e4a6b" : "#dbeefe";
          rr(c, 12, cy, W - 24, clueH - 6, 8);
          c.fill();
          c.fillStyle = ink;
          c.font = "700 22px ".concat(G.UI);
          c.textAlign = "center";
          c.textBaseline = "middle";
          c.fillText("‹", 30, cy + (clueH - 6) / 2);
          c.fillText("›", W - 30, cy + (clueH - 6) / 2);
          s.btns.push({
            x: 12,
            y: cy,
            w: 40,
            h: clueH - 6,
            k: "prev"
          }, {
            x: W - 52,
            y: cy,
            w: 40,
            h: clueH - 6,
            k: "next"
          });
          var lab = "".concat(w.n).concat(w.dir ? "D" : "A", "  ").concat(w.clue);
          var sz = 16;
          for (; sz > 11; sz--) {
            c.font = "600 ".concat(sz, "px ").concat(G.UI);
            if (c.measureText(lab).width < W - 110) break;
          }
          c.fillText(lab, W / 2, cy + (clueH - 6) / 2, W - 110);
          s.btns.push({
            x: 52,
            y: cy,
            w: W - 104,
            h: clueH - 6,
            k: "flip"
          });
          var ky = H - kbH,
            kh = (kbH - 12) / 3 - 6,
            kw = (W - 12) / 10 - 5;
          KB.forEach(function (row, r) {
            var keys = row.split(""),
              wide = function wide(k) {
                return k === "<" ? kw * 1.5 + 2.5 : kw;
              };
            var tw = keys.reduce(function (a, k) {
              return a + wide(k) + 5;
            }, -5);
            var x = (W - tw) / 2;
            keys.forEach(function (k) {
              var ww = wide(k),
                yy = ky + 4 + r * (kh + 6);
              rr(c, x, yy, ww, kh, 5);
              c.fillStyle = dk ? "#818384" : "#d3d6da";
              c.fill();
              c.fillStyle = ink;
              c.font = "700 16px ".concat(G.UI);
              c.textAlign = "center";
              c.textBaseline = "middle";
              c.fillText(k === "<" ? "⌫" : k, x + ww / 2, yy + kh / 2 + 1);
              s.btns.push({
                x: x,
                y: yy,
                w: ww,
                h: kh,
                key: k
              });
              x += ww + 5;
            });
          });
        } else if (s.posted) {
          var _bw = Math.min(240, W - 60);
          s.btns.push(Object.assign(G.pill(c, W / 2 - _bw / 2, cy + 6, _bw, 48, "See results", true), {
            k: "res"
          }));
        }
        if (s.msgT > 0 && s.msg) {
          c.save();
          c.globalAlpha = Math.min(1, s.msgT * 2);
          c.font = "600 15px ".concat(G.UI);
          var mw = c.measureText(s.msg).width + 30;
          c.fillStyle = ink;
          rr(c, W / 2 - mw / 2, gy + size / 2 - 19, mw, 38, 6);
          c.fill();
          c.fillStyle = dk ? "#121213" : "#fff";
          c.textAlign = "center";
          c.fillText(s.msg, W / 2, gy + size / 2 + 1);
          c.restore();
        }
      },
      tap: function tap(G, x, y) {
        var s = G.s,
          b = s.btns.find(function (b) {
            return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
          });
        if (!b) return;
        if (b.k === "go") {
          s.st = Date.now();
          return this.persist(G);
        }
        if (b.k === "res") return cfg.res ? cfg.res(G) : G.results(this.info(G));
        if (s.done) return;
        if (b.cell !== undefined) {
          if (b.cell === s.cur) {
            if (this.word(s, s.cur, 1 - s.dir)) s.dir = 1 - s.dir;
          } else {
            s.cur = b.cell;
            if (!this.word(s, s.cur, s.dir)) s.dir = 1 - s.dir;
          }
          return;
        }
        if (b.key) return this.press(G, b.key);
        if (b.k === "chk") return this.check(G);
        if (b.k === "prev") return this.jump(G, -1);
        if (b.k === "next") return this.jump(G, 1);
        if (b.k === "flip" && this.word(s, s.cur, 1 - s.dir)) s.dir = 1 - s.dir;
      },
      onKey: function onKey(G, k, d) {
        if (!d) return;
        var s = G.s;
        if (s.done || cfg.race && !s.st) return;
        if (k === "Backspace") return this.press(G, "<");
        if (/^[a-z]$/i.test(k)) return this.press(G, k.toUpperCase());
        if (k === "Enter" || k === "Tab") return this.jump(G, 1);
        var mv = {
          ArrowLeft: [0, -1],
          ArrowRight: [0, 1],
          ArrowUp: [1, -N],
          ArrowDown: [1, N]
        }[k];
        if (mv) {
          if (s.dir !== mv[0] && this.word(s, s.cur, mv[0])) {
            s.dir = mv[0];
            return;
          }
          var i = s.cur + mv[1];
          while (i >= 0 && i < N * N && s.p.g[i] === "#" && (mv[0] || Math.floor(i / N) === Math.floor(s.cur / N))) i += mv[1];
          if (i >= 0 && i < N * N && s.p.g[i] !== "#" && (mv[0] || Math.floor(i / N) === Math.floor(s.cur / N))) s.cur = i;
        }
      }
    }, cfg.def || {}));
  }
  make(7, {});
  var face = function face() {
    return typeof stats !== "undefined" && stats && stats.lastFace || null;
  };
  make(5, {
    race: true,
    rk: function rk() {
      return "bdd:face:" + ((face() || {}).week || "") + ":" + (me ? me.id : "");
    },
    puz: function puz() {
      var f = face(),
        wk = f ? Math.round((Date.parse(f.week) - Date.UTC(2026, 9, 5)) / 6048e5) : 0,
        m = MINIS[1 + (wk % 25 + 25) % 25];
      var blk = {
          A: [0, 24],
          B: [4, 20],
          C: [0, 4, 20, 24]
        }[m.p],
        g = Array(25).fill("#"),
        d = [];
      var _loop = function _loop(r) {
        var row = _toConsumableArray(Array(5).keys()).map(function (c) {
          return r * 5 + c;
        }).filter(function (i) {
          return !blk.includes(i);
        });
        row.forEach(function (i, j) {
          return g[i] = m.a[r][j].toUpperCase();
        });
      };
      for (var r = 0, k = 0; r < 5; r++) {
        _loop(r);
      }
      for (var i = 0; i < 25; i++) if (g[i] !== "#" && (i < 5 || g[i - 5] === "#")) d.push(m.cd[i % 5]);
      return {
        g: g.join(""),
        a: m.ca,
        d: d
      };
    },
    intro: function intro() {
      var f = face();
      return ["Last week ended in a tie" + (f ? ": " + f.names.join(" vs ") : "") + ".", "One Mini. Fastest solve wins the week.", "The clock keeps running if you leave.", "A Check adds 30 seconds."];
    },
    post: function post(G, s) {
      return sendFaceOff(Math.max(1, Math.floor(s.el)), !!s.checked);
    },
    res: function res() {
      return show("scores");
    },
    def: {
      key: "face",
      name: "Face-off",
      icon: "⚔️",
      cat: "scores",
      blurb: "",
      max: 0,
      how: "Last week ended in a tie, so the tied players race the same Mini. Tap Start when you're ready: the clock runs on real time, even if you leave the app. Fastest solve wins the week; using Check adds 30 seconds. Dead-even times go to the tiebreak (most daily crowns that week)."
    }
  });
})();