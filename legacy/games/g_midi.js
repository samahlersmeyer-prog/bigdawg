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
    "g": "AQUA###CURLS##EAGLES#SKI#CUP#ENSURE##GORGE###SEEK",
    "a": ["Blue-green shade", "Bicep exercise reps", "Philadelphia NFL team", "Hit the slopes", "Coffee holder", "Make certain", "Deep canyon", "Hide-and-___"],
    "d": ["Top cards in many games", "Earth tremor", "Pushing someone to act", "Every last bit", "Safe and sound", "Sudden rush", "Quick look", "Distress signal"]
  }, {
    "g": "###NAME##BORED#MATINGMIN#SUEIMAGES#SINUS##SCAM###",
    "a": ["Moniker", "Restless and dull", "___ season (spring, for birds)", "Shortest time, for short", "Go to court against", "Pictures", "Nose cavity", "Con"],
    "d": ["In no way", "Comes up", "Restaurant lists", "Advantage", "Monkey's snack", "Copycat", "Fail to hit", "Bubble ___"]
  }, {
    "g": "BASH###LITER##ADORED#HEN#CAD#DEVOTE##SIREN###EDDY",
    "a": ["Big party", "Soda bottle size", "Loved dearly", "Egg layer", "Rude man", "Give fully, as time", "Ambulance sound", "Swirl in a stream"],
    "d": ["Boring", "Helped", "Rolling ___", "Not him", "Vinyl disc", "Out of style", "Say it isn't so", "Compete"]
  }, {
    "g": "HALO###IRONS##LINEUP#LAG#LUG#SETTLE##ROAST###ONES",
    "a": ["Angel's ring", "Some golf clubs", "Batting order", "Fall behind", "Carry with effort", "Agree on a deal", "Sunday dinner meat", "Small bills"],
    "d": ["Small mountain", "Opera solos", "Not as short", "Single", "Ruler in old Turkey", "Heartbeat", "Understands", "Also"]
  }, {
    "g": "###HOST##RARER#SADDLEBUN#ELKRIDERS#ATOMS##DEMO###",
    "a": ["Party thrower", "Less common", "Horse seat", "Hot dog holder", "Big deer", "Bus passengers", "Tiny building blocks", "Sample version"],
    "d": ["Ate, as lunch", "Restaurant requests", "Puts on the market", "Long hike", "Out of nowhere", "Hotel room with a living area", "Pitt of film", "Moody music style"]
  }, {
    "g": "###POMP##MURAL#RETAKECON#TEAAUTHOR#STAIR##KELP###",
    "a": ["Royal splendor", "Wall-sized painting", "Second shot at a school photo", "Downside", "Afternoon cuppa", "Book writer", "One step up", "Seaweed"],
    "d": ["Set down", "Speechmaker", "Manufacturer", "Urgent request", "In the mind", "Way to go", "Wooden barrel", "Trendy"]
  }, {
    "g": "RUSH###ASCOT##CHEWED#KEN#NOR#RESUME##SIRED###PESO",
    "a": ["Hurry", "Fancy neckwear", "Gnawed", "Barbie's guy", "Neither's partner", "Job-hunt document", "Fathered, as a foal", "Mexican money"],
    "d": ["Coat holder", "Theater helper", "Parts of a play", "In what way", "Time in office", "Rounded roofs", "Do over", "Small drink"]
  }, {
    "g": "###GIRL##MEDIA#MOTIFSEAR#OFTDRAFTS#ISLES##THEY###",
    "a": ["Daughter", "News outlets", "Repeated themes", "Hearing organ", "Often, in poems", "Early versions", "Small islands", "Them, as a subject"],
    "d": ["Go and bring back", "Fools", "Guitar licks", "Bringing up the rear", "Team spirit", "Swamp", "Fix a draft", "Elfin"]
  }, {
    "g": "##AND###GREET#PARTNERATE#SEADESTINY#STATS###SPY##",
    "a": ["Joining word", "Say hi to", "Teammate", "Chowed down", "Atlantic or Pacific", "Fate", "Box score numbers", "James Bond, e.g."],
    "d": ["Police pickups", "Soccer goal", "Mass per volume", "Fence openings", "13 to 19 year olds", "Lily ___", "Sunbeam", "Water source in a kitchen"]
  }, {
    "g": "###NUMB##SONAR#NEWBIESAC#OLDACTORS#SHOWN##SORE###",
    "a": ["Without feeling", "Sub's sound system", "Rookie", "Pouch", "Aged", "Movie stars", "Displayed", "Achy"],
    "d": ["At this moment", "Not yet here", "Sends letters", "Raised, as dogs", "Area", "Chip with cheese", "Lip", "Be in debt"]
  }, {
    "g": "###GASP##MOTTO#MATTERWIN#APTANTICS#TORCH##TRAY###",
    "a": ["Sharp breath", "Slogan", "Stuff", "Victory", "Fitting", "Silly stunts", "Olympic flame holder", "Cafeteria carrier"],
    "d": ["Received", "Add to an email", "Stairs", "Harbor", "Repeated phrase", "Under 18", "Bulb unit", "Slippery"]
  }, {
    "g": "###ORCS##BUILT#MORGUERAT#GEMECHOES#AHEAD##PORK###",
    "a": ["Tolkien monsters", "Made", "Place in a crime show", "Pack ___", "Jewel", "Sounds in a canyon", "Winning", "Pig meat"],
    "d": ["Belonging to us", "Fixed, as a game", "Hints", "Flower stalk", "Bug", "Tough-guy", "Harvest", "Acorn tree"]
  }, {
    "g": "CLAW###HOGAN##OBEYED#PEN#AIR#STARVE##SHEEP###ADDS",
    "a": ["Cat's nail", "Wrestler Hulk", "Followed orders", "Writing tool", "Breathe it", "Go hungry", "Wool source", "Totals up"],
    "d": ["Cut", "Ear parts", "Spies", "Path", "Got close", "Jumped in", "Gym count", "I get it!"]
  }, {
    "g": "###MASK##TABLE#LAYOUTBOT#AGOOTTERS#STOOD##SOON###",
    "a": ["Halloween face cover", "Dinner spot", "Floor plan", "Automated chat helper", "Back in time", "Playful river animals", "Rose to one's feet", "Before long"],
    "d": ["Month after April", "On the ship", "Slow garden crawlers", "Low-carb diet", "Ink on skin", "Lottery game", "Manager", "Forever and a day"]
  }, {
    "g": "###DUAL##PANDA#PAYDAYMET#OPSORIENT#BINGE##SLAG###",
    "a": ["Twofold", "Bamboo eater", "Friday for many workers", "Was introduced to", "Photo ___", "Get your bearings", "Watch all at once", "Furnace waste"],
    "d": ["24 hours", "Untied", "Adjust", "Puts down", "Green coat on copper", "Danger", "Crowds", "Omelet need"]
  }, {
    "g": "LAMB###AMOUR##MELTED#ANT#MOW#DECADE##NUDGE###BEEP",
    "a": ["Baby sheep", "Love affair", "Thawed", "Tiny colony insect", "Cut the lawn", "Ten years", "Gentle push", "Horn sound"],
    "d": ["Tibetan monk", "Change, as the Constitution", "Melted, like lava", "Yet", "Done again, as a film", "Duck", "Cry", "Bear baby"]
  }, {
    "g": "###CENT##MANOR#TUNDRALIT#UMPEATERS#GROVE##SANE###",
    "a": ["Penny", "Country estate", "Frozen Arctic plain", "Glowing, like a candle", "Baseball official, for short", "Diners", "Orange orchard", "Of sound mind"],
    "d": ["Is able to", "Tough it out", "Usual standards", "Mouse catcher", "Sheep meat", "Princess's headpiece", "A table has four", "Night before"]
  }, {
    "g": "###WHIM##SHONE#LAYMANRIM#ENDEMPIRE#FILMS##STEP###",
    "a": ["Sudden urge", "Glowed", "Non-expert", "Edge of a cup", "Wrap up", "Big realm", "Movies", "Stair"],
    "d": ["For what reason", "Home runs", "Silly", "Fix", "Free taste", "Cap", "Game officials", "Little devil"]
  }, {
    "g": "ACID###CONIC##HOLDUP#EKE#PAL#STROVE##SOLES###EAST",
    "a": ["Lemon juice, chemically", "Shaped like a party hat", "Delay", "___ out a win", "Best bud", "Worked hard", "Feet bottoms", "Where the sun rises"],
    "d": ["Dull pain", "Chefs", "Small bays", "Pulled off", "Small dome on a roof", "Blacktops", "So as to avoid", "Fish eggs"]
  }, {
    "g": "UNDO###SERUM##EXOTIC#SUN#ROB#SESAME##SIGMA###TEAM",
    "a": ["Reverse", "Vaccine liquid", "Foreign", "Daytime star", "Steal from", "Bun seeds", "Letter after rho", "Squad"],
    "d": ["Puts to work", "Link", "Flying cameras", "Not home", "Desert illusion", "Punctuation mark", "Ray of light", "Take a seat"]
  }, {
    "g": "###OWLS##SWOOP#DENOTEFIN#DUDISSUES#ACORN##TORN###",
    "a": ["Night birds", "Dive down", "Indicate", "Shark part", "Flop", "Magazine copies", "Squirrel snack", "Ripped"],
    "d": ["Have", "Like a log cabin", "Water lily", "Went fast", "Motion detector", "70s dance", "Italian car", "Vase"]
  }, {
    "g": "SEAM###ANGER##GARNET#ACE#CHI#TESTED##SPORE###AREA",
    "a": ["Stitch line", "Rage", "January birthstone", "Serve nobody returns", "Tai ___", "Tried out", "Fern seed", "Zone"],
    "d": ["Long story", "Pass, as a law", "Says yes", "Gentlemen", "Parish priest", "Not here", "Thought", "Health resort"]
  }, {
    "g": "###MAPS##MACRO#CANCELMAD#USEACROSS#SHAPE##TEST###",
    "a": ["Atlas pages", "Big-picture", "Call off", "Upset", "Utilize", "Opposite of down", "Circle or square", "Midterm, e.g."],
    "d": ["Fellow", "Blame", "Push", "Shoe bottom", "Plaid cotton", "Hidden stash", "Ship pole", "Choose"]
  }, {
    "g": "###HUSH##PINTO#MASTERMAT#RANATRIUM#STOLE##SELL###",
    "a": ["Quiet!", "Spotted horse", "Bedroom type", "Yoga pad", "Jogged", "Open lobby", "Took", "Market"],
    "d": ["Not hers", "False", "Hot vapor", "Car honker", "Guard duty", "Not glossy", "Sunday service, for some", "Under the weather"]
  }, {
    "g": "###ARMS##BREAK#PLEASEFRO#ROWLINDEN#ADDED##KEEN###",
    "a": ["Weapons", "Recess", "Magic word", "To and ___", "Line", "Lime tree", "Put in", "Eager"],
    "d": ["Exist", "Raised", "Bricklayer", "Slant", "Fair-haired", "Lion group", "Criticism", "Cozy room with a TV"]
  }, {
    "g": "MASH###ETHER##STAYED#HID#MUD#CORONA##WAVED###MESS",
    "a": ["Smash", "Upper air", "Didn't leave", "Kept secret", "Dirt plus water", "Sun's halo", "Said bye", "Kid's bedroom, often"],
    "d": ["Screen material", "Top-floor storage", "Groundhog's sight", "Hi there", "Take off", "Sand hills", "Fathers", "Billy goat's cousin"]
  }, {
    "g": "###HERB##RADIO#RESIGNPOD#TIEAMUSED#RACED##KNEW###",
    "a": ["Basil", "FM device", "Quit", "Pea holder", "Necktie", "Entertained", "Ran fast", "Understood"],
    "d": ["Holds", "Revised", "Stiff", "Dog treat", "Cut back", "___ numeral", "Playground spot", "Hem, maybe"]
  }, {
    "g": "EARL###GREED##GENDER#SAT#MAP#SALIVA##LASER###WENT",
    "a": ["British noble", "Wanting too much", "Boy or girl", "Was seated", "Directions guide", "Spit", "Pointer for a cat", "Took off"],
    "d": ["Breakfast item", "Regions", "Leased place", "Guided", "End", "Black bird", "Piece", "Rule"]
  }, {
    "g": "###FEET##CONDO#MARTINDAM#ICEIMPART#AMUSE##LASH###",
    "a": ["Twelve inches each", "Apartment you own", "Bird or Steve", "Beaver build", "Frozen water", "Pass on", "Entertain", "Eyelid hair"],
    "d": ["Supporting", "Whole", "Decree", "Sound quality", "College grounds", "Mom", "Phone face", "Volcano dust"]
  }, {
    "g": "###WEAR##MANGO#TASTESWAR#ANYELICIT#PENAL##TSAR###",
    "a": ["Have on", "Tropical fruit", "Flavors", "Conflict", "Some", "Draw out", "Of punishment", "Russian emperor"],
    "d": ["Existed", "Involve", "Real estate pro", "Pinkish", "Boat dock", "Stories", "Cried", "Auto"]
  }, {
    "g": "AMPS###POLAR##PLAYER#SET#FUR#SENILE##DINED###BEDS",
    "a": ["Speakers", "___ bear", "Athlete", "Ready", "Pelt", "Forgetful", "Ate out", "Garden plots"],
    "d": ["Smartphone programs", "Garden diggers", "Coated in gold", "Utter", "Polish", "Reigned", "Cincinnati team", "Pen tip"]
  }, {
    "g": "CHIT###OATHS##MUSEUM#ALE#NAP#SLEDGE##FLAME###FEAR",
    "a": ["IOU slip", "Sworn promises", "Smithsonian building", "Pub pour", "Afternoon snooze", "Big hammer", "Candle's glow", "Fright"],
    "d": ["Long deep sleep, medically", "Lugs", "Its own self", "Most common English word", "Ice cream treat with a cherry", "Molten rock underground", "Look closely", "Santa's helper"]
  }, {
    "g": "###ARTS##CLEAN#CALICOTAN#GOBUNIONS#TENDS##USED###",
    "a": ["___ and crafts", "Spotless", "Three-colored cat", "Beach glow", "Big glob", "Labor groups", "Looks after", "Secondhand"],
    "d": ["The whole lot", "Rules as king", "Tuesday treat", "Stuck-up type", "Doggy", "Candy ___", "Ballerina's skirt", "Like 3 or 5"]
  }, {
    "g": "###HARP##REVUE#HEROICGOV#INKAMENDS#ZEROS##EYED###",
    "a": ["Angel's instrument", "Song-and-dance show", "Brave", "___.com (official site ending)", "Pen fill", "Makes up for a wrong", "Goose eggs", "Checked out"],
    "d": ["She, as an object", "Stays away from", "Ancient remains", "Little kiss", "Paul of the midnight ride", "Cozy", "Long look", "Head bob of agreement"]
  }, {
    "g": "###THUG##SWIRL#SPONGEFAR#GEEABUSED#NECKS##GREY###",
    "a": ["Hoodlum", "Twist of soft-serve", "Kitchen scrubber", "Distant", "Wow", "Misused", "Giraffe features", "Gray, British-style"],
    "d": ["Number of hands", "Door swingers", "Pushed", "Joy", "Evergreen tree", "Light___ (Jedi weapon)", "Vampire tooth", "Blue above"]
  }, {
    "g": "###YOGI##SOLAR#STUDIOTHY#INNHALVES#IDEAS##NEST###",
    "a": ["Bear of Jellystone Park", "Sun-powered", "Art workspace", "Your, in hymns", "Roadside lodge", "Two equal parts", "Thoughts", "Twig home in a tree"],
    "d": ["Me's partner", "Classic hits", "Profits", "Press a shirt", "Fashions", "Cool spot under a tree", "Slim", "Big tub"]
  }, {
    "g": "SPAN###ARGON##PORTAL#SUE#TIN#DEFINE##DIVER###TEND",
    "a": ["Bridge length", "Noble gas", "Doorway", "Take to court", "Metal in a can", "Explain the meaning", "Pool jumper", "Care for"],
    "d": ["Drains", "Pleased with oneself", "Nodded yes", "No way", "Local", "Bed sheet fabric", "Brainy type", "In shape"]
  }, {
    "g": "###OHMS##SNOOP#STEPPEAPE#PEWCARDED#TWEED##SNOW###",
    "a": ["Resistance units", "Pry", "Russian grassland", "Mimic", "Church bench", "Asked for ID", "Wool fabric", "Winter blanket"],
    "d": ["Ace", "Jumped like a bunny", "Small scooter", "Gush", "Sound system", "Lay eggs, as salmon", "Plays parts", "Morning drops"]
  }, {
    "g": "SHAG###EASED##MISTER#IRE#CUP#STRIPE##SIDES###BEET",
    "a": ["Carpet style", "Calmed", "Sir", "Hot temper", "Mug", "Zebra mark", "Fries and slaw, e.g.", "Red root veggie"],
    "d": ["Big rig", "Strands on a brush", "Valuables", "Catch on", "Make up your mind", "India's money", "Nuisance", "Tease"]
  }, {
    "g": "###ARCS##SNOUT#FEDORASAD#FEYCRAZED#ACTED##BEEN###",
    "a": ["Curves", "Pig's nose", "Indiana Jones hat", "Blue", "Whimsical", "Out of control", "Performed", "Gone"],
    "d": ["Plus sign, in words", "Covered", "Healed", "Remain", "Mellow", "Silly comedy", "Healing crust", "Calm and centered"]
  }, {
    "g": "##WHO###SHOUT#CHATTERART#SEABUNTING#GOODY###TOE##",
    "a": ["Doctor ___", "Yell", "Small talk", "Gallery contents", "Big blue", "Patriotic decoration", "Treat bag item", "Big ___"],
    "d": ["Odds and ends", "Spicy", "Out of doors", "Shoulders' I don't know", "Itsy-bitsy", "Yellow car with a meter", "Dust cloth", "As well"]
  }, {
    "g": "###HOLD##CACAO#CADETSBAN#ATEANYONE#ROOFS##BENT###",
    "a": ["Grip", "Chocolate bean", "Military students", "Prohibit", "Dined", "Somebody", "Shingle spots", "Crooked"],
    "d": ["Possessed", "Seven seas", "Coffee order", "Medicine amount", "Grand ___", "Paddle boat", "Hurtful remark", "Frequently, poetically"]
  }, {
    "g": "###SLIP##PHOTO#DIESELARC#EMOMINERS#EVILS##NECK###",
    "a": ["Trip", "Snapshot", "Truck fuel", "Curved line", "Sad rock genre", "Coal diggers", "Wrongs", "Giraffe's long part"],
    "d": ["Her", "Runners-up", "Things", "Shirt with a collar", "Lunch in the park", "Steer", "Prayer ender", "Wapiti"]
  }, {
    "g": "##NEW###FARES#CORRECTOUR#PEAPROVING#SWINE###SAG##",
    "a": ["Recent", "Bus prices", "Right", "Mine and yours", "Little green veggie", "Showing true", "Hogs", "Droop"],
    "d": ["Tightens", "Goof", "Willow kind", "Doubles of two", "Part of an act", "Police officer", "You're it game", "By way of"]
  }, {
    "g": "###HEAP##COVER#SEWAGEFUN#DIPLASHES#AVOID##TERM###",
    "a": ["Pile", "Book jacket", "Drain water", "A good time", "Chip's partner", "Mascara spots", "Duck, as a question", "Word for a concept"],
    "d": ["___ are you?", "Slipped away from", "Protection", "Get ready", "Cut from a broadcast", "Smooth and charming", "Like a pancake", "Not her"]
  }, {
    "g": "LAVA###OMEGA##ABSORB#NET#RAY#REVISE##DEVIL###TELL",
    "a": ["Volcano flow", "Last Greek letter", "Soak in", "Profit after costs", "Manta ___", "Rewrite", "Red guy with horns", "Inform"],
    "d": ["Bank advance", "Yellow-orange", "Wearing a waistcoat", "In the past", "Get there", "Pesto herb", "Holler", "Doctor for Fido"]
  }, {
    "g": "##BUT###WAGES#PERHAPSEAR#SIPGROCERY#SWORE###SOS##",
    "a": ["Except", "Pay", "Maybe", "Corn piece", "Taste", "Food store", "Promised", "Help!"],
    "d": ["Wheel___", "Gross!", "Previews", "Is dressed in", "Steeple", "Hook", "Peek", "Dove sound"]
  }, {
    "g": "###CARS##TACIT#MINUTEWIN#MEWANKLES#STEIN##PYRE###",
    "a": ["Garage contents", "Unspoken", "60 seconds", "Come in first", "Kitten sound", "Sock spots", "Big mug", "Bonfire"],
    "d": ["Soup container", "Business sense", "Ceremonies", "Hearty dish", "Fiddle with", "Fresh-breath flavor", "Stinger", "Fib"]
  }, {
    "g": "BRAN###RADON##AVOWED#YEP#GEM#STRATA##SITED###MERE",
    "a": ["Muffin fiber", "Gas tested in basements", "Declared", "Yeah", "Ruby", "Rock layers", "Placed", "Only"],
    "d": ["Donkey noise", "Glowing reviews", "Takes in, as a pet", "Today", "Cancel out", "Hold back", "Created", "Hoop edge"]
  }, {
    "g": "##ITS###SNOWS#DESPITEOAT#PIGTRADING#SLUNG###LEG##",
    "a": ["Owned by it", "Blizzards", "In spite of", "Cereal grain", "Hog", "Swapping", "Tossed", "Table support"],
    "d": ["Set up", "Peak", "Sliding on a screen", "Browns, as steak", "Bee's attack", "Spot", "Chick's start", "Owed"]
  }, {
    "g": "###OUCH##GULLY#BOTTOMBAA#RUNUNLOAD#RAILS##PLED###",
    "a": ["That hurt!", "Ditch", "Base", "Lamb's call", "Jog", "Empty", "Train tracks", "Begged"],
    "d": ["Away", "Extremists", "Rain maker", "Church song", "Net keeper", "Dull", "Baby's after-meal sound", "Elderly"]
  }, {
    "g": "###WAVE##GAMER#BUYINGLIT#DUOOBTUSE#ALERT##FERN###",
    "a": ["Hello from across the room", "Xbox fan", "Shopping for", "Set aglow", "Twosome", "Like an angle over 90 degrees", "On guard", "Frond plant"],
    "d": ["Manner", "In the middle of", "Concert site", "Hence", "Bowling ball's bad spot", "Book with Genesis", "Bread unit", "Coffee dispenser"]
  }, {
    "g": "CHEM###LOVED##OPENED#TEN#ROD#STRIVE##SEVEN###FEST",
    "a": ["School science class, briefly", "Adored", "Unlocked", "Decade's years", "Curtain ___", "Try hard", "Lucky number", "Party"],
    "d": ["Lump", "Dreams", "Happenings", "Males", "Get from", "Peace birds", "Ding", "Official"]
  }, {
    "g": "GLAD###RABID##ACIDIC#BED#VAN#DERIDE##SINEW###PETS",
    "a": ["Happy about it", "Fanatical, as a fan", "Sour, like vinegar", "Flower ___", "Minivan, for short", "Mock", "Tendon", "Dogs and cats at home"],
    "d": ["Snatch", "Tied up, as sneakers", "Puts up with", "Carried out", "Heavenly", "Officer in training", "Evening broadcast", "Tear"]
  }, {
    "g": "###HEAD##HINGE#CYSTICPIE#ILKORNATE#SCARY##TASK###",
    "a": ["Lead the way", "Door joint", "___ fibrosis", "Dessert", "Sort", "Heavily decorated", "Creepy", "Chore"],
    "d": ["Hers' partner", "Being", "Quick on one's feet", "Patio", "Laughing animals", "Around", "Put up on social media", "Big boat of Genesis"]
  }, {
    "g": "###AMMO##GROAN#POETICBET#ODERACERS#ACHES##TEAL###",
    "a": ["Bullets", "Moan", "Lyrical", "Place chips on", "Poem", "Runners", "Pains", "Blue-green"],
    "d": ["Be", "Engines", "Cleaners", "Formerly", "Got you!", "Dove's symbol", "Spoiled kid", "Slippery fish"]
  }, {
    "g": "###DOES##EARTH#PSYCHESAC#HIDITALIC#LIPID##TOED###",
    "a": ["Female deer, plural", "Third rock from the sun", "The mind", "Body pouch", "Played hide-and-seek", "Slanted type", "Fat, to a biologist", "___ the line"],
    "d": ["Sunup to sundown", "Fancy tropical flower", "Work ___", "Backyard storage hut", "Breakout", "Backyard deck", "River mud", "Jar top"]
  }, {
    "g": "###HACK##CANON#BUSTLEBAR#HOEERASER#TOTEM##ANEW###",
    "a": ["Chop", "Official set of books", "Hubbub", "Rod", "Garden tool", "Pencil end", "Pole", "Afresh"],
    "d": ["Is holding", "Song before a game", "Hue", "Kneecap's spot", "Select", "Lord", "Test version", "Mend"]
  }, {
    "g": "###WRAP##THETA#ROYALSHAM#CATADAPTS#RATES##DROP###",
    "a": ["Gift-___", "Greek letter before iota", "Kansas City baseball team", "Holiday dinner meat", "Feline", "Adjusts to change", "Prices", "Spill from your hands"],
    "d": ["Toddler's favorite question", "Responds", "Rand McNally book", "Bygone days", "Ketchup base", "Air traffic screen", "Tough", "Energy"]
  }, {
    "g": "CALF###ALOOF##STARED#TAD#MAP#REBATE##RULER###DESK",
    "a": ["Baby cow", "Standoffish", "Gazed", "Teeny bit", "Treasure ___", "Money back on a purchase", "Foot-long measurer", "Homework spot"],
    "d": ["Actors in a show", "Church table", "Dishwasher filler", "On behalf of", "Like a hen or a ewe", "Calendar squares", "Free gym membership, e.g.", "Flower-to-be"]
  }, {
    "g": "##WAS###CHIPS#THEREOFOAR#CUEWRESTLE#MAKES###SIR##",
    "a": ["Were", "Snack", "Of that", "Paddle", "Signal", "Grapple", "Builds", "Mister"],
    "d": ["While", "Oxygen", "Ghost", "Bracelet trinket", "Spirits", "Haul to the shop", "Cover charge, e.g.", "Slope"]
  }, {
    "g": "###SLOW##PEACH#FRESCOTIE#HUMANSWER#GATED##SLOB###",
    "a": ["Sluggish", "Georgia fruit", "Wall painting", "Draw", "Buzz", "Reply", "Fenced", "Messy one"],
    "d": ["Get it", "Tied", "Happen", "To ___ it may concern", "Abracadabra's cousin", "Championship game", "Labels", "Spider's work"]
  }, {
    "g": "###THEM##SHARE#SIERRAILL#DONRAIDER#INCUR##STAG###",
    "a": ["Those folks", "Split evenly", "Mountain range", "Feeling crummy", "Mafia boss", "Las Vegas NFL player", "Run up, as a bill", "Antlered buck"],
    "d": ["Definite article", "More difficult", "Fielding miscue", "Not nice", "Sand ingredient", "Tilt", "Colored part of the eye", "Shoveled"]
  }, {
    "g": "SNUB###PANIC##AMIGOS#MET#NAB#DEADLY##SHOVE###ARES",
    "a": ["Ignore", "Freak out", "Friends", "Encountered", "Catch", "Lethal", "Elbow aside", "Greek war god"],
    "d": ["Inbox clutter", "Called", "Joins", "Large", "Big vulture", "Ointment", "Goodbyes", "Eureka"]
  }, {
    "g": "###AMID##PLANE#SALINEACT#LEDLARGER#ALOUD##SENT###",
    "a": ["Among", "Jet", "Contact lens solution", "Play section", "Was in front", "Bigger", "So others can hear", "Shipped off"],
    "d": ["Each and every one", "Sent by post", "___ child", "House paper", "Regular customer", "Fish skin piece", "Woe is me", "Belly"]
  }, {
    "g": "MATH###ERRED##AMORAL#LOP#HEM#REPLAY##SAINT###DASH",
    "a": ["Arithmetic", "Goofed", "Lacking ethics", "Cut off", "Skirt's bottom edge", "Instant ___", "Holy one", "Sprint"],
    "d": ["Dinner", "Suit for a joust", "Clichés", "She", "Garden flower", "Tilts", "Legend", "Notepad"]
  }, {
    "g": "##ANY###FRIED#HUSTLEDUSE#LAYGENTILE#DAWNS###LOG##",
    "a": ["Whichever", "Crispy", "Hurried", "Apply", "Place", "Non-Jew", "Sunrises", "Firewood"],
    "d": ["Weapons stash", "Lice egg", "Shouting", "Welded", "Bargains", "Embrace", "Color", "Couple"]
  }, {
    "g": "###YARD##LOSER#NAUSEAFIG#ELMACORNS#SHOOT##TENT###",
    "a": ["Three feet", "Sore ___", "Queasy feeling", "Newton fruit", "Tree on a street name", "Oak droppings", "Take a photo", "Pup ___"],
    "d": ["Me's opposite, in a chat", "Go-ahead", "Fishing rod spools", "Tiny amount", "Tropical pool by the sea", "Specialty", "Quick as a flash", "Go bad"]
  }, {
    "g": "##NOT###CONES#CATEREROVA#MAYWEBSITE#SLATS###EWE##",
    "a": ["No", "Ice cream holders", "Party food provider", "Eggs", "Can", "Online site", "Blinds pieces", "Lamb's mom"],
    "d": ["Remarkable", "Uno", "Wood eater", "Caverns", "Chairs", "Milk source", "Grain", "Caught sight of"]
  }, {
    "g": "FLEW###ROTOR##ECHOED#TAN#TEA#LINING##CURSE###TEES",
    "a": ["Went by plane", "Helicopter's spinning blade", "Bounced back, as a shout in a canyon", "Beach vacation souvenir", "Drink that can be sweet or iced", "Silver ___ (bright side)", "Bad luck spell", "Golf ball pegs"],
    "d": ["Worry", "From around here", "Like food from a certain culture", "Try to win over", "Stop working for good", "Thick, like fog", "A really long time", "Acorn or pecan"]
  }, {
    "g": "###RUBY##MAPLE#DENTALFAN#AMPINTAKE#SCOPE##HERE###",
    "a": ["Red gem", "Leaf on Canada's flag", "Kind of floss", "Person in the stands", "Guitarist's loud box", "Air ___ (engine part)", "Hunter's rifle sight", "Roll call answer"],
    "d": ["Took off on foot", "Quick on the ___ (fast learner)", "Point the finger at", "Sound from a puppy whose tail got stepped on", "Wise guide for a rookie", "Waltz or tango", "Friday fry food", "Gorilla, for one"]
  }, {
    "g": "CHEW###HOLES##APIECE#PET#RAW#DEBATE##SUPER###GENE",
    "a": ["What you do to gum", "A golf course has 18", "Per person, as in \"two cookies ___\"", "Dog or cat", "Uncooked", "Argue, with rules and a moderator", "Better than great", "Bit of DNA passed down from your parents"],
    "d": ["Dry out and crack, as lips", "Kept your fingers crossed", "The very best of the best", "Tiny, to a Scot", "Skinned-knee injury", "Finished off, as leftovers", "\"The Way We ___\"", "Ant or beetle"]
  }, {
    "g": "###BASK##COLON#TUXEDONOR#RATORBITS#USERS##NODE###",
    "a": ["Soak up the sun", "Two dots in 7:30", "Groom's suit", "Neither here ___ there", "Sewer rodent", "Circles the Earth", "People with logins", "Point where lines meet in a network"],
    "d": ["Cardboard container", "Phone warnings", "Cokes and Sprites", "Shoelace tangle", "Reined in", "Body minus head, arms and legs", "Person, place or thing", "Anger"]
  }, {
    "g": "DRAB###ROPES##APPEAL#GEL#TAR#DESIRE##SURGE###BEEF",
    "a": ["Dull and colorless", "Cowboys' lassos", "Ask a higher court to take another look", "Hair goop", "Sticky black road stuff", "Really want", "Sudden rush of power", "Burger meat"],
    "d": ["Kind of race on a straight strip", "Tied up, as a calf", "Orchard pickings", "Honey maker", "Humor that pokes fun, like The Onion", "Size between medium and XL", "Coral home for fish", "Player off the bench"]
  }, {
    "g": "###DIRT##TAMER#SIMPLELAP#OAKOUTCRY#SCOOT##SEED###",
    "a": ["Infield surface", "Lion ___ (circus job)", "Easy as pie", "Once around the track", "Tree that drops acorns", "Loud public protest", "___ over (make room)", "Sunflower snack, singular"],
    "d": ["Beaver's building project", "Bring in from another country", "Race with a baton", "Star ___ (Captain Kirk's show)", "Walk so nobody hears", "Marinara or alfredo", "Mark in the wrong column of the standings", "Cape ___, Massachusetts"]
  }, {
    "g": "RUBS###INEPT##CIGARS#HOG#AID#NEBULA##DIMLY###BAYS",
    "a": ["Massages", "Clumsy and unskilled", "Stogies", "Barnyard pig", "First ___ kit", "Glowing cloud in space", "How a weak bulb shines", "Howls at the moon"],
    "d": ["Rolling in dough", "Workers' group", "Pleaded", "Place for a massage and a facial", "Kind of ER center", "Goofy", "There are seven in a week", "Baby's mealtime wear"]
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
  make(5, {
    puz: function puz() {
      return {
        g: "#MALLVOGUEEVENTRINGSBETS#",
        a: ["Where Santa holds court in December", "Madonna hit with the arm moves", "Hurdles or high jump, say", "Wedding day swap", "\"All ___ are off!\""],
        d: ["\"Elf\" or \"Home Alone\"", "007, for one", "Pair that fills up when you inhale", "Gives the green light to", "Run, jump or bark"]
      };
    },
    rk: function rk() {
      return "bdd:den:bmini:" + KEY + ":" + (me ? me.id : "");
    },
    def: {
      key: "bmini",
      name: "Bonus Mini",
      icon: "🎁",
      blurb: "A one-time extra Mini. Here through Monday.",
      how: "A bonus 5×5 Mini, the same for everyone, here through Monday only. Tap a square to pick it; tap it again to switch between Across and Down. Check marks wrong squares red but costs 150 points. Score: 700 for solving plus up to 300 for speed."
    }
  });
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