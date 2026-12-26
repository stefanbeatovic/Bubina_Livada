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
const DEFAULT_LANG = "sr"; // the site's main language

function getCurrentLang() {
  return localStorage.getItem(LANG_STORAGE_KEY) || DEFAULT_LANG;
}

function setCurrentLang(lang) {
  localStorage.setItem(LANG_STORAGE_KEY, lang);
}

function t(key) {
  const lang = getCurrentLang();
  const dict = UI_STRINGS[lang] || UI_STRINGS[DEFAULT_LANG];
  return dict[key] !== undefined ? dict[key] : UI_STRINGS[DEFAULT_LANG][key];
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
  document.documentElement.lang = getCurrentLang();
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
  });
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
      buttons.forEach((b) =>
        b.classList.toggle("active", b === btn)
      );
      renderPageContent();
    });
  });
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
    return { ...preferred, translated: true };
  }
  return { ...fallback, translated: false };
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
  `(^|[\\s(])(${INGREDIENT_AMOUNT})(?:\\s*([–-])\\s*(${INGREDIENT_AMOUNT}))?`,
  "g"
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

function scaleIngredientText(ingredient, multiplier, lang) {
  if (multiplier === 1) return ingredient;

  return ingredient.replace(
    INGREDIENT_AMOUNT_PATTERN,
    (match, prefix, firstAmount, rangeSeparator, secondAmount, offset, source) => {
      const amountStart = offset + prefix.length;
      const amountEnd = offset + match.length;
      const beforeAmount = source.slice(0, amountStart);
      const afterAmount = source.slice(amountEnd);
      if (/\d\s*:\s*$/.test(beforeAmount) || /^\s*:\s*\d/.test(afterAmount)) return match;

      const scaledFirst = formatIngredientAmount(parseIngredientAmount(firstAmount) * multiplier, lang);
      const scaledRange = secondAmount
        ? `${rangeSeparator}${formatIngredientAmount(parseIngredientAmount(secondAmount) * multiplier, lang)}`
        : "";
      return `${prefix}${scaledFirst}${scaledRange}`;
    }
  );
}

/* -------------------------------------------------------------------------
   Category listing pages (main-dishes / soups-sauces / desserts)
   ------------------------------------------------------------------------- */
function renderRecipeGrid(category) {
  const grid = document.getElementById("recipeGrid");
  if (!grid) return;

  const lang = getCurrentLang();
  const search = (document.getElementById("recipeSearch")?.value || "").trim().toLocaleLowerCase();
  const savedOnly = document.getElementById("savedFilter")?.getAttribute("aria-pressed") === "true";
  const savedIds = new Set(getSavedRecipeIds());
  const items = RECIPES.filter((recipe) => {
    if (recipe.category !== category || (savedOnly && !savedIds.has(recipe.id))) return false;
    if (!search) return true;
    const content = getRecipeContent(recipe, lang);
    return [content.title, content.description, ...content.ingredients]
      .join(" ")
      .toLocaleLowerCase()
      .includes(search);
  });
  const count = document.getElementById("recipeCount");
  if (count) count.textContent = t("recipe_count").replace("{count}", items.length);

  if (items.length === 0) {
    const hasCategoryRecipes = RECIPES.some((recipe) => recipe.category === category);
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
  const savedFilter = document.getElementById("savedFilter");
  const category = document.body.dataset.page;
  if (search) search.addEventListener("input", () => renderRecipeGrid(category));
  if (savedFilter) {
    savedFilter.addEventListener("click", () => {
      const isActive = savedFilter.getAttribute("aria-pressed") === "true";
      savedFilter.setAttribute("aria-pressed", String(!isActive));
      renderRecipeGrid(category);
    });
  }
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
}

/* -------------------------------------------------------------------------
   Recipe detail page
   ------------------------------------------------------------------------- */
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
  const timingNote = recipe.timeNotes?.[lang] || recipe.timeNotes?.sr;
  const timingHTML = timingNote
    ? `<span>${t("recipe_time_notes")}: ${escapeHTML(timingNote)}</span>`
    : "";
  const recipeMetaHTML = [servingsHTML, timingHTML].filter(Boolean).join("");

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
              <input id="recipeScale" type="number" min="0.25" max="10" step="0.25" value="1" aria-labelledby="recipeScaleLabel">
              <span class="recipe-scale-unit" aria-hidden="true">×</span>
              <button type="button" class="recipe-scale-step" data-scale-step="0.5" aria-label="${t("recipe_scale_up")}">+</button>
            </div>
            <p class="recipe-scale-hint">${t("recipe_scale_hint")}</p>
          </div>
          <ul>
            ${content.ingredients.map((i) => `<li><label class="ingredient-check"><input type="checkbox"><span>${escapeHTML(i)}</span></label></li>`).join("")}
          </ul>
        </div>

        <div class="instructions">
          <h2>${t("recipe_instructions")}</h2>
          <ol>
            ${content.instructions.map((step) => `<li><p>${escapeHTML(step)}</p></li>`).join("")}
          </ol>
        </div>
      </div>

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
  };

  scaleInput.addEventListener("input", updateIngredientScale);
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

/* -------------------------------------------------------------------------
   Page dispatch — runs the right render function for the current page
   ------------------------------------------------------------------------- */
function renderPageContent() {
  const page = document.body.dataset.page;
  if (page === "main-dishes") renderRecipeGrid("main-dishes");
  if (page === "soups-sauces") renderRecipeGrid("soups-sauces");
  if (page === "desserts") renderRecipeGrid("desserts");
  if (page === "recipe") renderRecipeDetail();
  if (page === "shopping-list") renderShoppingList();
}

document.addEventListener("DOMContentLoaded", () => {
  applyTranslations();
  setupNav();
  setupLangSwitch();
  setupRecipeGridControls();
  renderPageContent();
});
 