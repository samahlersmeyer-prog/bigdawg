function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
(function () {
  var PUZ = [[["Golf scores", ["BIRDIE", "EAGLE", "BOGEY", "PAR"]], ["NBA teams", ["HEAT", "JAZZ", "MAGIC", "SUNS"]], ["Bowling terms", ["STRIKE", "SPARE", "GUTTER", "SPLIT"]], ["___BALL sports", ["HAND", "FOOT", "BASKET", "DODGE"]]], [["Punches", ["JAB", "HOOK", "UPPERCUT", "CROSS"]], ["MLB teams, minus the S", ["CUB", "MET", "RAY", "TIGER"]], ["Tennis terms", ["LOVE", "DEUCE", "ACE", "LET"]], ["Famous Michaels", ["JORDAN", "PHELPS", "STRAHAN", "VICK"]]], [["Soccer positions", ["STRIKER", "KEEPER", "WINGER", "SWEEPER"]], ["Football penalties", ["HOLDING", "OFFSIDE", "CLIPPING", "FACEMASK"]], ["NHL teams", ["KINGS", "STARS", "BLUES", "JETS"]], ["Olympic host cities", ["ATHENS", "PARIS", "TOKYO", "LONDON"]]], [["Teams named for weather", ["HEAT", "THUNDER", "LIGHTNING", "AVALANCHE"]], ["WNBA teams", ["STORM", "SKY", "SUN", "FEVER"]], ["Golf clubs", ["WEDGE", "PUTTER", "IRON", "WOOD"]], ["Team names that are also cars & trucks", ["CHARGER", "BRONCO", "RAM", "MUSTANG"]]], [["Holy team names", ["SAINTS", "ANGELS", "PADRES", "CARDINALS"]], ["NHL teams", ["DEVILS", "KINGS", "DUCKS", "WILD"]], ["NFL birds", ["RAVENS", "FALCONS", "SEAHAWKS", "EAGLES"]], ["Teams named for jobs", ["PACKERS", "BREWERS", "STEELERS", "OILERS"]]], [["Cricket terms", ["WICKET", "OVER", "BOWLER", "INNINGS"]], ["Volleyball", ["DIG", "SET", "SPIKE", "BUMP"]], ["Sports slang that's food", ["BAGEL", "PANCAKE", "TATER", "MEATBALL"]], ["Pitching roles", ["ACE", "CLOSER", "STARTER", "OPENER"]]], [["Basketball positions", ["CENTER", "GUARD", "FORWARD", "WING"]], ["Hockey terms", ["ICING", "PUCK", "CREASE", "BLUE LINE"]], ["On a football field", ["HASH", "PYLON", "END ZONE", "GOALPOST"]], ["___BACK", ["QUARTER", "HALF", "FULL", "LINE"]]], [["In a boxing ring", ["ROPES", "BELL", "CANVAS", "STOOL"]], ["Fishing", ["CAST", "REEL", "LURE", "HOOK"]], ["Soccer", ["HEADER", "NUTMEG", "CORNER", "CROSS"]], ["LEFT ___", ["FIELD", "WING", "TACKLE", "GUARD"]]], [["Things you can steal", ["BASE", "SIGNS", "SHOW", "SCENE"]], ["Baseball stats", ["RBI", "ERA", "OPS", "WHIP"]], ["Hoops slang", ["BRICK", "SWISH", "DIME", "AND ONE"]], ["___ ROOM", ["LOCKER", "PRESS", "WAR", "WEIGHT"]]], [["The Masters", ["GREEN JACKET", "AMEN CORNER", "AZALEAS", "PIMENTO CHEESE"]], ["Wimbledon", ["STRAWBERRIES", "ALL WHITE", "CENTRE COURT", "ROYAL BOX"]], ["Kentucky Derby", ["MINT JULEP", "ROSES", "BIG HATS", "CHURCHILL"]], ["Indy 500", ["MILK", "BRICKYARD", "PAGODA", "BORG-WARNER"]]], [["The Mannings", ["PEYTON", "ELI", "ARCHIE", "COOPER"]], ["QB first names", ["PATRICK", "JOSH", "LAMAR", "JALEN"]], ["Golfers' first names", ["TIGER", "RORY", "SCOTTIE", "PHIL"]], ["Colts QBs", ["LUCK", "MANNING", "UNITAS", "RICHARDSON"]]], [["___ Bowl", ["ROSE", "SUGAR", "ORANGE", "COTTON"]], ["___ Cup", ["STANLEY", "RYDER", "DAVIS", "WORLD"]], ["___ Games", ["OLYMPIC", "X", "PAN AM", "COMMONWEALTH"]], ["Tour de France jerseys", ["YELLOW", "GREEN", "POLKA DOT", "WHITE"]]], [["Old team names", ["SONICS", "BULLETS", "EXPOS", "WHALERS"]], ["Cat teams", ["LIONS", "TIGERS", "JAGUARS", "PANTHERS"]], ["College mascots", ["BULLDOGS", "HUSKIES", "GATORS", "WOLVERINES"]], ["Teams with no S", ["JAZZ", "MAGIC", "WILD", "FIRE"]]], [["Horse racing", ["FURLONG", "TRIFECTA", "PADDOCK", "SILKS"]], ["Fencing", ["EPEE", "FOIL", "SABRE", "LUNGE"]], ["Gymnastics events", ["VAULT", "BEAM", "RINGS", "BARS"]], ["___ HORSE", ["DARK", "TROJAN", "CHARLEY", "IRON"]]], [["Darts", ["OCHE", "BULLSEYE", "TREBLE", "FLIGHT"]], ["Archery", ["QUIVER", "NOCK", "ARROW", "FLETCHING"]], ["Pool hall", ["CUE", "RACK", "BREAK", "SCRATCH"]], ["___ TIE", ["BOLO", "ZIP", "NECK", "BOW"]]], [["Skateboard tricks", ["OLLIE", "KICKFLIP", "GRIND", "MANUAL"]], ["Surfing", ["BARREL", "WIPEOUT", "HANG TEN", "CUTBACK"]], ["Skiing", ["MOGUL", "SLALOM", "POWDER", "CHAIRLIFT"]], ["Cartoon dogs", ["GOOFY", "PLUTO", "ODIE", "SNOOPY"]]], [["Super Bowl MVP QBs", ["AIKMAN", "YOUNG", "ELWAY", "BRADY"]], ["Famous Joes", ["MONTANA", "NAMATH", "BURROW", "FLACCO"]], ["Hall of Fame RBs", ["SANDERS", "PAYTON", "SMITH", "DICKERSON"]], ["Kickers", ["VINATIERI", "TUCKER", "JANIKOWSKI", "BUTKER"]]], [["Wore #23", ["JORDAN", "LEBRON", "BECKHAM", "DRAYMOND"]], ["Wore #99", ["GRETZKY", "WATT", "DONALD", "JUDGE"]], ["Wore #12", ["BRADY", "RODGERS", "BRADSHAW", "STAUBACH"]], ["Wore #3", ["RUTH", "IVERSON", "WADE", "EARNHARDT"]]], [["Rugby", ["SCRUM", "TRY", "RUCK", "LINEOUT"]], ["Lacrosse", ["FACEOFF", "CREASE", "LONG POLE", "RIDE"]], ["Parts of a pool table", ["RAIL", "CUSHION", "FELT", "POCKET"]], ["Baby gear", ["CRADLE", "CRIB", "RATTLE", "BOTTLE"]]], [["Cycling", ["PELOTON", "BREAKAWAY", "SPRINT", "DRAFT"]], ["NFL Draft", ["PICK", "TRADE", "MOCK", "WAR ROOM"]], ["Farm equipment", ["TRACTOR", "BALER", "PLOW", "COMBINE"]], ["Comes in rounds", ["BOXING", "GOLF", "AMMO", "DRINKS"]]], [["Ballpark food", ["HOT DOG", "PRETZEL", "NACHOS", "CRACKER JACK"]], ["At a tailgate", ["CORNHOLE", "GRILL", "COOLER", "CANOPY"]], ["Backyard games", ["HORSESHOES", "LADDER BALL", "KAN JAM", "BOCCE"]], ["___DOG", ["BIG", "TOP", "UNDER", "BULL"]]], [["Spurs dynasty", ["DUNCAN", "PARKER", "GINOBILI", "POPOVICH"]], ["2008 Celtics", ["PIERCE", "GARNETT", "ALLEN", "RONDO"]], ["Heatles", ["LEBRON", "WADE", "BOSH", "RILEY"]], ["Warriors dynasty", ["CURRY", "THOMPSON", "GREEN", "KERR"]]], [["March Madness", ["BRACKET", "SWEET 16", "UPSET", "BUZZER BEATER"]], ["Tournament formats", ["ROUND ROBIN", "SWISS", "LADDER", "KNOCKOUT"]], ["Blue bloods", ["KENTUCKY", "DUKE", "KANSAS", "UNC"]], ["Princesses", ["CINDERELLA", "ARIEL", "BELLE", "JASMINE"]]], [["Football plays", ["BLITZ", "SCREEN", "DRAW", "BOOTLEG"]], ["Poker", ["BLIND", "RIVER", "TURN", "ANTE"]], ["Refs hate these", ["FLOP", "DIVE", "TRAVEL", "CHARGE"]], ["___ SHOT", ["MUG", "MOON", "SLAP", "JUMP"]]], [["Winter Olympic sports", ["LUGE", "SKELETON", "BIATHLON", "BOBSLED"]], ["Halloween", ["GHOST", "WITCH", "PUMPKIN", "MUMMY"]], ["Baseball gear", ["BAT", "GLOVE", "HELMET", "CLEATS"]], ["Curling", ["STONE", "HOUSE", "HAMMER", "BROOM"]]], [["Hoops shots", ["FLOATER", "JUMPER", "LAYUP", "TEARDROP"]], ["Swim events", ["BACKSTROKE", "FREESTYLE", "BREASTSTROKE", "MEDLEY"]], ["Insects", ["CRICKET", "HORNET", "BEETLE", "BUTTERFLY"]], ["Captain ___", ["MORGAN", "AMERICA", "CRUNCH", "HOOK"]]], [["Filmed in Indiana", ["HOOSIERS", "RUDY", "BREAKING AWAY", "A LEAGUE OF THEIR OWN"]], ["Boxing movies", ["ROCKY", "CREED", "RAGING BULL", "CINDERELLA MAN"]], ["Baseball movies", ["MONEYBALL", "SANDLOT", "MAJOR LEAGUE", "BULL DURHAM"]], ["Football movies", ["THE BLIND SIDE", "WATERBOY", "VARSITY BLUES", "FRIDAY NIGHT LIGHTS"]]], [["NASCAR", ["DRAFTING", "CAUTION", "POLE", "LAP"]], ["Racing flags", ["GREEN", "YELLOW", "WHITE", "CHECKERED"]], ["Golf course", ["FAIRWAY", "BUNKER", "ROUGH", "TEE BOX"]], ["___ PIT", ["CHERRY", "ARM", "MOSH", "BULL"]]], [["Nicknames", ["THE MAILMAN", "PRIME TIME", "SWEETNESS", "MR. OCTOBER"]], ["Streaming sports", ["PRIME", "PEACOCK", "ESPN+", "PARAMOUNT+"]], ["Candy bars", ["BABY RUTH", "PAYDAY", "CLARK", "MOUNDS"]], ["Hall of Fame towns", ["CANTON", "COOPERSTOWN", "SPRINGFIELD", "TORONTO"]]], [["QB cadence", ["HUT", "HIKE", "SET", "OMAHA"]], ["Volleyball", ["DIG", "BUMP", "SPIKE", "ACE"]], ["Playing cards", ["KING", "QUEEN", "JOKER", "DEUCE"]], ["___POT", ["JACK", "CROCK", "HOT", "TEA"]]], [["Sea creature teams", ["MARLINS", "DOLPHINS", "KRAKEN", "SHARKS"]], ["Florida teams", ["MAGIC", "HEAT", "PANTHERS", "INTER MIAMI"]], ["Detroit teams", ["LIONS", "TIGERS", "PISTONS", "RED WINGS"]], ["___ TANK", ["THINK", "FISH", "GAS", "SEPTIC"]]], [["Hockey penalties", ["HOOKING", "TRIPPING", "SLASHING", "ROUGHING"]], ["Golf shot shapes", ["HOOK", "SLICE", "DRAW", "FADE"]], ["Pizza", ["PIE", "CRUST", "PEPPERONI", "DEEP DISH"]], ["Haircuts", ["MULLET", "BUZZ", "CREW", "MOHAWK"]]], [["Track", ["HURDLES", "RELAY", "BATON", "SPRINT"]], ["Marathon", ["BIB", "PACE", "WALL", "CORRAL"]], ["Banana ___", ["SPLIT", "BREAD", "BOAT", "REPUBLIC"]], ["Rodeo", ["BRONC", "LASSO", "BARREL", "CHUTE"]]], [["Halftime shows", ["PRINCE", "BEYONCE", "RIHANNA", "BRUNO"]], ["Super Bowl snacks", ["CHILI", "NACHOS", "QUESO", "GUAC"]], ["RED ___", ["WINGS", "SOX", "ZONE", "CARPET"]], ["Wedding party", ["USHER", "BEST MAN", "FLOWER GIRL", "RING BEARER"]]], [["Dream Team", ["JORDAN", "BIRD", "BARKLEY", "EWING"]], ["Famous Johnsons", ["MAGIC", "RANDY", "JIMMIE", "DUSTIN"]], ["AIR ___", ["BUD", "FORCE ONE", "GUITAR", "HOCKEY"]], ["Sesame Street", ["BIG BIRD", "ELMO", "OSCAR", "GROVER"]]], [["Ways to get on base", ["WALK", "ERROR", "HIT", "HOMER"]], ["Music", ["SINGLE", "ALBUM", "DEMO", "TRACK"]], ["Dog commands", ["SIT", "STAY", "HEEL", "FETCH"]], ["Hotel rooms", ["QUEEN", "KING", "SUITE", "DOUBLE"]]], [["NFL coaches", ["REID", "TOMLIN", "MCVAY", "HARBAUGH"]], ["Wide receivers", ["HILL", "JEFFERSON", "CHASE", "LAMB"]], ["Baby animals", ["CUB", "KID", "FAWN", "FOAL"]], ["Presidents", ["WASHINGTON", "LINCOLN", "GRANT", "MADISON"]]], [["Wrestling moves", ["SUPLEX", "HEADLOCK", "TAKEDOWN", "NELSON"]], ["Sewing kit", ["PIN", "NEEDLE", "THREAD", "THIMBLE"]], ["Wrestling legends", ["CENA", "HOGAN", "THE ROCK", "UNDERTAKER"]], ["Rock, paper, ___", ["ROCK", "PAPER", "SCISSORS", "SHOOT"]]], [["Golf nicknames", ["GOLDEN BEAR", "THE KING", "THE SHARK", "LEFTY"]], ["Nicknamed King", ["LEBRON", "FELIX", "HENRIK", "RICHARD"]], ["City nicknames", ["BIG APPLE", "WINDY CITY", "MOTOR CITY", "BIG EASY"]], ["GOLDEN ___", ["STATE", "KNIGHTS", "GLOVE", "BOOT"]]], [["Golf scores", ["BIRDIE", "EAGLE", "BOGEY", "PAR"]], ["NBA teams", ["HEAT", "JAZZ", "MAGIC", "SUNS"]], ["Bowling terms", ["STRIKE", "SPARE", "GUTTER", "SPLIT"]], ["___BALL sports", ["HAND", "FOOT", "BASKET", "DODGE"]]], [["Punches", ["JAB", "HOOK", "UPPERCUT", "CROSS"]], ["MLB teams, minus the S", ["CUB", "MET", "RAY", "TIGER"]], ["Tennis terms", ["LOVE", "DEUCE", "ACE", "LET"]], ["Famous Michaels", ["JORDAN", "PHELPS", "STRAHAN", "VICK"]]], [["Soccer positions", ["STRIKER", "KEEPER", "WINGER", "SWEEPER"]], ["Football penalties", ["HOLDING", "OFFSIDE", "CLIPPING", "FACEMASK"]], ["NHL teams", ["KINGS", "STARS", "BLUES", "JETS"]], ["Olympic host cities", ["ATHENS", "PARIS", "TOKYO", "LONDON"]]], [["Teams named for weather", ["HEAT", "THUNDER", "LIGHTNING", "AVALANCHE"]], ["WNBA teams", ["STORM", "SKY", "SUN", "FEVER"]], ["Golf clubs", ["WEDGE", "PUTTER", "IRON", "WOOD"]], ["Team names that are also cars & trucks", ["CHARGER", "BRONCO", "RAM", "MUSTANG"]]], [["Holy team names", ["SAINTS", "ANGELS", "PADRES", "CARDINALS"]], ["NHL teams", ["DEVILS", "KINGS", "DUCKS", "WILD"]], ["NFL birds", ["RAVENS", "FALCONS", "SEAHAWKS", "EAGLES"]], ["Teams named for jobs", ["PACKERS", "BREWERS", "STEELERS", "OILERS"]]], [["Cricket terms", ["WICKET", "OVER", "BOWLER", "INNINGS"]], ["Volleyball", ["DIG", "SET", "SPIKE", "BUMP"]], ["Sports slang that's food", ["BAGEL", "PANCAKE", "TATER", "MEATBALL"]], ["Pitching roles", ["ACE", "CLOSER", "STARTER", "OPENER"]]], [["Basketball positions", ["CENTER", "GUARD", "FORWARD", "WING"]], ["Hockey terms", ["ICING", "PUCK", "CREASE", "BLUE LINE"]], ["On a football field", ["HASH", "PYLON", "END ZONE", "GOALPOST"]], ["___BACK", ["QUARTER", "HALF", "FULL", "LINE"]]], [["In a boxing ring", ["ROPES", "BELL", "CANVAS", "STOOL"]], ["Fishing", ["CAST", "REEL", "LURE", "HOOK"]], ["Soccer", ["HEADER", "NUTMEG", "CORNER", "CROSS"]], ["LEFT ___", ["FIELD", "WING", "TACKLE", "GUARD"]]], [["Things you can steal", ["BASE", "SIGNS", "SHOW", "SCENE"]], ["Baseball stats", ["RBI", "ERA", "OPS", "WHIP"]], ["Hoops slang", ["BRICK", "SWISH", "DIME", "AND ONE"]], ["___ ROOM", ["LOCKER", "PRESS", "WAR", "WEIGHT"]]], [["The Masters", ["GREEN JACKET", "AMEN CORNER", "AZALEAS", "PIMENTO CHEESE"]], ["Wimbledon", ["STRAWBERRIES", "ALL WHITE", "CENTRE COURT", "ROYAL BOX"]], ["Kentucky Derby", ["MINT JULEP", "ROSES", "BIG HATS", "CHURCHILL"]], ["Indy 500", ["MILK", "BRICKYARD", "PAGODA", "BORG-WARNER"]]], [["The Mannings", ["PEYTON", "ELI", "ARCHIE", "COOPER"]], ["QB first names", ["PATRICK", "JOSH", "LAMAR", "JALEN"]], ["Golfers' first names", ["TIGER", "RORY", "SCOTTIE", "PHIL"]], ["Colts QBs", ["LUCK", "MANNING", "UNITAS", "RICHARDSON"]]], [["___ Bowl", ["ROSE", "SUGAR", "ORANGE", "COTTON"]], ["___ Cup", ["STANLEY", "RYDER", "DAVIS", "WORLD"]], ["___ Games", ["OLYMPIC", "X", "PAN AM", "COMMONWEALTH"]], ["Tour de France jerseys", ["YELLOW", "GREEN", "POLKA DOT", "WHITE"]]], [["Old team names", ["SONICS", "BULLETS", "EXPOS", "WHALERS"]], ["Cat teams", ["LIONS", "TIGERS", "JAGUARS", "PANTHERS"]], ["College mascots", ["BULLDOGS", "HUSKIES", "GATORS", "WOLVERINES"]], ["Teams with no S", ["JAZZ", "MAGIC", "WILD", "FIRE"]]], [["Horse racing", ["FURLONG", "TRIFECTA", "PADDOCK", "SILKS"]], ["Fencing", ["EPEE", "FOIL", "SABRE", "LUNGE"]], ["Gymnastics events", ["VAULT", "BEAM", "RINGS", "BARS"]], ["___ HORSE", ["DARK", "TROJAN", "CHARLEY", "IRON"]]], [["Darts", ["OCHE", "BULLSEYE", "TREBLE", "FLIGHT"]], ["Archery", ["QUIVER", "NOCK", "ARROW", "FLETCHING"]], ["Pool hall", ["CUE", "RACK", "BREAK", "SCRATCH"]], ["___ TIE", ["BOLO", "ZIP", "NECK", "BOW"]]], [["Skateboard tricks", ["OLLIE", "KICKFLIP", "GRIND", "MANUAL"]], ["Surfing", ["BARREL", "WIPEOUT", "HANG TEN", "CUTBACK"]], ["Skiing", ["MOGUL", "SLALOM", "POWDER", "CHAIRLIFT"]], ["Cartoon dogs", ["GOOFY", "PLUTO", "ODIE", "SNOOPY"]]], [["Super Bowl MVP QBs", ["AIKMAN", "YOUNG", "ELWAY", "BRADY"]], ["Famous Joes", ["MONTANA", "NAMATH", "BURROW", "FLACCO"]], ["Hall of Fame RBs", ["SANDERS", "PAYTON", "SMITH", "DICKERSON"]], ["Kickers", ["VINATIERI", "TUCKER", "JANIKOWSKI", "BUTKER"]]], [["Wore #23", ["JORDAN", "LEBRON", "BECKHAM", "DRAYMOND"]], ["Wore #99", ["GRETZKY", "WATT", "DONALD", "JUDGE"]], ["Wore #12", ["BRADY", "RODGERS", "BRADSHAW", "STAUBACH"]], ["Wore #3", ["RUTH", "IVERSON", "WADE", "EARNHARDT"]]], [["Rugby", ["SCRUM", "TRY", "RUCK", "LINEOUT"]], ["Lacrosse", ["FACEOFF", "CREASE", "LONG POLE", "RIDE"]], ["Parts of a pool table", ["RAIL", "CUSHION", "FELT", "POCKET"]], ["Baby gear", ["CRADLE", "CRIB", "RATTLE", "BOTTLE"]]], [["Cycling", ["PELOTON", "BREAKAWAY", "SPRINT", "DRAFT"]], ["NFL Draft", ["PICK", "TRADE", "MOCK", "WAR ROOM"]], ["Farm equipment", ["TRACTOR", "BALER", "PLOW", "COMBINE"]], ["Comes in rounds", ["BOXING", "GOLF", "AMMO", "DRINKS"]]], [["Ballpark food", ["HOT DOG", "PRETZEL", "NACHOS", "CRACKER JACK"]], ["At a tailgate", ["CORNHOLE", "GRILL", "COOLER", "CANOPY"]], ["Backyard games", ["HORSESHOES", "LADDER BALL", "KAN JAM", "BOCCE"]], ["___DOG", ["BIG", "TOP", "UNDER", "BULL"]]], [["Spurs dynasty", ["DUNCAN", "PARKER", "GINOBILI", "POPOVICH"]], ["2008 Celtics", ["PIERCE", "GARNETT", "ALLEN", "RONDO"]], ["Heatles", ["LEBRON", "WADE", "BOSH", "RILEY"]], ["Warriors dynasty", ["CURRY", "THOMPSON", "GREEN", "KERR"]]], [["Baseball positions", ["PITCHER", "CATCHER", "SHORTSTOP", "OUTFIELDER"]], ["Drink holders", ["JUG", "CARAFE", "THERMOS", "KETTLE"]], ["NFL animals", ["BEAR", "LION", "RAM", "COLT"]], ["___ STOP", ["BUS", "TRUCK", "REST", "NON"]]], [["Tennis shots", ["SERVE", "VOLLEY", "LOB", "SMASH"]], ["Hockey gear", ["STICK", "PUCK", "SKATES", "MASK"]], ["Big Ten schools", ["PURDUE", "IOWA", "RUTGERS", "NEBRASKA"]], ["SUPER ___", ["BOWL", "MAN", "MARKET", "GLUE"]]], [["Golf's big events", ["MASTERS", "RYDER CUP", "US OPEN", "PGA"]], ["Degrees", ["BACHELORS", "DOCTORATE", "ASSOCIATE", "DIPLOMA"]], ["Distance races", ["MILE", "5K", "MARATHON", "STEEPLECHASE"]], ["Phone carriers", ["VERIZON", "T-MOBILE", "AT&T", "CRICKET"]]], [["More NBA teams", ["BULLS", "NETS", "KINGS", "HAWKS"]], ["Fishing gear", ["ROD", "BOBBER", "WADERS", "TACKLE BOX"]], ["Gym equipment", ["BARBELL", "TREADMILL", "BENCH", "KETTLEBELL"]], ["Pitches", ["CURVE", "SLIDER", "CHANGEUP", "SINKER"]]], [["World Cup winners", ["BRAZIL", "GERMANY", "ITALY", "ARGENTINA"]], ["Ref gear", ["WHISTLE", "FLAG", "STRIPES", "CARDS"]], ["On the medal stand", ["GOLD", "SILVER", "BRONZE", "PODIUM"]], ["Diving", ["PIKE", "TUCK", "TWIST", "SPLASH"]]], [["Four-letter MLB teams", ["CUBS", "REDS", "METS", "RAYS"]], ["Workout moves", ["PLANK", "SQUAT", "LUNGE", "BURPEE"]], ["Pirate things", ["PATCH", "HOOK", "PARROT", "TREASURE"]], ["___ UP", ["WARM", "LINE", "MATCH", "LAY"]]], [["AFC North", ["BROWNS", "BENGALS", "RAVENS", "STEELERS"]], ["Golf lingo", ["FORE", "MULLIGAN", "DIVOT", "GIMME"]], ["Things you stretch", ["HAMSTRING", "QUAD", "CALF", "TRUTH"]], ["___ WING", ["CHICKEN", "LEFT", "WEST", "BUFFALO"]]], [["Hoops violations", ["TRAVEL", "CARRY", "DOUBLE DRIBBLE", "GOALTEND"]], ["Special teams", ["PUNTER", "KICKER", "HOLDER", "GUNNER"]], ["Racket sports", ["TENNIS", "SQUASH", "BADMINTON", "PICKLEBALL"]], ["___ GUARD", ["LIFE", "MOUTH", "SHIN", "POINT"]]], [["Indiana teams", ["PACERS", "COLTS", "FEVER", "HOOSIERS"]], ["Sick day", ["COUGH", "CHILLS", "ACHES", "SNIFFLES"]], ["Horse gaits", ["TROT", "CANTER", "GALLOP", "WALK"]], ["At-bat results", ["STRIKEOUT", "HOMER", "DOUBLE", "BUNT"]]], [["Cleveland teams", ["GUARDIANS", "BROWNS", "CAVALIERS", "MONSTERS"]], ["Ohio State things", ["BUCKEYE", "HORSESHOE", "SCRIPT OHIO", "BRUTUS"]], ["Good luck charms", ["CLOVER", "RABBIT FOOT", "PENNY", "WISHBONE"]], ["Football formations", ["SHOTGUN", "PISTOL", "WILDCAT", "I-FORM"]]], [["Hockey positions", ["GOALIE", "WINGER", "CENTER", "DEFENSEMAN"]], ["Boxing weight classes", ["HEAVY", "WELTER", "FLY", "BANTAM"]], ["Sports with nets", ["TENNIS", "SOCCER", "VOLLEYBALL", "LACROSSE"]], ["Title celebrations", ["PARADE", "RING", "CHAMPAGNE", "CONFETTI"]]], [["Indy 500 winners", ["CASTRONEVES", "FOYT", "UNSER", "MEARS"]], ["NASCAR legends", ["EARNHARDT", "GORDON", "PETTY", "JOHNSON"]], ["Under the hood", ["PISTON", "RADIATOR", "AXLE", "CLUTCH"]], ["___ CAR", ["RACE", "PACE", "STOCK", "SIDE"]]], [["At the pool", ["LANE", "GOGGLES", "KICKBOARD", "CHLORINE"]], ["Gymnastics moves", ["HANDSPRING", "CARTWHEEL", "DISMOUNT", "ROUNDOFF"]], ["Famous Tigers", ["WOODS", "TONY", "DANIEL", "HOBBES"]], ["Winter gear", ["SKIS", "SNOWBOARD", "SLED", "ICE SKATES"]]], [["Bases", ["FIRST", "SECOND", "THIRD", "HOME"]], ["Game segments", ["INNING", "PERIOD", "ROUND", "SET"]], ["Coins", ["QUARTER", "DIME", "NICKEL", "PENNY"]], ["Deer", ["DOE", "FAWN", "STAG", "BUCK"]]], [["Rivalry games", ["IRON BOWL", "THE GAME", "RED RIVER", "APPLE CUP"]], ["Conferences", ["SEC", "ACC", "BIG TEN", "BIG 12"]], ["Heisman winners", ["TEBOW", "BURROW", "MANZIEL", "NEWTON"]], ["___ RUSH", ["GOLD", "SUGAR", "PASS", "BUM"]]], [["Pickleball", ["DINK", "KITCHEN", "PADDLE", "RALLY"]], ["Kinds of races", ["DRAG", "SACK", "RELAY", "THREE-LEGGED"]], ["Bat types", ["MAPLE", "ASH", "ALUMINUM", "CORKED"]], ["Trees", ["OAK", "ELM", "BIRCH", "WILLOW"]]], [["Football scores", ["TOUCHDOWN", "SAFETY", "FIELD GOAL", "EXTRA POINT"]], ["On a scoreboard", ["CLOCK", "SCORE", "DOWN", "PERIOD"]], ["Jumping events", ["HIGH JUMP", "LONG JUMP", "POLE VAULT", "TRIPLE JUMP"]], ["Things you call", ["AUDIBLE", "UBER", "BLUFF", "SHOTGUN"]]], [["Cubs legends", ["BANKS", "SANTO", "SOSA", "SANDBERG"]], ["Yankees legends", ["RUTH", "JETER", "MANTLE", "GEHRIG"]], ["Fireplace", ["HEARTH", "GRATE", "POKER", "FLUE"]], ["Books of the Bible", ["ESTHER", "JOB", "MARK", "ACTS"]]], [["Reds legends", ["ROSE", "BENCH", "LARKIN", "GRIFFEY"]], ["Flowers", ["TULIP", "DAISY", "LILY", "ORCHID"]], ["Courtroom", ["JUDGE", "JURY", "GAVEL", "WITNESS"]], ["Dunk contest champs", ["CARTER", "JORDAN", "LAVINE", "WEBB"]]], [["Soccer clubs", ["ARSENAL", "CHELSEA", "LIVERPOOL", "BARCELONA"]], ["MLS teams", ["FIRE", "CREW", "GALAXY", "UNION"]], ["Announcers", ["BUCK", "NANTZ", "COLLINSWORTH", "ROMO"]], ["Space", ["COMET", "ORBIT", "NEBULA", "ROCKET"]]], [["Fort Wayne teams", ["KOMETS", "TINCAPS", "MAD ANTS", "MASTODONS"]], ["Minor league teams", ["MUD HENS", "IRONPIGS", "SEA DOGS", "RUBBERDUCKS"]], ["Fort Wayne venues", ["COLISEUM", "PARKVIEW FIELD", "SPORTONE", "MCMILLEN"]], ["___ FIELD", ["WRIGLEY", "SOLDIER", "LAMBEAU", "CORN"]]], [["Extreme sports", ["BMX", "SKYDIVING", "PARKOUR", "BUNGEE"]], ["Rock climbing", ["BELAY", "HARNESS", "CHALK", "CARABINER"]], ["Martial arts", ["KARATE", "JUDO", "TAEKWONDO", "JIU-JITSU"]], ["___ BELT", ["BLACK", "SEAT", "RUST", "TITLE"]]], [["Umpire calls", ["SAFE", "OUT", "BALK", "FOUL"]], ["In a dugout", ["SEEDS", "GUM", "HELMETS", "BAT RACK"]], ["Cheer squad", ["POM-POM", "PYRAMID", "MEGAPHONE", "CHANT"]], ["___ OUT", ["STRIKE", "TIME", "KNOCK", "SELL"]]], [["Hall of Fame QBs", ["MARINO", "ELWAY", "FAVRE", "MONTANA"]], ["One-team NBA states", ["UTAH", "INDIANA", "OREGON", "COLORADO"]], ["49ers greats", ["RICE", "YOUNG", "LOTT", "CRAIG"]], ["___ PASS", ["HALL", "BOARDING", "SCREEN", "FORWARD"]]], [["Pacers greats", ["MILLER", "HALIBURTON", "GEORGE", "SMITS"]], ["Reggies", ["JACKSON", "BUSH", "WHITE", "WAYNE"]], ["Colts greats", ["HARRISON", "FREENEY", "JAMES", "SATURDAY"]], ["At the Speedway", ["BRICKS", "WREATH", "PAGODA", "GASOLINE ALLEY"]]], [["Lakers greats", ["KOBE", "MAGIC", "SHAQ", "KAREEM"]], ["Bulls greats", ["JORDAN", "PIPPEN", "RODMAN", "ROSE"]], ["Steak cuts", ["RIBEYE", "SIRLOIN", "T-BONE", "FILET"]], ["Triangles", ["OFFENSE", "DORITO", "YIELD SIGN", "RACK"]]], [["Soccer stars", ["MESSI", "RONALDO", "PELE", "MBAPPE"]], ["Tennis stars", ["FEDERER", "NADAL", "SERENA", "DJOKOVIC"]], ["Golf legends", ["NICKLAUS", "PALMER", "HOGAN", "WATSON"]], ["Olympic legends", ["PHELPS", "BILES", "LEDECKY", "RETTON"]]], [["Baseball slang", ["DINGER", "HEATER", "CAN OF CORN", "FROZEN ROPE"]], ["Football slang", ["PICK SIX", "HAIL MARY", "PANCAKE", "BLITZ"]], ["Breakfast", ["WAFFLE", "OMELET", "HASH BROWNS", "BACON"]], ["Hockey slang", ["SNIPE", "CELLY", "BISCUIT", "CHIRP"]]], [["Mini golf", ["WINDMILL", "PUTTER", "CLOWN", "LOOP"]], ["Arcade", ["SKEE-BALL", "PINBALL", "AIR HOCKEY", "CLAW"]], ["Go-kart track", ["HELMET", "PIT", "FLAG", "LAP"]], ["Batting cage", ["TOKENS", "MACHINE", "NET", "TEE"]]], [["Kinds of fouls", ["PERSONAL", "TECHNICAL", "FLAGRANT", "OFFENSIVE"]], ["Point guard jobs", ["DRIBBLE", "PASS", "ASSIST", "STEAL"]], ["Box score", ["MINUTES", "POINTS", "REBOUNDS", "TURNOVERS"]], ["Pastries", ["DANISH", "ECLAIR", "SCONE", "CROISSANT"]]], [["NFC North", ["PACKERS", "BEARS", "LIONS", "VIKINGS"]], ["Cheese", ["CHEDDAR", "SWISS", "GOUDA", "BRIE"]], ["Wisconsin sports", ["BUCKS", "BREWERS", "BADGERS", "ADMIRALS"]], ["___ BAY", ["GREEN", "TAMPA", "EAST", "BOTANY"]]], [["AFC South", ["COLTS", "TEXANS", "TITANS", "JAGUARS"]], ["Greek myth", ["ZEUS", "HERCULES", "ATLAS", "APOLLO"]], ["Luxury cars", ["BENTLEY", "PORSCHE", "LEXUS", "MASERATI"]], ["Lucas Oil Stadium", ["ROOF", "WINDOW", "TURF", "HORSESHOE"]]], [["NFC East", ["COWBOYS", "EAGLES", "GIANTS", "COMMANDERS"]], ["Fairy tale folk", ["DWARF", "WITCH", "TROLL", "OGRE"]], ["In a Western", ["SALOON", "SHERIFF", "POSSE", "STAGECOACH"]], ["___ STAR", ["LONE", "ALL", "ROCK", "NORTH"]]], [["AFC West", ["CHIEFS", "RAIDERS", "BRONCOS", "CHARGERS"]], ["Phone accessories", ["CASE", "CABLE", "EARBUDS", "POPSOCKET"]], ["Fords", ["MUSTANG", "RANGER", "EXPLORER", "ESCAPE"]], ["Kansas City things", ["BBQ", "JAZZ", "ARROWHEAD", "ROYALS"]]], [["AL Central", ["GUARDIANS", "TIGERS", "TWINS", "ROYALS"]], ["Family", ["TRIPLETS", "COUSINS", "SIBLINGS", "IN-LAWS"]], ["Minnesota teams", ["VIKINGS", "WILD", "LYNX", "TIMBERWOLVES"]], ["Ballpark parts", ["MOUND", "DUGOUT", "BULLPEN", "WARNING TRACK"]]], [["NL West", ["DODGERS", "PADRES", "ROCKIES", "DIAMONDBACKS"]], ["Snakes", ["COBRA", "PYTHON", "VIPER", "MAMBA"]], ["Mountains", ["ALPS", "ANDES", "OZARKS", "SMOKIES"]], ["LONG ___", ["SNAPPER", "SHOT", "JUMP", "BALL"]]], [["Trophies", ["LOMBARDI", "STANLEY", "HEISMAN", "LARRY O'BRIEN"]], ["Tool brands", ["DEWALT", "CRAFTSMAN", "MILWAUKEE", "RYOBI"]], ["Championship gear", ["RING", "BANNER", "HAT", "T-SHIRT"]], ["Things you raise", ["FLAG", "ROOF", "GLASS", "EYEBROW"]]], [["Cornhole", ["BOARD", "BAG", "AIRMAIL", "SLIDER"]], ["Disc golf", ["DISC", "BASKET", "TEE PAD", "CHAINS"]], ["Horseshoes", ["RINGER", "STAKE", "LEANER", "PITCH"]], ["___BOARD", ["SCORE", "SKATE", "SURF", "DART"]]], [["Fantasy football", ["DRAFT", "WAIVER", "SLEEPER", "BUST"]], ["Betting terms", ["SPREAD", "PARLAY", "OVER", "MONEYLINE"]], ["Sandwich spreads", ["MAYO", "MUSTARD", "JAM", "BUTTER"]], ["___PICK", ["TOOTH", "ICE", "GUITAR", "NIT"]]], [["Basketball movies", ["SPACE JAM", "HOOP DREAMS", "COACH CARTER", "BLUE CHIPS"]], ["Golf movies", ["CADDYSHACK", "HAPPY GILMORE", "TIN CUP", "BAGGER VANCE"]], ["Hockey movies", ["SLAP SHOT", "MIGHTY DUCKS", "MIRACLE", "GOON"]], ["Racing movies", ["CARS", "RUSH", "TALLADEGA", "DAYS OF THUNDER"]]], [["Decathlon events", ["DISCUS", "JAVELIN", "SHOT PUT", "POLE VAULT"]], ["Triathlon", ["SWIM", "BIKE", "RUN", "TRANSITION"]], ["Rowing", ["OAR", "COXSWAIN", "SHELL", "STROKE"]], ["Equestrian", ["SADDLE", "REINS", "STIRRUP", "BRIDLE"]]], [["Billiards games", ["EIGHT BALL", "NINE BALL", "SNOOKER", "CUTTHROAT"]], ["Bar games", ["SHUFFLEBOARD", "FOOSBALL", "TRIVIA", "KARAOKE"]], ["Card games", ["EUCHRE", "SPADES", "HEARTS", "RUMMY"]], ["Dice games", ["YAHTZEE", "CRAPS", "FARKLE", "BUNCO"]]], [["College hoops coaches", ["KNIGHT", "KRZYZEWSKI", "WOODEN", "IZZO"]], ["Purdue greats", ["BREES", "EDEY", "ROBINSON", "GRIESE"]], ["IU greats", ["THOMAS", "ALFORD", "CHEANEY", "OLADIPO"]], ["Notre Dame things", ["GOLDEN DOME", "LEPRECHAUN", "GROTTO", "FIGHT SONG"]]], [["Indiana college towns", ["BLOOMINGTON", "SOUTH BEND", "MUNCIE", "WEST LAFAYETTE"]], ["Big Ten mascots", ["HERKY", "SPARTY", "BUCKY", "GOLDY"]], ["Trophy games", ["OAKEN BUCKET", "BROWN JUG", "BUNYAN'S AXE", "ILLIBUCK"]], ["Hoosier Hysteria", ["GYM", "BARN", "HICKORY", "MILAN"]]], [["Skating jumps", ["AXEL", "LUTZ", "SALCHOW", "TOE LOOP"]], ["Winter fun", ["SLEDDING", "TUBING", "SNOWSHOE", "ICE FISHING"]], ["At the rink", ["BOARDS", "FACEOFF DOT", "PENALTY BOX", "ZAMBONI"]], ["ICE ___", ["CREAM", "CUBE", "BERG", "PICK"]]], [["Hunting", ["BLIND", "DECOY", "CAMO", "STAND"]], ["Shooting sports", ["SKEET", "TRAP", "BIATHLON", "PAINTBALL"]], ["Camping", ["TENT", "LANTERN", "COOLER", "S'MORES"]], ["DUCK ___", ["CALL", "TAPE", "BOAT", "DYNASTY"]]], [["Parts of a golf club", ["GRIP", "SHAFT", "HEAD", "FACE"]], ["Parts of a bat", ["KNOB", "BARREL", "HANDLE", "SWEET SPOT"]], ["Parts of a football", ["LACES", "PIGSKIN", "BLADDER", "STRIPE"]], ["Parts of a hoop", ["RIM", "NET", "BACKBOARD", "SQUARE"]]], [["Pro mascots", ["PHANATIC", "GRITTY", "BOOMER", "BLUE"]], ["Generations", ["MILLENNIAL", "ZOOMER", "GEN X", "SILENT"]], ["Ballpark sounds", ["ORGAN", "VENDOR", "CRACK", "ANTHEM"]], ["Seventh inning", ["STRETCH", "SONG", "PEANUTS", "CRACKER JACK"]]], [["In a gym bag", ["TOWEL", "SNEAKERS", "DEODORANT", "PROTEIN BAR"]], ["Yoga", ["MAT", "BLOCK", "STRAP", "POSE"]], ["Weightlifting", ["SNATCH", "CLEAN", "JERK", "DEADLIFT"]], ["___ PRESS", ["BENCH", "FRENCH", "FULL-COURT", "PRINTING"]]], [["Hiking", ["TRAIL", "BOOTS", "SUMMIT", "SWITCHBACK"]], ["Kayaking", ["RAPIDS", "PORTAGE", "EDDY", "ROLL"]], ["Sailing", ["JIB", "MAST", "TACK", "KEEL"]], ["ROCK ___", ["CLIMBING", "BOTTOM", "STAR", "CANDY"]]], [["Super Bowl cities", ["MIAMI", "NEW ORLEANS", "TAMPA", "GLENDALE"]], ["Football weather", ["SNOW", "FOG", "WIND", "MUD"]], ["Commercial stars", ["CLYDESDALE", "GECKO", "FLO", "PUPPY"]], ["Super Bowl numerals", ["XL", "LIV", "IX", "XXV"]]], [["Court surfaces", ["CLAY", "GRASS", "HARD", "CARPET"]], ["Field surfaces", ["TURF", "SOD", "DIRT", "INFIELD"]], ["Boxing greats", ["ALI", "TYSON", "FRAZIER", "FOREMAN"]], ["HOME ___", ["RUN", "PLATE", "STRETCH", "FIELD"]]], [["Sports brothers", ["KELCE", "WATT", "MANNING", "BALL"]], ["Tight ends", ["GRONK", "KITTLE", "GATES", "GONZALEZ"]], ["Aces", ["KERSHAW", "SCHERZER", "VERLANDER", "SKENES"]], ["___ BROTHERS", ["WRIGHT", "MARIO", "JONAS", "BLUES"]]], [["Sneaker brands", ["NIKE", "ADIDAS", "JORDAN", "CONVERSE"]], ["Sports drinks", ["GATORADE", "POWERADE", "BODYARMOR", "PRIME"]], ["Game day wear", ["JERSEY", "CLEATS", "VISOR", "WRISTBAND"]], ["PRIME ___", ["TIME", "RIB", "NUMBER", "MINISTER"]]], [["Ways to score", ["RUN", "GOAL", "BASKET", "TRY"]], ["Zero in sports", ["LOVE", "NIL", "DUCK", "GOOSE EGG"]], ["Nobody wins", ["DRAW", "PUSH", "DEADLOCK", "STALEMATE"]], ["Overtime", ["SUDDEN DEATH", "SHOOTOUT", "EXTRA INNINGS", "TIEBREAK"]]], [["Contract words", ["ROOKIE", "MAX", "FRANCHISE TAG", "OPTION"]], ["Injury report", ["QUESTIONABLE", "DOUBTFUL", "OUT", "PROBABLE"]], ["Roster moves", ["WAIVE", "TRADE", "SIGN", "CALL UP"]], ["Front office", ["GM", "SCOUT", "OWNER", "CAPOLOGIST"]]], [["Ballparks", ["WRIGLEY", "FENWAY", "CAMDEN YARDS", "PNC"]], ["Bank-named stadiums", ["CHASE", "CITI", "TRUIST", "US BANK"]], ["NFL stadiums", ["SOFI", "LUCAS OIL", "SUPERDOME", "GILLETTE"]], ["Arenas", ["GAINBRIDGE", "UNITED CENTER", "THE GARDEN", "CRYPTO"]]], [["Things fans do", ["WAVE", "CHANT", "BOO", "TAILGATE"]], ["Fan gear", ["FOAM FINGER", "FACE PAINT", "RALLY TOWEL", "CHEESEHEAD"]], ["Stadium jobs", ["USHER", "VENDOR", "GROUNDSKEEPER", "BAT BOY"]], ["Jumbotron", ["KISS CAM", "HAT SHUFFLE", "DANCE CAM", "REPLAY"]]], [["Youth sports", ["TEE BALL", "TRAVEL TEAM", "SNACK SHACK", "ORANGE SLICES"]], ["Coach's bag", ["WHISTLE", "CLIPBOARD", "CONES", "STOPWATCH"]], ["Parents in the stands", ["CHAIR", "COOLER", "UMBRELLA", "BLANKET"]], ["Gym class", ["DODGEBALL", "PARACHUTE", "PACER TEST", "SCOOTERS"]]], [["Card collecting", ["TOPPS", "MINT", "ROOKIE", "GRADED"]], ["Memorabilia", ["AUTOGRAPH", "BOBBLEHEAD", "PENNANT", "TICKET STUB"]], ["Video game series", ["MADDEN", "NBA 2K", "THE SHOW", "FIFA"]], ["___ CARD", ["WILD", "YELLOW", "SCORE", "REPORT"]]], [["In a golf bag", ["TEES", "BALLS", "GLOVE", "RANGEFINDER"]], ["On the green", ["TAP-IN", "LAG", "BREAK", "LIP OUT"]], ["Golf outing", ["BEST BALL", "SHOTGUN START", "HANDICAP", "SKINS"]], ["19th hole", ["CLUBHOUSE", "BURGER", "SCORECARD", "PATIO"]]], [["Selection Sunday", ["BUBBLE", "BID", "COMMITTEE", "SNUB"]], ["Kinds of defense", ["ZONE", "MAN", "PRESS", "BOX-AND-ONE"]], ["Kinds of offense", ["MOTION", "PRINCETON", "FAST BREAK", "ISO"]], ["Buzzer beater", ["HEAVE", "PRAYER", "SWISH", "BANK"]]], [["Hockey legends", ["GRETZKY", "OVECHKIN", "CROSBY", "LEMIEUX"]], ["Goalie gear", ["PADS", "BLOCKER", "TRAPPER", "CAGE"]], ["POWER ___", ["PLAY", "FORWARD", "NAP", "BALL"]], ["HAT ___", ["TRICK", "RACK", "BOX", "HAIR"]]], [["WNBA stars", ["CLARK", "WILSON", "TAURASI", "BIRD"]], ["Women's soccer stars", ["MORGAN", "RAPINOE", "HAMM", "WAMBACH"]], ["Iowa things", ["CORN", "HAWKEYE", "CAUCUS", "FIELD OF DREAMS"]], ["Logos", ["SWOOSH", "JUMPMAN", "THREE STRIPES", "GOLDEN ARCHES"]]], [["MMA", ["OCTAGON", "TAP OUT", "CHOKE", "GROUND GAME"]], ["Shapes in sports", ["DIAMOND", "RING", "OVAL", "GRIDIRON"]], ["Jewelry", ["NECKLACE", "BRACELET", "EARRING", "PENDANT"]], ["Title rounds", ["FINALS", "WORLD SERIES", "SUPER BOWL", "STANLEY CUP"]]], [["Spring training", ["GRAPEFRUIT", "CACTUS", "SPLIT SQUAD", "NON-ROSTER"]], ["Opening Day", ["BUNTING", "FIRST PITCH", "FLYOVER", "SELLOUT"]], ["February sports", ["DAYTONA", "SIGNING DAY", "ALL-STAR GAME", "COMBINE"]], ["___ LEAGUE", ["LITTLE", "IVY", "PREMIER", "JUSTICE"]]]];
  var COL = ["#f9df6d", "#a0c35a", "#b0c4ef", "#ba81c5"],
    EMO = ["🟨", "🟩", "🟦", "🟪"];
  var dayN = function dayN() {
    var _KEY$split$map = KEY.split("-").map(Number),
      _KEY$split$map2 = _slicedToArray(_KEY$split$map, 3),
      y = _KEY$split$map2[0],
      m = _KEY$split$map2[1],
      d = _KEY$split$map2[2];
    return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2026, 9, 25)) / 864e5);
  };
  var pIdx = function pIdx() {
    return (dayN() % PUZ.length + PUZ.length) % PUZ.length;
  };
  var rk = function rk() {
    return "bdd:den:sgroups:" + KEY + ":" + (me ? me.id : "");
  };
  var shuffle = function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var _ref = [a[j], a[i]];
      a[i] = _ref[0];
      a[j] = _ref[1];
    }
    return a;
  };
  var rr = function rr(c, x, y, w, h, r) {
    c.beginPath();
    if (c.roundRect) c.roundRect(x, y, w, h, r);else c.rect(x, y, w, h);
  };
  var mmss = function mmss(t) {
    return "".concat(Math.floor(t / 60), ":").concat(String(Math.floor(t % 60)).padStart(2, "0"));
  };
  var speed = function speed(sec, limit, pts) {
    return Math.round(pts * Math.max(0, 1 - sec / limit));
  };
  var scoreOf = function scoreOf(s) {
    return s.won ? 1000 - 100 * s.mist : 50 + 100 * s.found;
  };
  function fitText(c, str, x, y, w, maxSz, col, one) {
    c.fillStyle = col;
    c.textAlign = "center";
    c.textBaseline = "middle";
    var lines = !one && str.length > 9 && str.includes(" ") ? str.split(" ") : [str];
    var ln = lines.length > 2 ? [lines.slice(0, Math.ceil(lines.length / 2)).join(" "), lines.slice(Math.ceil(lines.length / 2)).join(" ")] : lines;
    var sz = maxSz;
    for (; sz > 9; sz--) {
      c.font = "700 ".concat(sz, "px ").concat(G.UI);
      if (ln.every(function (l) {
        return c.measureText(l).width <= w;
      })) break;
    }
    ln.forEach(function (l, i) {
      return c.fillText(l, x, y + (i - (ln.length - 1) / 2) * sz * 1.1);
    });
  }
  defGame({
    key: "sgroups",
    name: "Sports Groups",
    icon: "🏟️",
    max: 1000,
    cat: "den",
    puzzle: true,
    blurb: "Daily: Groups, sports edition.",
    how: "Find four groups of four sports things that share something. Tap four tiles, then Submit. Watch for tiles that seem to fit more than one group. Gold is the easiest group, then green, blue, and purple. You get 4 mistakes and one go per day. Score: a solve is 1000, minus 100 per mistake. Time doesn't count. Missing it is 50, plus 100 per group you found. No clock on screen, so take your time.",
    reset: function reset(G) {
      var p = PUZ[pIdx()],
        s = G.s = {
          p: p,
          sel: [],
          msg: "",
          msgT: 0,
          shake: 0,
          btns: [],
          postT: 0
        };
      var r = store.get(rk());
      if (r && r.order) Object.assign(s, {
        order: r.order,
        solved: r.solved,
        mist: r.mist,
        el: r.el,
        guesses: r.guesses || [],
        done: r.done,
        won: r.won,
        found: r.found || 0,
        posted: r.posted,
        score: r.score || 0
      });else Object.assign(s, {
        order: shuffle(p.flatMap(function (g) {
          return g[1];
        })),
        solved: [],
        mist: 0,
        el: 0,
        guesses: [],
        done: false,
        won: false,
        found: 0
      });
    },
    persist: function persist(G) {
      var s = G.s;
      store.set(rk(), {
        order: s.order,
        solved: s.solved,
        mist: s.mist,
        el: s.el,
        guesses: s.guesses,
        done: s.done,
        won: s.won,
        found: s.found,
        posted: s.posted,
        score: s.done ? scoreOf(s) : 0
      });
    },
    info: function info(G) {
      var s = G.s,
        grid = s.guesses.map(function (k) {
          return k.split("|").map(function (w) {
            return EMO[s.p.findIndex(function (g) {
              return g[1].includes(w);
            })];
          }).join("");
        }).join("\n");
      return {
        score: scoreOf(s),
        grid: grid,
        title: !s.won ? "Next time!" : s.mist ? "Solved it!" : "Perfect! 🐶",
        sub: s.won ? "All four groups with ".concat(s.mist, " mistake").concat(s.mist === 1 ? "" : "s", ". ").concat(scoreOf(s), " pts.") : "You found ".concat(s.found, " of 4 groups. ").concat(scoreOf(s), " pts."),
        share: "Sports Groups #".concat(dayN() + 1, " ").concat(s.won ? s.mist ? s.mist + " mistake" + (s.mist > 1 ? "s" : "") : "perfect" : "X", "\n").concat(grid)
      };
    },
    finish: function finish(G, won) {
      var s = G.s;
      s.done = true;
      s.won = won;
      s.found = s.solved.length;
      if (!won) for (var g = 0; g < 4; g++) if (!s.solved.includes(g)) s.solved.push(g);
      s.order = [];
      s.sel = [];
      s.postT = 1.4;
      this.persist(G);
      G.sfx(won ? "win" : "lose");
      s.msg = !won ? "Next time!" : s.mist ? "Nice!" : "Perfect!";
      s.msgT = 1.4;
    },
    submit: function submit(G) {
      var s = G.s;
      if (s.sel.length !== 4 || s.done) return;
      var key = s.sel.slice().sort().join("|");
      if (s.guesses.includes(key)) {
        s.msg = "Already guessed!";
        s.msgT = 1.6;
        return;
      }
      s.guesses.push(key);
      var hit = s.p.findIndex(function (g) {
        return s.sel.every(function (w) {
          return g[1].includes(w);
        });
      });
      if (hit >= 0) {
        s.solved.push(hit);
        s.order = s.order.filter(function (w) {
          return !s.sel.includes(w);
        });
        s.sel = [];
        G.sfx("pop");
        if (s.solved.length === 4) return this.finish(G, true);
      } else {
        var close = s.p.some(function (g) {
          return s.sel.filter(function (w) {
            return g[1].includes(w);
          }).length === 3;
        });
        s.mist++;
        s.shake = 0.4;
        G.buzz();
        s.msg = close ? "One away..." : "Not quite";
        s.msgT = 1.6;
        if (s.mist >= 4) return this.finish(G, false);
      }
      this.persist(G);
    },
    update: function update(G, dt) {
      var s = G.s;
      if (!s.done) {
        s.el += dt;
        s.ck = (s.ck || 0) + dt;
        if (s.ck > 2) {
          s.ck = 0;
          this.persist(G);
        }
      }
      if (s.msgT > 0) s.msgT -= dt;
      if (s.shake > 0) s.shake -= dt;
      if (s.done && !s.posted && s.postT > 0) {
        s.postT -= dt;
        if (s.postT <= 0) {
          s.posted = true;
          this.persist(G);
          G.post(scoreOf(s), this.info(G));
        }
      }
    },
    layout: function layout(G) {
      var top = 46,
        gap = 8,
        w = (G.W - 24 - gap * 3) / 4,
        h = Math.min(76, (G.H - top - 160) / 4 - gap);
      return {
        top: top,
        gap: gap,
        w: w,
        h: h
      };
    },
    draw: function draw(G, c) {
      var s = G.s,
        dk = G.dark(),
        L = this.layout(G),
        ink = dk ? "#fff" : "#121213";
      c.fillStyle = dk ? "#121213" : "#ffffff";
      c.fillRect(0, 0, G.W, G.H);
      c.fillStyle = ink;
      c.font = "500 16px ".concat(G.UI);
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(s.done ? s.won ? "Solved!" : "The groups were:" : "Create four groups of four!", G.W / 2, 22);
      var y = L.top;
      s.solved.forEach(function (g) {
        var cat = s.p[g];
        c.fillStyle = COL[g];
        rr(c, 12, y, G.W - 24, L.h, 8);
        c.fill();
        fitText(c, cat[0].toUpperCase(), G.W / 2, y + L.h * 0.34, G.W - 40, 16, "#121213", true);
        c.font = "400 ".concat(Math.min(15, L.h * 0.22), "px ").concat(G.UI);
        c.fillStyle = "#121213";
        c.fillText(cat[1].join(", "), G.W / 2, y + L.h * 0.68, G.W - 30);
        y += L.h + L.gap;
      });
      var off = s.shake > 0 ? Math.sin(s.shake * 60) * 5 : 0;
      s.btns = [];
      s.order.forEach(function (wd, i) {
        var col = i % 4,
          row = Math.floor(i / 4),
          x = 12 + col * (L.w + L.gap),
          yy = y + row * (L.h + L.gap),
          on = s.sel.includes(wd),
          dx = on ? off : 0;
        c.fillStyle = on ? "#5a594e" : dk ? "#3a3a3c" : "#efefe6";
        rr(c, x + dx, yy, L.w, L.h, 8);
        c.fill();
        fitText(c, wd, x + L.w / 2 + dx, yy + L.h / 2, L.w - 8, 16, on ? "#fff" : ink);
        s.btns.push({
          x: x,
          y: yy,
          w: L.w,
          h: L.h,
          wd: wd
        });
      });
      y = L.top + 4 * (L.h + L.gap) + 4;
      if (!s.done) {
        c.fillStyle = ink;
        c.font = "400 15px ".concat(G.UI);
        c.textAlign = "right";
        c.fillText("Mistakes remaining:", G.W / 2 + 30, y + 14);
        for (var i = 0; i < 4 - s.mist; i++) {
          c.fillStyle = "#5a594e";
          c.beginPath();
          c.arc(G.W / 2 + 46 + i * 20, y + 14, 7, 0, 7);
          c.fill();
        }
        var bw = (G.W - 24 - 16) / 3,
          by = y + 40;
        s.btns.push(Object.assign(G.pill(c, 12, by, bw, 48, "Shuffle"), {
          k: "shuf"
        }));
        s.btns.push(Object.assign(G.pill(c, 20 + bw, by, bw, 48, "Deselect all", false, !s.sel.length), {
          k: "clr"
        }));
        s.btns.push(Object.assign(G.pill(c, 28 + 2 * bw, by, bw, 48, "Submit", s.sel.length === 4, s.sel.length !== 4), {
          k: "go"
        }));
      } else if (s.posted) {
        var _bw = Math.min(240, G.W - 60);
        s.btns.push(Object.assign(G.pill(c, G.W / 2 - _bw / 2, y + 20, _bw, 48, "See results", true), {
          k: "res"
        }));
      }
      if (s.msgT > 0 && s.msg) {
        c.save();
        c.globalAlpha = Math.min(1, s.msgT * 2);
        c.font = "600 15px ".concat(G.UI);
        var w = c.measureText(s.msg).width + 30;
        c.fillStyle = dk ? "#fff" : "#121213";
        rr(c, G.W / 2 - w / 2, 54, w, 38, 6);
        c.fill();
        c.fillStyle = dk ? "#121213" : "#fff";
        c.textAlign = "center";
        c.fillText(s.msg, G.W / 2, 74);
        c.restore();
      }
    },
    tap: function tap(G, x, y) {
      var s = G.s,
        b = s.btns.find(function (b) {
          return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
        });
      if (!b) return;
      if (b.k === "res") return G.results(this.info(G));
      if (s.done) return;
      if (b.wd) {
        var i = s.sel.indexOf(b.wd);
        if (i >= 0) s.sel.splice(i, 1);else if (s.sel.length < 4) s.sel.push(b.wd);
      } else if (b.k === "shuf") shuffle(s.order);else if (b.k === "clr") s.sel = [];else if (b.k === "go") this.submit(G);
    },
    onKey: function onKey(G, k, d) {
      if (d && k === "Enter") this.submit(G);
    }
  });
})();