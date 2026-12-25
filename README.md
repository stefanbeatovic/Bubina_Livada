# Bubina Livada

A digital recipe book — a tribute, built to keep a family's recipes safe
and easy to find, in Serbian, English and Finnish.

This is a plain website built with HTML, CSS, and JavaScript. It has no
build step or package installation.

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
- Switch between Serbian, English, and Finnish from the header.
- Search category recipes by name, description, or ingredient.
- Save recipes in this browser and filter a category to show saved recipes.
- Check off ingredients while cooking, or print a recipe from its detail page.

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
5. Save the file and refresh the browser.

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
The app currently contains 15 recipes: 8 main dishes, 3 soups and sauces,
and 4 desserts. The source document, **`Recepti - Stefan.pdf`**, is kept in the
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
- `about_p1` / `about_p2` — the story on the "Naša priča" / "Our Story"
  page (also editable directly in `about.html`).
- `footer_tribute` — the line in the footer of every page.

---

## 4. Adding your logo and favicon

There's a text file at `images/logo/PUT-YOUR-LOGO-HERE.txt` with exact
steps. In short: save your logo as `images/logo.png`, then in each HTML
file swap the `<span class="logo-text">...</span>` line in the header for
an `<img src="images/logo.png" ...>` tag.

For the favicon (the small icon in the browser tab), replace
`images/favicon.svg` with your own — a placeholder embroidery-diamond
icon is there for now.

---

## 5. Site structure, in case you want to look around

```
bubina-livada/
├── Recepti - Stefan.pdf   Source recipe document
├── bubina-livada.zip      Earlier project archive; the files in this folder are current
├── .gitignore             Excludes local OS/editor files
├── render.yaml            Render static-site deployment blueprint
├── index.html              Home page
├── main-dishes.html        "Glavna jela" category page
├── soup-and-sauces.html    "Supe i sosovi" category page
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
    ├── favicon.svg          Browser tab icon (placeholder)
    ├── logo/                 Put your source logo file here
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

## 7. Deploying on Render

This is a static HTML, CSS, and JavaScript site, so it does not need a
Node server or a React/TypeScript build. The root **`render.yaml`** is a
Render Blueprint that publishes the project folder as a static site.

1. Push the project to the `main` branch on GitHub.
2. Sign in to [Render](https://dashboard.render.com/) and choose **New +**
   → **Blueprint**.
3. Connect the `stefanbeatovic/Bubina_Livada` GitHub repository and select
   the branch containing `render.yaml` (`main`).
4. Review the `bubina-livada` static-site service and create it.
5. When the first deploy finishes, open the `onrender.com` URL shown in
   the Render dashboard. Later commits to `main` deploy automatically.

The site serves its existing `.html` pages directly; no rewrite rules or
server-side runtime are required. For current Render settings, see the
[Blueprint specification](https://render.com/docs/blueprint-spec).

---

Made to keep a mother's recipes from ever being forgotten. 🌿
