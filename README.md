# Bubina Livada

A digital recipe book — a tribute, built to keep a family's recipes safe
and easy to find, in Serbian, English and Finnish.

This is a plain website built with HTML, CSS, and JavaScript. It has no
build step or package installation.

**Live site:** [Bubina Livada](https://bubina-livada.onrender.com/)

---

## 1. How to open and preview the site

**Recommended: run a local server with Python.** Open a terminal in the
project folder (for example, in VS Code choose **Terminal → New Terminal**)
and start the server:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000/> in your browser. Keep the Terminal window
open while previewing. Press `Ctrl+C` in that window to stop the server.
If port 8000 is already in use, replace it with 8001 in both the command
and the browser address.

**Live Server in VS Code (auto-refresh while editing):**
1. In VS Code, install the extension called **Live Server** (by Ritwick
   Dey) from the Extensions panel.
2. Right-click `index.html` in the file list and choose **"Open with
   Live Server"**.
3. The site opens in your browser and refreshes automatically every time
   you save a change.

### App features
- Switch between Serbian, English, and Finnish from the header. Serbian can be displayed in Latin or Cyrillic, with the choice remembered in this browser; search and ingredient filters work in either script.
- Search category recipes by name, description, or ingredient; use the alphabetical all-recipes index to filter by category, ingredient, or favorite status.
- Save recipes in this browser and filter a category to show saved recipes.
- Save a recipe from its detail page; checked ingredients, completed cooking steps, and the selected scale are remembered across language switches.
- Scale recipe quantities from 0.25× to 10×. Numeric amounts are parsed into amount, unit, and ingredient text for scaling and filtering; ratios stay unchanged and quantity ranges use their midpoint.
- Add recipe ingredients to a persistent shopping list, check them off, and remove finished recipe groups.
- Print the shopping list or use the browser print dialog to save it as a PDF.
- Use cooking mode to follow preparation steps, track progress, and start multiple countdown timers directly from timed instructions.
- See translated timing notes on recipes when the source provides explicit durations.
- Check off ingredients while cooking, print a recipe, see the local date and time, and jump back to the top on long pages.
- Install the site as a PWA and revisit cached pages offline after the first visit.
- See the Serbian lesser coat of arms on the About page; its official government source and public-domain status are linked beside the illustration.

The portion multiplier scales written quantities. Exact conversion to a
chosen serving count is not available yet because most recipes do not state
their original yield; no serving counts are guessed.

---

## 2. The only file you need for adding recipes

Open **`js/recipes-data.js`**. Every recipe is one block of data inside
that file. At the top of the file there's a copy-paste template and
step-by-step instructions written directly inside the comments. In short:

1. Copy the template block.
2. Paste it above the line `// ADD NEW RECIPES ABOVE THIS LINE`.
3. Fill in the Serbian (`sr`), English (`en`), and Finnish (`fi`) title,
   description, ingredients, and instructions.
4. Set `category` to `"main-dishes"`, `"soups-sauces"`, or `"desserts"`.
5. Add `servings` or translated `timeNotes` only when the recipe source
   provides reliable information; otherwise leave them unspecified.
6. Save the file and refresh the browser.

The recipe will automatically appear on the right category page, and get
its own recipe page — you don't need to create any new HTML files.

### Adding a photo to a recipe
1. Put the photo inside the `images/recipes` folder.
2. In the recipe's block in `recipes-data.js`, set:
   `image: "images/recipes/your-file-name.jpg"`

Until a photo is added, a simple placeholder icon is shown automatically,
so there's no rush — you can fill in photos over time.

### Translating a recipe into English or Finnish
Every recipe block has an `en` and `fi` section, matching the `sr`
(Serbian) section. All recipes currently in the app have English and
Finnish translations. For future recipes, fill in all three language
sections; if an English or Finnish translation is missing, the app falls
back to the Serbian text and displays a notice.

### Current recipe collection
The app currently contains 24 recipes: 10 main dishes, 4 soups, stews and sauces,
and 10 desserts. Seven complete recipes from the local **`Ideje.md`** reminder
were translated and added. The unfinished title-only ideas remain local and
were not published. The source document, **`Recepti - Stefan.pdf`**, is kept in the
project root for reference. Recipes that appear only in its contents list
or lack complete preparation instructions have not been added yet. The
existing zucchini fritters and Proja entries are already represented in
the app and were not duplicated.

---

## 3. Editing site text (menus, buttons, the home page message)

All of the site's own text (not recipe content) lives in
**`js/translations.js`** — one section per language (`sr`, `en`, `fi`).
Find the line you want to change and edit the text between the quotes.

Worth personalizing early on:
- `home_intro` — the paragraph on the home page under the title.
- `about_p1` through `about_p5` — the story on the "Naša priča" /
   "Our Story" page, written in Serbian, English, and Finnish.
- `footer_tribute` — the line in the footer of every page.

---

## 4. Adding your logo and favicon

The bee emblem in `images/favicon.svg` is used both beside the site name
in every page header and as the browser-tab favicon. To change the mark,
replace that SVG while keeping its filename, then refresh the site.

---

## 5. Site structure, in case you want to look around

```
bubina-livada/
├── Recepti - Stefan.pdf   Source recipe document
├── bubina-livada.zip      Earlier project archive; the files in this folder are current
├── .gitignore             Excludes local OS/editor files and Ideje.md
├── manifest.webmanifest   Installable PWA metadata
├── service-worker.js      Offline app shell and static asset cache
├── robots.txt             Search crawler instructions
├── sitemap.xml            Search engine URL index
├── render.yaml            Render static-site deployment blueprint
├── index.html              Home page
├── all-recipes.html        Alphabetical search, category and ingredient index
├── main-dishes.html        "Glavna jela" category page
├── soup-and-sauces.html    Soups, stews, sauces, and spoon dishes category page
├── shopping-list.html      Persistent shopping list
├── desserts.html           "Deserti i slatkiši" category page
├── recipe.html             Single recipe page (works for every recipe)
├── about.html               "Naša priča" / tribute story page
├── css/
│   └── style.css           All visual styling — colors, fonts, layout
├── js/
│   ├── recipes-data.js     ★ Your recipes — edit this to add recipes
│   ├── translations.js     Site text in Serbian / English / Finnish
│   └── app.js               Site logic (you shouldn't need to touch this)
└── images/
   ├── favicon.svg          Bee emblem for the header and browser tab
   ├── coat-of-arms-serbia.svg Official lesser coat of arms, sourced from Serbia's government material
   ├── meadow-wheat.svg     Removable meadow and wheat illustration
   ├── home-table.jpg       Homepage food photograph
   ├── logo/                 Original artwork and logo notes
   └── recipes/              Put recipe photos here
```

---

## 6. Changing the default language

The site opens in Serbian by default for every new visitor (their choice
is then remembered in their own browser). To change the default, open
`js/app.js` and change this line near the top:

```js
const DEFAULT_LANG = "sr"; // change to "en" or "fi" if you ever want to
```

---

## 7. Live site and Render deployment

The site is live at <https://bubina-livada.onrender.com/>. It is hosted
as a Render static site from the GitHub `main` branch, so later commits
to that branch deploy automatically.

The site uses plain HTML, CSS, and JavaScript; it does not need a Node
server or a React/TypeScript build. The root **`render.yaml`** contains
the equivalent Render Blueprint configuration for recreating the static
site from the `stefanbeatovic/Bubina_Livada` repository.

The site serves its existing `.html` pages directly; no rewrite rules or
server-side runtime are required. For current Render settings, see the
[Blueprint specification](https://render.com/docs/blueprint-spec).

---

Made to keep a mother's recipes from ever being forgotten. 🌿
