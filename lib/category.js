/**
 * ============================================================================
 * 3D WEBGL PLAYGROUND — CATEGORY & PLAZA GROUPING UTILITIES
 * ============================================================================
 */

// Základní nadřazené typy
const TYPE_ALL = "All";
const TYPE_GAME = "Game";
const TYPE_SIMULATION = "Simulation";

// Rozšířený seznam herních a simulačních kategorií
const CATEGORY_ARCADE = "Arcade";
const CATEGORY_ACTION = "Action";
const CATEGORY_SHOOTER = "Shooter";
const CATEGORY_STRATEGY = "Strategy";
const CATEGORY_PUZZLE = "Puzzle";
const CATEGORY_SPORTS = "Sports";
const CATEGORY_HORROR = "Horror";
const CATEGORY_SURVIVAL = "Survival";
const CATEGORY_ADVENTURE = "Adventure";
const CATEGORY_RACING = "Racing";
const CATEGORY_PLATFORMER = "Platformer";
const CATEGORY_SANDBOX = "Sandbox";
const CATEGORY_CASUAL = "Casual";
const CATEGORY_BOARD = "Board";
const CATEGORY_CARD = "Card";
const CATEGORY_STEALTH = "Stealth";
const CATEGORY_RHYTHM = "Rhythm";
const CATEGORY_SIMULATION = "Simulation";
const CATEGORY_PHYSICS = "Physics";
const CATEGORY_OTHER = "Other";

/**
 * Definice kategorií:
 * - keywords: klíčová slova hledaná case-insensitive v textu meta.json -> category
 * - baseType: výchozí nadřazený typ (Game / Simulation)
 * - emoji & badgeClass: vizuální styl pro UI (list.html / index.html)
 */
const CATEGORY_DEFINITIONS = [
    {
        id: CATEGORY_HORROR,
        baseType: TYPE_GAME,
        emoji: "👻",
        keywords: ["horror", "scary", "zombie", "spooky", "thriller"],
        badgeClass: "bg-red-500/20 text-red-200 border-red-400/35"
    },
    {
        id: CATEGORY_SHOOTER,
        baseType: TYPE_GAME,
        emoji: "🎯",
        keywords: ["shooter", "fps", "sniper", "gun", "combat"],
        badgeClass: "bg-orange-500/20 text-orange-200 border-orange-400/35"
    },
    {
        id: CATEGORY_RACING,
        baseType: TYPE_GAME,
        emoji: "🏎️",
        keywords: ["racing", "race", "drift", "driving", "rally", "kart"],
        badgeClass: "bg-amber-500/20 text-amber-200 border-amber-400/35"
    },
    {
        id: CATEGORY_STRATEGY,
        baseType: TYPE_GAME,
        emoji: "♟️",
        keywords: ["strategy", "tactical", "tactics", "tower defense", "rts", "turn-based"],
        badgeClass: "bg-indigo-500/20 text-indigo-200 border-indigo-400/35"
    },
    {
        id: CATEGORY_PUZZLE,
        baseType: TYPE_GAME,
        emoji: "🧩",
        keywords: ["puzzle", "logic", "brain", "riddle", "maze"],
        badgeClass: "bg-violet-500/20 text-violet-200 border-violet-400/35"
    },
    {
        id: CATEGORY_SPORTS,
        baseType: TYPE_GAME,
        emoji: "⚽",
        keywords: ["sports", "sport", "golf", "bowling", "tennis", "football", "basketball", "climbing"],
        badgeClass: "bg-lime-500/20 text-lime-200 border-lime-400/35"
    },
    {
        id: CATEGORY_SURVIVAL,
        baseType: TYPE_GAME,
        emoji: "🏕️",
        keywords: ["survival", "survive"],
        badgeClass: "bg-teal-500/20 text-teal-200 border-teal-400/35"
    },
    {
        id: CATEGORY_ADVENTURE,
        baseType: TYPE_GAME,
        emoji: "🧭",
        keywords: ["adventure", "exploration", "explore", "quest", "rpg"],
        badgeClass: "bg-cyan-500/20 text-cyan-200 border-cyan-400/35"
    },
    {
        id: CATEGORY_PLATFORMER,
        baseType: TYPE_GAME,
        emoji: "🏃",
        keywords: ["platformer", "platform", "parkour", "jump"],
        badgeClass: "bg-sky-500/20 text-sky-200 border-sky-400/35"
    },
    {
        id: CATEGORY_STEALTH,
        baseType: TYPE_GAME,
        emoji: "🕵️",
        keywords: ["stealth", "sneak", "spy"],
        badgeClass: "bg-slate-500/25 text-slate-200 border-slate-400/35"
    },
    {
        id: CATEGORY_BOARD,
        baseType: TYPE_GAME,
        emoji: "🎲",
        keywords: ["board", "dice", "tabletop", "chess", "checkers"],
        badgeClass: "bg-yellow-500/20 text-yellow-200 border-yellow-400/35"
    },
    {
        id: CATEGORY_CARD,
        baseType: TYPE_GAME,
        emoji: "🃏",
        keywords: ["card", "cards", "poker", "blackjack", "deck"],
        badgeClass: "bg-pink-500/20 text-pink-200 border-pink-400/35"
    },
    {
        id: CATEGORY_RHYTHM,
        baseType: TYPE_GAME,
        emoji: "🎵",
        keywords: ["rhythm", "music", "beat"],
        badgeClass: "bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-400/35"
    },
    {
        id: CATEGORY_SANDBOX,
        baseType: TYPE_SIMULATION,
        emoji: "🧱",
        keywords: ["sandbox", "creative", "builder", "building"],
        badgeClass: "bg-emerald-500/20 text-emerald-200 border-emerald-400/35"
    },
    {
        id: CATEGORY_PHYSICS,
        baseType: TYPE_SIMULATION,
        emoji: "⚛️",
        keywords: ["physics", "fluid", "particle", "mechanics"],
        badgeClass: "bg-cyan-500/20 text-cyan-200 border-cyan-400/35"
    },
    {
        id: CATEGORY_SIMULATION,
        baseType: TYPE_SIMULATION,
        emoji: "🧪",
        keywords: ["simulation", "simulator", "sim"],
        badgeClass: "bg-emerald-500/20 text-emerald-200 border-emerald-400/35"
    },
    {
        id: CATEGORY_ACTION,
        baseType: TYPE_GAME,
        emoji: "💥",
        keywords: ["action", "fighting", "brawler"],
        badgeClass: "bg-rose-500/20 text-rose-200 border-rose-400/35"
    },
    {
        id: CATEGORY_CASUAL,
        baseType: TYPE_GAME,
        emoji: "✨",
        keywords: ["casual", "party", "mini-game", "minigame", "cozy", "relaxing"],
        badgeClass: "bg-purple-500/20 text-purple-200 border-purple-400/35"
    },
    {
        id: CATEGORY_ARCADE,
        baseType: TYPE_GAME,
        emoji: "🕹️",
        keywords: ["arcade", "retro", "classic", "score"],
        badgeClass: "bg-rose-500/20 text-rose-200 border-rose-400/35"
    }
];

const ALL_CATEGORIES = CATEGORY_DEFINITIONS.map((def) => def.id);

function _escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function _hasKeyword(text, kw) {
    if (!text || !kw) return false;
    const pattern = new RegExp(`(?:^|[^a-z0-9])${_escapeRegex(kw)}s?(?:$|[^a-z0-9])`, "i");
    return pattern.test(text);
}

// Interní pomocník: vytáhne text kategorie ze stringu nebo z objektu meta.json
function _extractCategoryText(input) {
    if (!input) return "";
    if (typeof input === "string") return input.trim().toLowerCase();
    if (typeof input === "object" && typeof input.category === "string") {
        return input.category.trim().toLowerCase();
    }
    return "";
}

function _getCategoryDef(categoryId) {
    return CATEGORY_DEFINITIONS.find((d) => d.id === categoryId) || null;
}

/**
 * Zjistí kanonickou kategorii podle klíčového slova v textu (např. "Strategy game" -> "Strategy").
 * Pokud je předán celý item z meta.json a v `category` není nic rozpoznatelného,
 * zkusí volitelně dohledat shodu i v `item.tags`.
 */
function detectCategory(input, options = {}) {
    const { fallbackToTags = false } = options;
    const text = _extractCategoryText(input);

    if (text) {
        // 1. Přesná shoda s názvem konstanty (case-insensitive)
        for (const def of CATEGORY_DEFINITIONS) {
            if (text === def.id.toLowerCase()) return def.id;
        }
        // 2. Hledání celého klíčového slova v řetězci (např. "Strategy game", "Horror FPS")
        for (const def of CATEGORY_DEFINITIONS) {
            for (const kw of def.keywords) {
                if (_hasKeyword(text, kw)) return def.id;
            }
        }
    }

    // Volitelný fallback do tagů (pokud je v meta.json napsáno jen obecné "Game")
    if (fallbackToTags && input && typeof input === "object" && Array.isArray(input.tags)) {
        const tagText = input.tags.join(" ").toLowerCase();
        for (const def of CATEGORY_DEFINITIONS) {
            for (const kw of def.keywords) {
                if (_hasKeyword(tagText, kw)) return def.id;
            }
        }
    }

    return null;
}

/**
 * Vrátí kanonickou kategorii nebo CATEGORY_OTHER, nikdy null.
 */
function getCategory(input, options = {}) {
    return detectCategory(input, options) || CATEGORY_OTHER;
}

/**
 * Ověří, zda řetězec nebo item odpovídá některé definované kategorii.
 */
function isCategory(category) {
    return detectCategory(category) !== null;
}

/**
 * Rozliší, zda jde o simulaci nebo hru (TYPE_SIMULATION vs. TYPE_GAME).
 */
function isSimulation(input) {
    const text = _extractCategoryText(input);
    if (text.includes("simulation") || text.includes("simulator") || /\bsim\b/.test(text)) {
        return true;
    }
    const detected = detectCategory(input);
    const def = _getCategoryDef(detected);
    return Boolean(def && def.baseType === TYPE_SIMULATION);
}

function isGame(input) {
    return !isSimulation(input);
}

function getBaseType(input) {
    return isSimulation(input) ? TYPE_SIMULATION : TYPE_GAME;
}

/**
 * Ověří, zda položka/řetězec odpovídá cílovému filtru ("All", "Game", "Simulation", nebo konkrétní žánr).
 * Akceptuje i složené názvy jako "Strategy game", "horror", atd.
 */
function matchesCategory(input, targetFilter, options = {}) {
    if (!targetFilter || targetFilter === TYPE_ALL) return true;
    if (targetFilter === TYPE_GAME) return isGame(input);
    if (targetFilter === TYPE_SIMULATION) return isSimulation(input);

    const targetId = detectCategory(targetFilter) || targetFilter;
    const text = _extractCategoryText(input);
    const def = _getCategoryDef(targetId);

    if (def) {
        if (def.keywords.some((kw) => _hasKeyword(text, kw))) return true;
        if (detectCategory(input, { fallbackToTags: true }) === def.id) return true;
        if (options.includeTags && input && typeof input === "object" && Array.isArray(input.tags)) {
            const tagStr = input.tags.join(" ").toLowerCase();
            if (def.keywords.some((kw) => _hasKeyword(tagStr, kw))) return true;
        }
        return false;
    }

    return _hasKeyword(text, String(targetFilter).trim().toLowerCase());
}

/**
 * Vrátí Tailwind třídy pro štítek kategorie na kartě.
 */
function getCategoryBadgeClass(input) {
    const cat = detectCategory(input);
    const def = _getCategoryDef(cat);
    if (def) return def.badgeClass;
    return isSimulation(input)
        ? "bg-emerald-500/20 text-emerald-200 border-emerald-400/35"
        : "bg-sky-500/20 text-sky-200 border-sky-400/35";
}

function getCategoryEmoji(categoryId) {
    const def = _getCategoryDef(categoryId);
    return def ? def.emoji : "🎮";
}

/**
 * Filtrování položek pro list.html (kombinace baseType + konkrétní kategorie + fulltext hledání).
 */
function filterCatalogItems(items, { baseType = TYPE_ALL, category = TYPE_ALL, search = "", includeTagsInCategory = false } = {}) {
    const q = String(search || "").trim().toLowerCase();

    return (items || []).filter((item) => {
        if (baseType !== TYPE_ALL && !matchesCategory(item, baseType)) return false;
        if (category !== TYPE_ALL && !matchesCategory(item, category, { includeTags: includeTagsInCategory })) return false;

        if (!q) return true;
        const haystack = [
            item.title,
            item.description,
            item.category,
            getCategory(item),
            getBaseType(item),
            ...(item.tags || [])
        ].join(" ").toLowerCase();

        return haystack.includes(q);
    });
}

/**
 * Spočítá počty her/simulací pro zobrazení na tlačítkách filtrů v list.html.
 */
function getCategoryCounts(items, baseType = TYPE_ALL) {
    const list = items || [];
    const baseCounts = {
        [TYPE_ALL]: list.length,
        [TYPE_GAME]: list.filter((i) => isGame(i)).length,
        [TYPE_SIMULATION]: list.filter((i) => isSimulation(i)).length
    };

    const scoped = baseType === TYPE_ALL
        ? list
        : list.filter((i) => matchesCategory(i, baseType));

    const genreCounts = new Map();
    scoped.forEach((item) => {
        const cat = getCategory(item, { fallbackToTags: true });
        genreCounts.set(cat, (genreCounts.get(cat) || 0) + 1);
    });

    const genres = Array.from(genreCounts.entries())
        .map(([id, count]) => ({
            id,
            count,
            emoji: getCategoryEmoji(id)
        }))
        .sort((a, b) => b.count - a.count || a.id.localeCompare(b.id));

    return { baseCounts, scopedTotal: scoped.length, genres };
}

/**
 * ============================================================================
 * PROCEDURÁLNÍ ROZDĚLENÍ DO NÁMĚSTÍ PRO 3D PARK (index.html)
 * ============================================================================
 * Pravidla:
 * - Hry stejné kategorie (>= minSameCategory, výchozí 2) dostanou vlastní tematické
 *   náměstí: např. "Strategy Games 1", "Strategy Games 2", "Arcade Games 1"...
 * - Osamocené přebývající hry (1 ks od žánru) se sloučí na společná náměstí:
 *   "Games 1", "Games 2"...
 * - Simulace se seskupí na náměstí "Simulations 1", "Simulations 2"...
 */
function _shuffleCopy(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function _splitBalanced(arr, maxPerPlaza) {
    if (arr.length <= maxPerPlaza) return [arr];
    const numPlazas = Math.ceil(arr.length / maxPerPlaza);
    const result = [];
    let offset = 0;
    for (let i = 0; i < numPlazas; i++) {
        const remainingItems = arr.length - offset;
        const remainingPlazas = numPlazas - i;
        const size = Math.ceil(remainingItems / remainingPlazas);
        result.push(arr.slice(offset, offset + size));
        offset += size;
    }
    return result;
}

function groupItemsIntoPlazas(items, options = {}) {
    const {
        maxPerPlaza = 4,
        minSameCategory = 2,
        shuffleItems = true
    } = options;

    const gamesByGenre = new Map();
    const simulations = [];

    (items || []).forEach((item) => {
        if (isSimulation(item)) {
            simulations.push(item);
        } else {
            const genre = getCategory(item, { fallbackToTags: true });
            if (!gamesByGenre.has(genre)) gamesByGenre.set(genre, []);
            gamesByGenre.get(genre).push(item);
        }
    });

    const districts = [];
    const leftoverGames = [];

    // 1. Tematická herní náměstí ("Strategy Games 1", "Arcade Games 1", ...)
    const sortedGenres = Array.from(gamesByGenre.entries())
        .sort((a, b) => b[1].length - a[1].length);

    sortedGenres.forEach(([genre, genreItems]) => {
        const list = shuffleItems ? _shuffleCopy(genreItems) : [...genreItems];
        let plazaNum = 1;
        let idx = 0;

        while (idx < list.length) {
            const remaining = list.length - idx;
            if (remaining >= maxPerPlaza) {
                districts.push({
                    name: `${genre} Games ${plazaNum++}`,
                    shortCat: genre,
                    baseType: TYPE_GAME,
                    items: list.slice(idx, idx + maxPerPlaza)
                });
                idx += maxPerPlaza;
            } else if (remaining >= minSameCategory) {
                districts.push({
                    name: `${genre} Games ${plazaNum++}`,
                    shortCat: genre,
                    baseType: TYPE_GAME,
                    items: list.slice(idx)
                });
                idx = list.length;
            } else {
                // Zbývá jen 1 hra (nebo méně než minSameCategory) -> přidat do mixu "Games X"
                leftoverGames.push(...list.slice(idx));
                idx = list.length;
            }
        }
    });

    // 2. Zbývající mix různých herních kategorií ("Games 1", "Games 2", ...)
    if (leftoverGames.length > 0) {
        const mixed = shuffleItems ? _shuffleCopy(leftoverGames) : leftoverGames;
        const mixedChunks = _splitBalanced(mixed, maxPerPlaza);
        mixedChunks.forEach((chunk, i) => {
            districts.push({
                name: `Games ${i + 1}`,
                shortCat: TYPE_GAME,
                baseType: TYPE_GAME,
                items: chunk
            });
        });
    }

    // 3. Simulační náměstí ("Simulations 1", "Simulations 2", ...)
    if (simulations.length > 0) {
        const simList = shuffleItems ? _shuffleCopy(simulations) : simulations;
        const simChunks = _splitBalanced(simList, maxPerPlaza);
        simChunks.forEach((chunk, i) => {
            districts.push({
                name: `Simulations ${i + 1}`,
                shortCat: CATEGORY_SIMULATION,
                baseType: TYPE_SIMULATION,
                items: chunk
            });
        });
    }

    return districts;
}

// Export do globálního jmenného prostoru (pro snadné použití i v ES modulech)
window.PlaygroundCategory = {
    TYPE_ALL,
    TYPE_GAME,
    TYPE_SIMULATION,
    CATEGORY_ARCADE,
    CATEGORY_ACTION,
    CATEGORY_SHOOTER,
    CATEGORY_STRATEGY,
    CATEGORY_PUZZLE,
    CATEGORY_SPORTS,
    CATEGORY_HORROR,
    CATEGORY_SURVIVAL,
    CATEGORY_ADVENTURE,
    CATEGORY_RACING,
    CATEGORY_PLATFORMER,
    CATEGORY_SANDBOX,
    CATEGORY_CASUAL,
    CATEGORY_BOARD,
    CATEGORY_CARD,
    CATEGORY_STEALTH,
    CATEGORY_RHYTHM,
    CATEGORY_SIMULATION,
    CATEGORY_PHYSICS,
    CATEGORY_OTHER,
    ALL_CATEGORIES,
    CATEGORY_DEFINITIONS,
    isCategory,
    detectCategory,
    getCategory,
    isGame,
    isSimulation,
    getBaseType,
    matchesCategory,
    getCategoryBadgeClass,
    getCategoryEmoji,
    filterCatalogItems,
    getCategoryCounts,
    groupItemsIntoPlazas
};