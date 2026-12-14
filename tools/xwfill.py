"""Crossword grid filler for the Mini (5x5) and the Midi (7x7).

Fills a black-square pattern with common English words, skipping any word in a banned set,
so new grids never reuse an answer (tools/repeats.mjs checks the rules). Clues are written by hand.

  pip install --break-system-packages wordfreq;  apt-get install wamerican   (the /usr/share/dict list: no names or odd fill)
  from xwfill import fill;  fill(["#....", ".....", ...], banned={"stone", ...})  ->  list of row strings or None
"""
import random, re
from wordfreq import top_n_list
_DICT = {w.strip() for w in open("/usr/share/dict/american-english") if w.strip().isalpha() and w.strip().islower()}
# words we never want in a family puzzle, plus odd fill that slips through the dictionary
BLOCK = set("""vulva gunmen greys hanged orgasm rapes herpes erotica twerk fulfil chilli tonne randy stoner lewd psycho bigot dope vaping rimes abed sex sexy sexual nude naked kill killer killed rape raped porn drug drugs bitch damn hell slut whore
nazi nazis gay gays fag dick cock anal anus penis vagina boob boobs tit tits ass arse crap piss shit fuck bloody
enema suicide murder heroin cocaine bomb bombs gun guns rifle rifles kills dead death deaths die died dies dying abuse
abort slave slaves racist rapist pimp stab stabbed corpse casket coffin cancer tumor panty imams jihad isis pussy thong urine
abuser opium opiate ghetto wanton obese asses demon coven dike snort homie gonna sorta wanna kiddo
alt avg bpm cal dds deb ems esp est eta etc fem fer fwd gen hep hes iii inc ind int med meg mes mil nos nth pas pct
rep rho rps rte sec sic tbs tel tho tsp wot yrs assn asst misc opts thru yous wack wadi thou ere eds dos dis sol
hrs ids ins ups mas tam tat tor lea lee dun hah psst meh yon thine hither sabre ageing daemon curie liege reeve
pasha senna swami edema stent polio tibia cilia aline calif anode basal folio duchy canto cantor salter copped
spacey snoopy tony roger billy belle piper sync exec sera sect dyer mambo gyro taro bloc
mads pres lupin rpm cyst hos lynch trans kneed covey islet tic altho enrol tats secs guano boney dilly fells erg
micra attar octal ell hickey shes tbsp bagged sod nether wen acetic ovoid sot sharia cur vol doped orgy ani labia
earls moron barf bonnie amt col boner resp gens gassed porno cis peed bra neg mos isms var hart rhea pram hemp
mimosa laity chino axial wad hookah booze beer vodka bong pot weed stoned
sim situ anion lib dimer imaged raja zed teed bilge abet egged pent
viz lupus bras vii banging arsenic urinal racism sox soya boned abuses tun cartel cum hath tensor fester ifs pee
armpit lam lager mph lbs mfg beers gulag beer wine whisky
pis dpi semen multi pus snot mpg approx offs sleaze berg pkg kinda hypo
nigga nigger niggas matt tron booby ftp atty obj alts diss uterus chad fecal feces saree corp foo debs poss burka
adv phallic sissy libido illus orgies caudal ameer ripper ells
bldg natl voyeur waldo diff peyote gees sepsis bowel dept noose
milf midget erotic cont acct xii xiv xiii xvi xvii xix xxi pol sahib cosy seduce gotta womb""".split())


def words(top=30000):
    """Common words by length, most common first."""
    out = {}
    for w in top_n_list("en", top):
        if re.fullmatch("[a-z]{3,7}", w) and w not in BLOCK and w in _DICT:
            out.setdefault(len(w), []).append(w)
    return out


def slots(rows):
    n, s = len(rows), []
    for r in range(n):
        for c in range(n):
            if rows[r][c] == "#":
                continue
            if (c == 0 or rows[r][c - 1] == "#") and c + 1 < n and rows[r][c + 1] != "#":
                k = c
                while k < n and rows[r][k] != "#":
                    k += 1
                s.append([(r, x) for x in range(c, k)])
            if (r == 0 or rows[r - 1][c] == "#") and r + 1 < n and rows[r + 1][c] != "#":
                k = r
                while k < n and rows[k][c] != "#":
                    k += 1
                s.append([(y, c) for y in range(r, k)])
    return s


def fill(pattern, banned=(), top=30000, seed=None, pool=None, tries=30, budget=4000):
    """pattern: list of strings, '#' = black, anything else = open. Returns filled rows or None."""
    rnd = random.Random(seed)
    pool = pool or words(top)
    banned = set(banned)
    S = slots(pattern)
    lens = {len(sl) for sl in S}
    allw = {L: [w for w in pool.get(L, []) if w not in banned] for L in lens}
    idx = {L: {} for L in lens}
    for L in lens:
        for w in allw[L]:
            for i, ch in enumerate(w):
                idx[L].setdefault((i, ch), set()).add(w)
    for _ in range(tries):
        # common words first, with noise so each grid differs
        rank = {w: i * rnd.uniform(0.3, 1.7) for L in lens for i, w in enumerate(allw[L])}
        grid = {(r, c): None for r, row in enumerate(pattern) for c, ch in enumerate(row) if ch != "#"}
        used, left = set(), [budget]

        def cands(sl):
            L, sets = len(sl), []
            for i, p in enumerate(sl):
                if grid[p] is not None:
                    sets.append(idx[L].get((i, grid[p]), set()))
            if not sets:
                return set(allw[L])
            sets.sort(key=len)
            out = set(sets[0])
            for x in sets[1:]:
                out &= x
            return out - used

        def go(open_slots):
            if not open_slots:
                return True
            left[0] -= 1
            if left[0] < 0:
                return False
            best, bestc = None, None
            for sl in open_slots:
                cs = cands(sl)
                if best is None or len(cs) < len(bestc):
                    best, bestc = sl, cs
                    if not cs:
                        return False
            rest = [x for x in open_slots if x is not best]
            for w in sorted(bestc, key=rank.get)[:300]:
                prev = [grid[p] for p in best]
                for p, ch in zip(best, w):
                    grid[p] = ch
                used.add(w)
                if go(rest):
                    return True
                used.discard(w)
                for p, ch in zip(best, prev):
                    grid[p] = ch
            return False

        if go(S):
            return ["".join("#" if ch == "#" else grid[(r, c)] for c, ch in enumerate(row)) for r, row in enumerate(pattern)]
    return None
