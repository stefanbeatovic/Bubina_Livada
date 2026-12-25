# Bubina Livada

A digital recipe book — a tribute, built to keep a family's recipes safe
and easy to find, in Serbian, English and Finnish.

This is a plain website: HTML, CSS and JavaScript, no build tools, no
installation required. You can open it straight in a browser or edit it
in VS Code.

---

## 1. How to open and preview the site

**Easiest option:** just double-click `index.html`. It will open in your
browser and everything will work, including the language switcher and
recipe pages.

**Nicer option (auto-refresh while editing):**
1. In VS Code, install the extension called **Live Server** (by Ritwick
   Dey) from the Extensions panel.
2. Right-click `index.html` in the file list and choose **"Open with
   Live Server"**.
3. The site opens in your browser and refreshes automatically every time
   you save a change.

---

## 2. The only file you need for adding recipes

Open **`js/recipes-data.js`**. Every recipe is one block of text inside
that file. At the top of the file there's a copy-paste template and
step-by-step instructions written directly inside the comments. In short:

1. Copy the template block.
2. Paste it above the line `// ADD NEW RECIPES ABOVE THIS LINE`.
3. Fill in the title, description, ingredients and instructions.
4. Set `category` to `"main-dishes"`, `"soups-sauces"` or `"desserts"`.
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
(Serbian) one. Fill in the title, description, ingredients and
instructions there whenever you get to translating it. Until you do,
visitors browsing in English or Finnish will automatically see the
Serbian version instead, with a small note explaining that — so nothing
ever looks broken or empty.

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

## 7. Putting the site online (optional, for later)

Right now this runs entirely on your own computer. When you're ready to
share it on the internet, two free, beginner-friendly options are:

- **GitHub Pages** — free hosting straight from a GitHub repository.
- **Netlify** (drag-and-drop deploy) — you literally drag the
  `bubina-livada` folder onto their site and it's online.

Both just need the folder as it is — no changes required to the files
themselves.

---

Made to keep a mother's recipes from ever being forgotten. 🌿
