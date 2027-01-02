/* =========================================================================
   BUBINA LIVADA — APP LOGIC
   =========================================================================
   This file makes the site work: switching languages, opening the mobile
   menu, and building the recipe lists/pages from js/recipes-data.js.

   You shouldn't need to edit this file to add recipes or change text —
   see js/recipes-data.js (recipes) and js/translations.js (site text)
   for that instead.
   ========================================================================= */

const LANG_STORAGE_KEY = "bl_lang";
const SAVED_RECIPES_KEY = "bl_saved_recipes";
const SHOPPING_LIST_KEY = "bl_shopping_list";
const RECIPE_STATE_PREFIX = "bl_recipe_state_";
const ACTIVE_TIMERS_KEY = "bl_active_timers";
const SCRIPT_STORAGE_KEY = "bl_sr_script";
const DEFAULT_LANG = "sr"; // the site's main language

function getCurrentLang() {
  return localStorage.getItem(LANG_STORAGE_KEY) || DEFAULT_LANG;
}

function getCurrentScript() {
  return localStorage.getItem(SCRIPT_STORAGE_KEY) === "cyrillic" ? "cyrillic" : "latin";
}

function setCurrentLang(lang) {
  localStorage.setItem(LANG_STORAGE_KEY, lang);
}

const LATIN_TO_CYRILLIC = {
  a: "а", b: "б", v: "в", g: "г", d: "д", đ: "ђ", e: "е", ž: "ж", z: "з",
  i: "и", j: "ј", k: "к", l: "л", m: "м", n: "н", o: "о", p: "п", r: "р",
  s: "с", t: "т", ć: "ћ", u: "у", f: "ф", h: "х", c: "ц", č: "ч", š: "ш",
  A: "А", B: "Б", V: "В", G: "Г", D: "Д", Đ: "Ђ", E: "Е", Ž: "Ж", Z: "З",
  I: "И", J: "Ј", K: "К", L: "Л", M: "М", N: "Н", O: "О", P: "П", R: "Р",
  S: "С", T: "Т", Ć: "Ћ", U: "У", F: "Ф", H: "Х", C: "Ц", Č: "Ч", Š: "Ш",
};

const CYRILLIC_TO_LATIN = {
  а: "a", б: "b", в: "v", г: "g", д: "d", ђ: "đ", е: "e", ж: "ž", з: "z",
  и: "i", ј: "j", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r",
  с: "s", т: "t", ћ: "ć", у: "u", ф: "f", х: "h", ц: "c", ч: "č", ш: "š",
  А: "A", Б: "B", В: "V", Г: "G", Д: "D", Ђ: "Đ", Е: "E", Ж: "Ž", З: "Z",
  И: "I", Ј: "J", К: "K", Л: "L", М: "M", Н: "N", О: "O", П: "P", Р: "R",
  С: "S", Т: "T", Ћ: "Ć", У: "U", Ф: "F", Х: "H", Ц: "C", Ч: "Č", Ш: "Š",
  љ: "lj", њ: "nj", џ: "dž", Љ: "Lj", Њ: "Nj", Џ: "Dž",
};

function latinToSerbianCyrillic(text) {
  const digraphs = { dž: "џ", Dž: "Џ", DŽ: "Џ", lj: "љ", Lj: "Љ", LJ: "Љ", nj: "њ", Nj: "Њ", NJ: "Њ" };
  const protectedUnits = [];
  const withProtectedUnits = String(text).replace(/(\d(?:[\d.,/–-]*\d)?\s*)(°C|kg|mg|ml|dl|cl|g|l)\b/gi, (match, quantity, unit) => {
    const marker = `\u0000${protectedUnits.length}\u0000`;
    protectedUnits.push(unit);
    return `${quantity}${marker}`;
  });
  const converted = withProtectedUnits.replace(/DŽ|Dž|dž|LJ|Lj|lj|NJ|Nj|nj/g, (value) => digraphs[value])
    .replace(/[A-Za-zČĆĐŠŽčćđšž]/g, (value) => LATIN_TO_CYRILLIC[value] || value);
  return converted.replace(/\u0000(\d+)\u0000/g, (_, index) => protectedUnits[Number(index)]);
}

function serbianCyrillicToLatin(text) {
  return String(text).replace(/[ЉљЊњЏџ]/g, (value) => CYRILLIC_TO_LATIN[value])
    .replace(/[А-Яа-яЂђЈјЉљЊњЋћЏџ]/g, (value) => CYRILLIC_TO_LATIN[value] || value);
}

function useSerbianCyrillic() {
  return getCurrentLang() === "sr" && getCurrentScript() === "cyrillic";
}

function toCurrentScript(text) {
  return useSerbianCyrillic() ? latinToSerbianCyrillic(text) : text;
}

function t(key) {
  const lang = getCurrentLang();
  const dict = UI_STRINGS[lang] || UI_STRINGS[DEFAULT_LANG];
  return toCurrentScript(dict[key] !== undefined ? dict[key] : UI_STRINGS[DEFAULT_LANG][key]);
}

function getSavedRecipeIds() {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVED_RECIPES_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function toggleSavedRecipe(id) {
  const saved = new Set(getSavedRecipeIds());
  if (saved.has(id)) saved.delete(id);
  else saved.add(id);
  localStorage.setItem(SAVED_RECIPES_KEY, JSON.stringify([...saved]));
  return saved.has(id);
}

function getShoppingList() {
  try {
    const items = JSON.parse(localStorage.getItem(SHOPPING_LIST_KEY) || "[]");
    return Array.isArray(items) ? items : [];
  } catch {
    return [];
  }
}

function setShoppingList(items) {
  localStorage.setItem(SHOPPING_LIST_KEY, JSON.stringify(items));
}

// Store recipe references so shopping-list text follows the current site language.
function addRecipeToShoppingList(recipe, multiplier) {
  const items = getShoppingList().filter((item) => item.recipeId !== recipe.id);
  const ingredientCount = recipe.sr.ingredients.length;
  for (let index = 0; index < ingredientCount; index += 1) {
    items.push({
      id: `${recipe.id}-${index}`,
      recipeId: recipe.id,
      ingredientIndex: index,
      multiplier,
      checked: false,
    });
  }
  setShoppingList(items);
}

/* -------------------------------------------------------------------------
   Apply translated text to every element marked with data-i18n="key"
   ------------------------------------------------------------------------- */
function applyTranslations() {
  document.documentElement.lang = useSerbianCyrillic() ? "sr-Cyrl" : getCurrentLang() === "sr" ? "sr-Latn" : getCurrentLang();
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
  });
  document.querySelector(".logo")?.setAttribute("aria-label", t("siteName"));
  document.querySelector(".nav-toggle")?.setAttribute("aria-label", t("nav_menu"));
  document.querySelector(".lang-switch")?.setAttribute("aria-label", t("language_switch"));
  document.querySelector(".script-switch")?.setAttribute("aria-label", t("script_select"));
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    backToTop.setAttribute("aria-label", t("back_to_top"));
    backToTop.title = t("back_to_top");
  }
  document.title = getPageTitle();
}

function getPageTitle() {
  const page = document.body.dataset.page;
  const site = t("siteName");
  const map = {
    home: site,
    "main-dishes": `${t("page_main_title")} — ${site}`,
    "soups-sauces": `${t("page_soups_title")} — ${site}`,
    desserts: `${t("page_desserts_title")} — ${site}`,
    "all-recipes": `${t("all_recipes_title")} — ${site}`,
    about: `${t("about_title")} — ${site}`,
    "shopping-list": `${t("shopping_title")} — ${site}`,
    recipe: site,
  };
  return map[page] || site;
}

/* -------------------------------------------------------------------------
   Header: mobile menu toggle + active nav link + language switch
   ------------------------------------------------------------------------- */
function setupNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const currentPage = document.body.dataset.page;
  document.querySelectorAll(".site-nav a[data-nav]").forEach((link) => {
    if (link.getAttribute("data-nav") === currentPage) {
      link.classList.add("active");
    }
  });
}

function setupLangSwitch() {
  const buttons = document.querySelectorAll(".lang-switch button[data-lang]");
  const current = getCurrentLang();
  buttons.forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === current);
    btn.addEventListener("click", () => {
      setCurrentLang(btn.getAttribute("data-lang"));
      // Re-render everything for the new language without a full reload.
      applyTranslations();
      updateScriptSwitch();
      window.localClockUpdate?.();
      buttons.forEach((b) =>
        b.classList.toggle("active", b === btn)
      );
      renderPageContent();
    });
  });
}

function updateScriptSwitch() {
  const group = document.querySelector(".script-switch");
  if (!group) return;
  group.hidden = getCurrentLang() !== "sr";
  group.querySelectorAll("button[data-script]").forEach((button) => {
    button.classList.toggle("active", button.dataset.script === getCurrentScript());
    button.setAttribute("aria-pressed", String(button.dataset.script === getCurrentScript()));
  });
}

function setupScriptSwitch() {
  const nav = document.querySelector(".site-nav");
  if (!nav || nav.querySelector(".script-switch")) return;
  const group = document.createElement("div");
  group.className = "script-switch";
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", t("script_select"));
  [
    { script: "latin", label: "script_latin" },
    { script: "cyrillic", label: "script_cyrillic" },
  ].forEach(({ script, label }) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.script = script;
    button.dataset.i18n = label;
    button.textContent = t(label);
    button.setAttribute("aria-pressed", String(script === getCurrentScript()));
    button.classList.toggle("active", script === getCurrentScript());
    button.addEventListener("click", () => {
      localStorage.setItem(SCRIPT_STORAGE_KEY, script);
      applyTranslations();
      updateScriptSwitch();
      window.localClockUpdate?.();
      renderPageContent();
    });
    group.appendChild(button);
  });
  nav.appendChild(group);
  updateScriptSwitch();
}

/* -------------------------------------------------------------------------
   Recipe helpers
   ------------------------------------------------------------------------- */

// Returns the recipe's text content in the requested language, falling
// back to Serbian (the main language) if that translation hasn't been
// filled in yet. Also reports whether a fallback happened, so the page
// can show a small notice.
function getRecipeContent(recipe, lang) {
  const preferred = recipe[lang];
  const fallback = recipe.sr;
  const hasTranslation = preferred && preferred.title && preferred.title.trim() !== "";

  if (hasTranslation) {
    const content = { ...preferred, translated: true };
    return lang === "sr" && useSerbianCyrillic()
      ? {
        ...content,
        title: latinToSerbianCyrillic(content.title),
        description: latinToSerbianCyrillic(content.description),
        ingredients: content.ingredients.map(latinToSerbianCyrillic),
        instructions: content.instructions.map(latinToSerbianCyrillic),
      }
      : content;
  }
  const content = { ...fallback, translated: false };
  return useSerbianCyrillic()
    ? {
      ...content,
      title: latinToSerbianCyrillic(content.title),
      description: latinToSerbianCyrillic(content.description),
      ingredients: content.ingredients.map(latinToSerbianCyrillic),
      instructions: content.instructions.map(latinToSerbianCyrillic),
    }
    : content;
}

// A simple, neutral placeholder icon (a plate + fork/knife line drawing)
// shown whenever a recipe doesn't have a photo yet.
const PLACEHOLDER_ICON = `
  <svg class="placeholder-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="32" cy="32" r="16"/>
    <circle cx="32" cy="32" r="6"/>
    <path d="M14 14 L20 20 M50 14 L44 20 M14 50 L20 44 M50 50 L44 44"/>
  </svg>
`;

function recipeMediaHTML(recipe, lang) {
  const content = getRecipeContent(recipe, lang);
  if (recipe.image && recipe.image.trim() !== "") {
    return `<img src="${recipe.image}" alt="${escapeHTML(content.title)}">`;
  }
  return PLACEHOLDER_ICON;
}

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str || "";
  return div.innerHTML;
}

// Scale numeric values in localized ingredient text; leave ratios and unmeasured amounts intact.
const INGREDIENT_AMOUNT = String.raw`(?:\d+\s+\d+\s*\/\s*\d+|\d+\s*\/\s*\d+|\d+(?:[.,]\d+)?|[¼½¾])`;
const INGREDIENT_AMOUNT_PATTERN = new RegExp(
  `^((?:[^:]+:\\s*)?(?:(?:do|up to|enintään)\\s*)?)(${INGREDIENT_AMOUNT})(?:\\s*([–-])\\s*(${INGREDIENT_AMOUNT}))?(?=\\s|$)`,
  "i"
);

function parseIngredientAmount(value) {
  const normalized = value.trim().replace(/\s+/g, " ");
  const mixedFraction = normalized.match(/^(\d+) (\d+)\s*\/\s*(\d+)$/);
  if (mixedFraction) {
    return Number(mixedFraction[1]) + Number(mixedFraction[2]) / Number(mixedFraction[3]);
  }

  const fraction = normalized.match(/^(\d+)\s*\/\s*(\d+)$/);
  if (fraction) return Number(fraction[1]) / Number(fraction[2]);

  const unicodeFractions = { "¼": 0.25, "½": 0.5, "¾": 0.75 };
  if (unicodeFractions[normalized] !== undefined) return unicodeFractions[normalized];
  return Number(normalized.replace(",", "."));
}

function formatIngredientAmount(value, lang) {
  const rounded = Math.round(value * 100) / 100;
  return new Intl.NumberFormat(lang, { maximumFractionDigits: 2 }).format(rounded);
}

// Convert the leading quantity to a small structured record for scaling and ingredient filtering.
function structureIngredientAmount(source) {
  const match = source.match(INGREDIENT_AMOUNT_PATTERN);
  if (!match) return { source, amount: null, unit: "", name: source };

  const [, prefix, firstAmount, , secondAmount] = match;
  const remainder = source.slice(match[0].length);
  if (/^\d+(?:[.,]\d+)?\s*:$/.test(prefix) || /^\s*:\s*\d/.test(remainder)) {
    return { source, amount: null, unit: "", name: source };
  }

  const unitMatch = remainder.match(/^\s*(kg|g|mg|ml|dl|cl|l|tbsp|tsp|cup|cups|tablespoons?|teaspoons?|kašik(?:a|e|u)|kašičic(?:a|e|u)|kašikica|kašikice|kašikama|kašičicama|jaja|komada|kom|decilitar(?:a)?|mililitar(?:a)?|gram(?:a|i)?|ruokalusik(?:a|allista|kaa)|teelusik(?:a|allista|kaa)|desilitra(?:a)?|millilitra(?:a)?|gramma(?:a)?|kpl)\b/i);
  const unit = unitMatch ? unitMatch[1] : "";
  const name = `${prefix}${remainder.slice(unitMatch ? unitMatch[0].length : 0)}`.trim();
  const firstValue = parseIngredientAmount(firstAmount);
  const amount = secondAmount
    ? (firstValue + parseIngredientAmount(secondAmount)) / 2
    : firstValue;
  return { source, prefix, amount, unit, name };
}

function scaleIngredientText(ingredient, multiplier, lang, normalized = false) {
  if (/\d\s*:\s*\d/.test(ingredient)) return ingredient;
  if (useSerbianCyrillic() && !normalized) {
    return latinToSerbianCyrillic(
      scaleIngredientText(serbianCyrillicToLatin(ingredient), multiplier, lang, true)
    );
  }
  const structured = structureIngredientAmount(ingredient);
  if (structured.amount === null || (multiplier === 1 && !/\d\s*[-–]\s*\d/.test(ingredient))) return ingredient;
  const match = ingredient.match(INGREDIENT_AMOUNT_PATTERN);
  const scaledAmount = formatIngredientAmount(structured.amount * multiplier, lang);
  return `${structured.prefix}${scaledAmount}${ingredient.slice(match[0].length)}`;
}

const INGREDIENT_TAGS = [
  { sr: "piletina", en: "chicken", fi: "kana", match: { sr: /pilet|pileć/i, en: /chicken/i, fi: /kan|broileri/i } },
  { sr: "paradajz", en: "tomato", fi: "tomaatti", match: { sr: /paradajz/i, en: /tomato/i, fi: /tomaatt/i } },
  { sr: "krompir", en: "potato", fi: "peruna", match: { sr: /krompir/i, en: /potato/i, fi: /perun/i } },
  { sr: "sir", en: "cheese", fi: "juusto", match: { sr: /sir|kačkavalj/i, en: /cheese/i, fi: /juust/i } },
  { sr: "pirinač", en: "rice", fi: "riisi", match: { sr: /pirinač|pirinč/i, en: /rice/i, fi: /riis/i } },
  { sr: "luk", en: "onion", fi: "sipuli", match: { sr: /luk|crni luk/i, en: /onion/i, fi: /sipul/i } },
  { sr: "jabuka", en: "apple", fi: "omena", match: { sr: /jabuk/i, en: /apple/i, fi: /omen/i } },
  { sr: "riba", en: "fish", fi: "kala", match: { sr: /riba|losos/i, en: /fish|salmon/i, fi: /kala|lohi/i } },
  { sr: "losos", en: "salmon", fi: "lohi", match: { sr: /losos/i, en: /salmon/i, fi: /lohi/i } },
];

function getRecipeState(id) {
  try {
    return JSON.parse(localStorage.getItem(`${RECIPE_STATE_PREFIX}${id}`) || "{}") || {};
  } catch {
    return {};
  }
}

function saveRecipeState(id, state) {
  localStorage.setItem(`${RECIPE_STATE_PREFIX}${id}`, JSON.stringify(state));
}

/* -------------------------------------------------------------------------
   Category listing pages (main-dishes / soups-sauces / desserts)
   ------------------------------------------------------------------------- */
function renderRecipeGrid(category) {
  const grid = document.getElementById("recipeGrid");
  if (!grid) return;

  const lang = getCurrentLang();
  const search = serbianCyrillicToLatin((document.getElementById("recipeSearch")?.value || "").trim()).toLocaleLowerCase();
  const ingredientSearch = serbianCyrillicToLatin((document.getElementById("recipeIngredientFilter")?.value || "").trim()).toLocaleLowerCase();
  const activeTagIndex = document.getElementById("ingredientTags")?.dataset.activeTag;
  const activeTag = activeTagIndex === undefined ? null : INGREDIENT_TAGS[Number(activeTagIndex)];
  const selectedCategory = document.getElementById("categoryFilter")?.value || category || "all";
  const savedOnly = document.getElementById("savedFilter")?.getAttribute("aria-pressed") === "true";
  const savedIds = new Set(getSavedRecipeIds());
  const items = RECIPES.filter((recipe) => {
    if ((selectedCategory !== "all" && recipe.category !== selectedCategory) || (savedOnly && !savedIds.has(recipe.id))) return false;
    const content = getRecipeContent(recipe, lang);
    const allText = serbianCyrillicToLatin([content.title, content.description, ...content.ingredients].join(" ")).toLocaleLowerCase();
    if (search && !allText.includes(search)) return false;
    const ingredientsLatin = serbianCyrillicToLatin(content.ingredients.join(" "));
    if (activeTag && !activeTag.match[lang].test(ingredientsLatin)) return false;
    const ingredientTag = INGREDIENT_TAGS.find((tag) => tag[lang].toLocaleLowerCase() === ingredientSearch);
    if (ingredientTag && !ingredientTag.match[lang].test(ingredientsLatin)) return false;
    if (ingredientSearch && !ingredientTag && !content.ingredients.some((line) => {
      const structured = structureIngredientAmount(line);
      return serbianCyrillicToLatin(`${structured.name} ${line}`).toLocaleLowerCase().includes(ingredientSearch);
    })) return false;
    return true;
  }).sort((a, b) => getRecipeContent(a, lang).title.localeCompare(getRecipeContent(b, lang).title, lang));
  const count = document.getElementById("recipeCount");
  if (count) count.textContent = t("recipe_count").replace("{count}", items.length);

  if (items.length === 0) {
    const hasCategoryRecipes = selectedCategory === "all" || RECIPES.some((recipe) => recipe.category === selectedCategory);
    grid.innerHTML = `<div class="empty-state">${hasCategoryRecipes ? t("recipe_no_results") : t("empty_category")}</div>`;
    grid.classList.remove("recipe-grid");
    return;
  }
  grid.classList.add("recipe-grid");

  grid.innerHTML = items
    .map((recipe) => {
      const content = getRecipeContent(recipe, lang);
      const isSaved = savedIds.has(recipe.id);
      return `
        <article class="recipe-card">
          <a class="recipe-card-link" href="recipe.html?id=${encodeURIComponent(recipe.id)}">
            <div class="recipe-card-media">${recipeMediaHTML(recipe, lang)}</div>
            <div class="recipe-card-body">
              <h3>${escapeHTML(content.title)}</h3>
              <p>${escapeHTML(content.description)}</p>
              <span class="recipe-card-action">${t("recipe_view")}</span>
            </div>
          </a>
          <button class="recipe-save${isSaved ? " is-saved" : ""}" type="button" data-recipe-id="${escapeHTML(recipe.id)}" aria-pressed="${isSaved}" aria-label="${isSaved ? t("recipe_saved") : t("recipe_save")}">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z"/></svg>
          </button>
        </article>
      `;
    })
    .join("");
  grid.querySelectorAll(".recipe-save").forEach((button) => {
    button.addEventListener("click", () => {
      toggleSavedRecipe(button.dataset.recipeId);
      renderRecipeGrid(category);
    });
  });
}

function setupRecipeGridControls() {
  const search = document.getElementById("recipeSearch");
  const ingredientSearch = document.getElementById("recipeIngredientFilter");
  const savedFilter = document.getElementById("savedFilter");
  const category = document.body.dataset.page;
  if (search) search.addEventListener("input", () => renderRecipeGrid(category));
  if (ingredientSearch) ingredientSearch.addEventListener("input", () => {
    const tags = document.getElementById("ingredientTags");
    if (tags) delete tags.dataset.activeTag;
    renderRecipeGrid(category);
  });
  document.getElementById("categoryFilter")?.addEventListener("change", () => renderRecipeGrid(category));
  if (savedFilter) {
    savedFilter.addEventListener("click", () => {
      const isActive = savedFilter.getAttribute("aria-pressed") === "true";
      savedFilter.setAttribute("aria-pressed", String(!isActive));
      renderRecipeGrid(category);
    });
  }
  document.getElementById("clearRecipeFilters")?.addEventListener("click", () => {
    if (search) search.value = "";
    if (ingredientSearch) ingredientSearch.value = "";
    const categoryFilter = document.getElementById("categoryFilter");
    if (categoryFilter) categoryFilter.value = "all";
    if (savedFilter) savedFilter.setAttribute("aria-pressed", "false");
    const tags = document.getElementById("ingredientTags");
    if (tags) delete tags.dataset.activeTag;
    renderRecipeGrid(category);
  });
  renderIngredientTags();
}

function renderIngredientTags() {
  const container = document.getElementById("ingredientTags");
  if (!container) return;
  const lang = getCurrentLang();
  container.innerHTML = INGREDIENT_TAGS.map((tag, index) =>
    `<button class="ingredient-tag" type="button" data-ingredient-tag="${index}">${escapeHTML(toCurrentScript(tag[lang]))}</button>`
  ).join("");
  container.querySelectorAll("[data-ingredient-tag]").forEach((button) => {
    button.addEventListener("click", () => {
      const field = document.getElementById("recipeIngredientFilter");
      container.dataset.activeTag = button.dataset.ingredientTag;
      if (field) field.value = "";
      renderRecipeGrid(document.body.dataset.page);
    });
  });
}

function renderShoppingList() {
  const container = document.getElementById("shoppingListContent");
  if (!container) return;

  const lang = getCurrentLang();
  const recipesById = new Map(RECIPES.map((recipe) => [recipe.id, recipe]));
  const groups = new Map();
  getShoppingList().forEach((item) => {
    const recipe = recipesById.get(item.recipeId);
    if (!recipe || !recipe.sr.ingredients[item.ingredientIndex]) return;
    if (!groups.has(recipe.id)) groups.set(recipe.id, { recipe, items: [] });
    groups.get(recipe.id).items.push(item);
  });

  const groupList = [...groups.values()];
  if (groupList.length === 0) {
    container.innerHTML = `<div class="empty-state">${t("shopping_empty")}<br><a href="main-dishes.html">${t("shopping_browse")}</a></div>`;
    return;
  }

  const itemCount = groupList.reduce((total, group) => total + group.items.length, 0);
  container.innerHTML = `
    <div class="shopping-list-toolbar">
      <p role="status" aria-live="polite">${t("shopping_count").replace("{count}", itemCount)}</p>
      <button class="recipe-action" id="printShoppingList" type="button">${t("shopping_export")}</button>
      <button class="recipe-action" id="clearShoppingList" type="button">${t("shopping_clear")}</button>
    </div>
    <div class="shopping-list-groups">
      ${groupList.map(({ recipe, items }) => {
        const content = getRecipeContent(recipe, lang);
        return `
          <section class="shopping-list-group">
            <header>
              <h2>${escapeHTML(content.title)}</h2>
              <button class="shopping-remove-recipe" type="button" data-remove-recipe="${escapeHTML(recipe.id)}">${t("shopping_remove_recipe")}</button>
            </header>
            <ul>
              ${items.map((item) => {
                const ingredient = content.ingredients[item.ingredientIndex];
                return `<li><label class="ingredient-check"><input type="checkbox" data-shopping-item="${escapeHTML(item.id)}"${item.checked ? " checked" : ""}><span>${escapeHTML(scaleIngredientText(ingredient, item.multiplier, lang))}</span></label></li>`;
              }).join("")}
            </ul>
          </section>
        `;
      }).join("")}
    </div>
  `;

  container.querySelectorAll("[data-shopping-item]").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const items = getShoppingList();
      const item = items.find((entry) => entry.id === checkbox.dataset.shoppingItem);
      if (item) item.checked = checkbox.checked;
      setShoppingList(items);
    });
  });
  container.querySelectorAll("[data-remove-recipe]").forEach((button) => {
    button.addEventListener("click", () => {
      setShoppingList(getShoppingList().filter((item) => item.recipeId !== button.dataset.removeRecipe));
      renderShoppingList();
    });
  });
  container.querySelector("#clearShoppingList").addEventListener("click", () => {
    setShoppingList([]);
    renderShoppingList();
  });
  container.querySelector("#printShoppingList").addEventListener("click", () => window.print());
}

/* -------------------------------------------------------------------------
   Recipe detail page
   ------------------------------------------------------------------------- */
function parseStepDurationSeconds(step) {
  step = serbianCyrillicToLatin(step);
  const minutePattern = "(?:minutes?|mins?|min|minuta|minut|minuti|minuuttia|minuutti)";
  const hourPattern = "(?:hours?|hrs?|h|sat|sata|sati|tunti|tuntia|tunnin)";
  const hours = step.match(new RegExp(`(\\d+(?:[.,]\\d+)?)\\s*${hourPattern}(?:\\s*(?:i|and)?\\s*(\\d+)\\s*${minutePattern})?`, "i"));
  if (hours) return Math.round((Number(hours[1].replace(",", ".")) * 3600) + (Number(hours[2]) || 0) * 60);

  const range = step.match(new RegExp(`(\\d+)\\s*(?:-|–|to)\\s*(\\d+)\\s*${minutePattern}`, "i"));
  if (range) return Math.round((Number(range[1]) + Number(range[2])) * 30);

  const minutes = step.match(new RegExp(`(\\d+(?:[.,]\\d+)?)\\s*${minutePattern}`, "i"));
  return minutes ? Math.round(Number(minutes[1].replace(",", ".")) * 60) : null;
}

function formatTimerTime(seconds) {
  const wholeSeconds = Math.max(0, Math.ceil(seconds));
  const hours = Math.floor(wholeSeconds / 3600);
  const minutes = Math.floor((wholeSeconds % 3600) / 60);
  const remainder = wholeSeconds % 60;
  return [hours, minutes, remainder].map((value) => String(value).padStart(2, "0")).join(":");
}

function formatTimerDurationLabel(seconds, lang) {
  const minutes = Math.round(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (hours && remainingMinutes) return `${hours} h ${remainingMinutes} min`;
  if (hours) return `${hours} h`;
  return `${minutes} min`;
}

function getActiveTimers() {
  try {
    const timers = JSON.parse(localStorage.getItem(ACTIVE_TIMERS_KEY) || "[]");
    return Array.isArray(timers) ? timers : [];
  } catch {
    return [];
  }
}

function saveActiveTimers(timers) {
  localStorage.setItem(ACTIVE_TIMERS_KEY, JSON.stringify(timers));
}

function renderTimerPanel() {
  const list = document.getElementById("timerList");
  if (!list) return;
  const timers = getActiveTimers();
  list.innerHTML = timers.map((timer) => {
    const seconds = timer.running ? Math.max(0, Math.ceil((timer.endsAt - Date.now()) / 1000)) : timer.remaining;
    return `
      <li class="timer-item${timer.finished ? " is-finished" : ""}" data-timer-id="${escapeHTML(timer.id)}">
        <div><strong>${escapeHTML(timer.label)}</strong><time data-timer-remaining>${formatTimerTime(seconds)}</time></div>
        <div class="timer-controls">
          ${timer.finished ? `<span role="status">${t("timer_finished")}</span>` : `<button type="button" data-timer-toggle>${timer.running ? t("timer_pause") : t("timer_resume")}</button>`}
          <button type="button" data-timer-cancel aria-label="${t("timer_cancel")}">×</button>
        </div>
      </li>
    `;
  }).join("");

  list.querySelectorAll("[data-timer-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const timers = getActiveTimers();
      const timer = timers.find((item) => item.id === button.closest("[data-timer-id]").dataset.timerId);
      if (!timer) return;
      if (timer.running) {
        timer.remaining = Math.max(0, Math.ceil((timer.endsAt - Date.now()) / 1000));
        timer.running = false;
      } else {
        timer.endsAt = Date.now() + timer.remaining * 1000;
        timer.running = true;
      }
      saveActiveTimers(timers);
      renderTimerPanel();
    });
  });
  list.querySelectorAll("[data-timer-cancel]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.closest("[data-timer-id]").dataset.timerId;
      saveActiveTimers(getActiveTimers().filter((timer) => timer.id !== id));
      renderTimerPanel();
    });
  });
}

function startCookingTimer(seconds, label) {
  const timers = getActiveTimers();
  timers.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    label,
    remaining: seconds,
    endsAt: Date.now() + seconds * 1000,
    running: true,
    finished: false,
  });
  saveActiveTimers(timers);
  const panel = document.getElementById("timerPanel");
  if (panel) panel.hidden = false;
  renderTimerPanel();
}

function setupTimerUpdates() {
  if (window.cookingTimerInterval) return;
  window.cookingTimerInterval = window.setInterval(() => {
    const timers = getActiveTimers();
    let changed = false;
    timers.forEach((timer) => {
      if (timer.running && timer.endsAt <= Date.now()) {
        timer.remaining = 0;
        timer.running = false;
        timer.finished = true;
        changed = true;
      }
    });
    if (changed) {
      saveActiveTimers(timers);
      renderTimerPanel();
    } else {
      document.querySelectorAll("[data-timer-id]").forEach((row) => {
        const timer = timers.find((item) => item.id === row.dataset.timerId);
        const display = row.querySelector("[data-timer-remaining]");
        if (timer && display && timer.running) display.textContent = formatTimerTime((timer.endsAt - Date.now()) / 1000);
      });
    }
  }, 1000);
}

function renderRecipeDetail() {
  const container = document.getElementById("recipeContent");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const recipe = RECIPES.find((r) => r.id === id);
  const lang = getCurrentLang();

  if (!recipe) {
    container.innerHTML = `
      <div class="page-header">
        <h1>${t("recipe_not_found_title")}</h1>
        <p>${t("recipe_not_found_text")}</p>
      </div>
      <div class="container">
        <a class="back-link" href="index.html">${t("recipe_back_to")}</a>
      </div>
    `;
    return;
  }

  const content = getRecipeContent(recipe, lang);
  const savedState = getRecipeState(recipe.id);
  const initialScale = Number.isFinite(Number(savedState.scale)) && Number(savedState.scale) >= 0.25 && Number(savedState.scale) <= 10
    ? Number(savedState.scale)
    : 1;
  const checkedIngredients = Array.isArray(savedState.ingredients) ? savedState.ingredients : [];
  const completedSteps = Array.isArray(savedState.completedSteps) ? savedState.completedSteps : [];
  const stepTimers = content.instructions.map(parseStepDurationSeconds);
  const categoryBackHref = {
    "main-dishes": "main-dishes.html",
    "soups-sauces": "soup-and-sauces.html",
    desserts: "desserts.html",
  }[recipe.category] || "index.html";

  const notice = !content.translated
    ? `<div class="translation-notice">${t("recipe_not_translated")}</div>`
    : "";

  const servingsHTML = recipe.servings
    ? `<span>${t("recipe_servings")}: ${escapeHTML(recipe.servings)}</span>`
    : "";
  const timingNote = toCurrentScript(recipe.timeNotes?.[lang] || recipe.timeNotes?.sr || "");
  const timingHTML = timingNote
    ? `<span>${t("recipe_time_notes")}: ${escapeHTML(timingNote)}</span>`
    : "";
  const recipeMetaHTML = [servingsHTML, timingHTML].filter(Boolean).join("");

  document.title = `${content.title} — ${t("siteName")}`;
  const canonical = document.getElementById("canonicalUrl");
  if (canonical) canonical.href = `${window.location.origin}${window.location.pathname}?id=${encodeURIComponent(recipe.id)}`;
  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (descriptionMeta) descriptionMeta.content = content.description;
  let recipeSchema = document.getElementById("recipeStructuredData");
  if (!recipeSchema) {
    recipeSchema = document.createElement("script");
    recipeSchema.id = "recipeStructuredData";
    recipeSchema.type = "application/ld+json";
    document.head.appendChild(recipeSchema);
  }
  recipeSchema.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: content.title,
    description: content.description,
    recipeCategory: t(categoryEyebrowKey(recipe.category)),
    recipeIngredient: content.ingredients,
    recipeInstructions: content.instructions.map((text) => ({ "@type": "HowToStep", text })),
    inLanguage: document.documentElement.lang,
    url: canonical?.href || window.location.href,
  });

  container.innerHTML = `
    <div class="recipe-title-block container">
      <div class="eyebrow">${t(categoryEyebrowKey(recipe.category))}</div>
      <h1>${escapeHTML(content.title)}</h1>
      <p class="recipe-description">${escapeHTML(content.description)}</p>
      ${recipeMetaHTML ? `<div class="recipe-meta">${recipeMetaHTML}</div>` : ""}
      ${notice}
      <div class="recipe-actions">
        <button class="recipe-action recipe-detail-save${getSavedRecipeIds().includes(recipe.id) ? " is-saved" : ""}" type="button" aria-pressed="${getSavedRecipeIds().includes(recipe.id)}" aria-label="${getSavedRecipeIds().includes(recipe.id) ? t("recipe_saved") : t("recipe_save")}">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z"/></svg>
          <span>${getSavedRecipeIds().includes(recipe.id) ? t("recipe_saved") : t("recipe_save")}</span>
        </button>
        <button class="recipe-action" id="printRecipe" type="button">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M7 14h10v7H7z"/><path d="M17 11h.01"/></svg>
          <span>${t("recipe_print")}</span>
        </button>
        <button class="recipe-action" id="startCooking" type="button">
          <span>${t("cooking_start")}</span>
        </button>
        <button class="recipe-action" id="addIngredientsToList" type="button">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h16M6 5l1 15h10l1-15M9 9v7M12 9v7M15 9v7M9 3h6"/></svg>
          <span>${t("shopping_add_recipe")}</span>
        </button>
        <a class="recipe-action" href="shopping-list.html">${t("nav_shopping")}</a>
      </div>
    </div>

    <div class="container">
      <div class="recipe-hero-media">${recipeMediaHTML(recipe, lang)}</div>

      <div class="recipe-body">
        <div class="ingredients-box">
          <div class="stitch-divider"></div>
          <h2>${t("recipe_ingredients")}</h2>
          <div class="recipe-scale-control">
            <label id="recipeScaleLabel" for="recipeScale">${t("recipe_scale_label")}</label>
            <div class="recipe-scale-stepper">
              <button type="button" class="recipe-scale-step" data-scale-step="-0.5" aria-label="${t("recipe_scale_down")}">−</button>
              <input id="recipeScale" type="number" min="0.25" max="10" step="0.25" value="${initialScale}" aria-labelledby="recipeScaleLabel">
              <span class="recipe-scale-unit" aria-hidden="true">×</span>
              <button type="button" class="recipe-scale-step" data-scale-step="0.5" aria-label="${t("recipe_scale_up")}">+</button>
            </div>
            <p class="recipe-scale-hint">${t("recipe_scale_hint")}</p>
          </div>
          <ul>
            ${content.ingredients.map((i, index) => `<li><label class="ingredient-check"><input type="checkbox" data-ingredient-check="${index}"${checkedIngredients[index] ? " checked" : ""}><span>${escapeHTML(scaleIngredientText(i, initialScale, lang))}</span></label></li>`).join("")}
          </ul>
        </div>

        <div class="instructions">
          <h2>${t("recipe_instructions")}</h2>
          <div class="step-progress">
            <p id="recipeStepProgress" role="status" aria-live="polite"></p>
            <progress id="recipeProgressBar" max="${content.instructions.length}" value="0"></progress>
          </div>
          <ol>
            ${content.instructions.map((step, index) => `
              <li class="recipe-step${completedSteps[index] ? " is-complete" : ""}">
                <label class="step-complete-control"><input type="checkbox" data-step-complete="${index}"${completedSteps[index] ? " checked" : ""}><span class="visually-hidden">${t("recipe_step_done")}</span></label>
                <p>${escapeHTML(step)}</p>
                ${stepTimers[index] ? `<button class="step-timer-button" type="button" data-step-timer="${stepTimers[index]}" data-timer-label="${escapeHTML(`${content.title} · ${t("cooking_step_counter").replace("{current}", index + 1).replace("{total}", content.instructions.length)}`)}">${t("timer_start").replace("{time}", formatTimerDurationLabel(stepTimers[index], lang))}</button>` : ""}
              </li>
            `).join("")}
          </ol>
        </div>
      </div>

      ${stepTimers.some(Boolean) || getActiveTimers().length ? `
        <section class="timer-dock">
          <button class="recipe-action" id="timerPanelToggle" type="button">${t("timer_title")}</button>
          <div class="timer-panel" id="timerPanel" hidden>
            <h2>${t("timer_title")}</h2>
            <ul id="timerList"></ul>
          </div>
        </section>
      ` : ""}

      <a class="back-link" href="${categoryBackHref}">${t("recipe_back_to")}</a>
    </div>

    <dialog class="cooking-mode" id="cookingMode" aria-labelledby="cookingModeTitle">
      <div class="cooking-mode-content">
        <header>
          <p id="cookingProgress" aria-live="polite"></p>
          <button class="cooking-mode-close" id="closeCooking" type="button">${t("cooking_close")}</button>
        </header>
        <h2 id="cookingModeTitle">${escapeHTML(content.title)}</h2>
        <p class="cooking-mode-step" id="cookingStep" aria-live="polite"></p>
        <footer>
          <button class="recipe-action" id="previousCookingStep" type="button">${t("cooking_previous")}</button>
          <button class="recipe-action" id="nextCookingStep" type="button">${t("cooking_next")}</button>
        </footer>
      </div>
    </dialog>
  `;

  const scaleInput = container.querySelector("#recipeScale");
  const ingredientLabels = container.querySelectorAll(".ingredient-check span");
  // Update ingredient labels only; cooking instructions and ratios stay unchanged.
  const updateIngredientScale = () => {
    const multiplier = Number(scaleInput.value);
    if (!Number.isFinite(multiplier) || multiplier < 0.25 || multiplier > 10) return;
    content.ingredients.forEach((ingredient, index) => {
      ingredientLabels[index].textContent = scaleIngredientText(ingredient, multiplier, lang);
    });
    saveCurrentRecipeState();
  };

  const saveCurrentRecipeState = () => {
    saveRecipeState(recipe.id, {
      scale: Number(scaleInput.value) || 1,
      ingredients: [...container.querySelectorAll("[data-ingredient-check]")].map((checkbox) => checkbox.checked),
      completedSteps: [...container.querySelectorAll("[data-step-complete]")].map((checkbox) => checkbox.checked),
    });
  };

  const updateStepProgress = () => {
    const checkboxes = [...container.querySelectorAll("[data-step-complete]")];
    const done = checkboxes.filter((checkbox) => checkbox.checked).length;
    container.querySelector("#recipeStepProgress").textContent = t("recipe_progress")
      .replace("{done}", done)
      .replace("{total}", checkboxes.length);
    container.querySelector("#recipeProgressBar").value = done;
    checkboxes.forEach((checkbox) => checkbox.closest(".recipe-step").classList.toggle("is-complete", checkbox.checked));
    saveCurrentRecipeState();
  };

  scaleInput.addEventListener("input", updateIngredientScale);
  container.querySelectorAll("[data-ingredient-check]").forEach((checkbox) => checkbox.addEventListener("change", saveCurrentRecipeState));
  container.querySelectorAll("[data-step-complete]").forEach((checkbox) => checkbox.addEventListener("change", updateStepProgress));
  updateStepProgress();
  container.querySelectorAll(".recipe-scale-step").forEach((button) => {
    button.addEventListener("click", () => {
      const current = Number(scaleInput.value) || 1;
      const next = Math.min(10, Math.max(0.25, current + Number(button.dataset.scaleStep)));
      scaleInput.value = String(Math.round(next * 100) / 100);
      updateIngredientScale();
    });
  });

  const saveButton = container.querySelector(".recipe-detail-save");
  saveButton.addEventListener("click", () => {
    const isSaved = toggleSavedRecipe(recipe.id);
    saveButton.classList.toggle("is-saved", isSaved);
    saveButton.setAttribute("aria-pressed", String(isSaved));
    saveButton.setAttribute("aria-label", isSaved ? t("recipe_saved") : t("recipe_save"));
    saveButton.querySelector("span").textContent = isSaved ? t("recipe_saved") : t("recipe_save");
  });
  container.querySelector("#printRecipe").addEventListener("click", () => window.print());
  container.querySelector("#addIngredientsToList").addEventListener("click", (event) => {
    addRecipeToShoppingList(recipe, Number(scaleInput.value) || 1);
    event.currentTarget.querySelector("span").textContent = t("shopping_added");
  });

  container.querySelectorAll("[data-step-timer]").forEach((button) => {
    button.addEventListener("click", () => startCookingTimer(Number(button.dataset.stepTimer), button.dataset.timerLabel));
  });
  container.querySelector("#timerPanelToggle")?.addEventListener("click", () => {
    const panel = container.querySelector("#timerPanel");
    panel.hidden = !panel.hidden;
    if (!panel.hidden) renderTimerPanel();
  });
  if (container.querySelector("#timerPanel")) {
    container.querySelector("#timerPanel").hidden = getActiveTimers().length === 0;
    renderTimerPanel();
    setupTimerUpdates();
  }

  const cookingDialog = container.querySelector("#cookingMode");
  const cookingProgress = container.querySelector("#cookingProgress");
  const cookingStep = container.querySelector("#cookingStep");
  const previousStep = container.querySelector("#previousCookingStep");
  const nextStep = container.querySelector("#nextCookingStep");
  let currentStep = 0;
  const showCookingStep = () => {
    cookingProgress.textContent = t("cooking_step_counter")
      .replace("{current}", currentStep + 1)
      .replace("{total}", content.instructions.length);
    cookingStep.textContent = content.instructions[currentStep];
    previousStep.disabled = currentStep === 0;
    nextStep.textContent = currentStep === content.instructions.length - 1
      ? t("cooking_finish")
      : t("cooking_next");
  };

  container.querySelector("#startCooking").addEventListener("click", () => {
    currentStep = 0;
    showCookingStep();
    cookingDialog.showModal();
  });
  container.querySelector("#closeCooking").addEventListener("click", () => cookingDialog.close());
  previousStep.addEventListener("click", () => {
    if (currentStep === 0) return;
    currentStep -= 1;
    showCookingStep();
  });
  nextStep.addEventListener("click", () => {
    if (currentStep === content.instructions.length - 1) {
      cookingDialog.close();
      return;
    }
    currentStep += 1;
    showCookingStep();
  });
}

function categoryEyebrowKey(category) {
  return {
    "main-dishes": "category_main_title",
    "soups-sauces": "category_soups_title",
    desserts: "category_desserts_title",
  }[category] || "nav_home";
}

function setupRandomRecipe() {
  const button = document.getElementById("randomRecipe");
  const result = document.getElementById("randomRecipeResult");
  if (!button || !result) return;
  button.addEventListener("click", () => {
    const recipe = RECIPES[Math.floor(Math.random() * RECIPES.length)];
    const content = getRecipeContent(recipe, getCurrentLang());
    result.innerHTML = `<a href="recipe.html?id=${encodeURIComponent(recipe.id)}">${escapeHTML(content.title)} →</a>`;
  });
}

function setupLocalClock() {
  const clock = document.getElementById("localClock");
  if (!clock) return;
  const update = () => {
    const now = new Date();
    clock.dateTime = now.toISOString();
    const lang = getCurrentLang();
    const locale = lang === "sr" ? (useSerbianCyrillic() ? "sr-Cyrl-RS" : "sr-Latn-RS") : lang === "fi" ? "fi-FI" : "en-GB";
    clock.textContent = new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(now);
  };
  window.localClockUpdate = update;
  update();
  window.setInterval(update, 60000);
}

function setupBackToTop() {
  const button = document.createElement("button");
  button.id = "backToTop";
  button.type = "button";
  button.setAttribute("aria-label", t("back_to_top"));
  button.title = t("back_to_top");
  button.textContent = "↑";
  button.hidden = true;
  button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.body.appendChild(button);
  window.addEventListener("scroll", () => { button.hidden = window.scrollY < 480; }, { passive: true });
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator && (window.location.protocol === "https:" || window.location.hostname === "localhost")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("service-worker.js").catch(() => {}));
  }
}

/* -------------------------------------------------------------------------
   Page dispatch — runs the right render function for the current page
   ------------------------------------------------------------------------- */
function renderPageContent() {
  const page = document.body.dataset.page;
  if (page === "main-dishes") renderRecipeGrid("main-dishes");
  if (page === "soups-sauces") renderRecipeGrid("soups-sauces");
  if (page === "desserts") renderRecipeGrid("desserts");
  if (page === "all-recipes") renderRecipeGrid("all-recipes");
  if (page === "recipe") renderRecipeDetail();
  if (page === "shopping-list") renderShoppingList();
  renderIngredientTags();
}

document.addEventListener("DOMContentLoaded", () => {
  applyTranslations();
  setupNav();
  setupLangSwitch();
  setupScriptSwitch();
  setupRecipeGridControls();
  setupRandomRecipe();
  setupLocalClock();
  setupBackToTop();
  registerServiceWorker();
  renderPageContent();
});
 