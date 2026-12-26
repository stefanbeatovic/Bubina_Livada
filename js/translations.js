/* =========================================================================
   BUBINA LIVADA — UI TRANSLATIONS
   =========================================================================
   This file holds every piece of "site text" (menu labels, buttons,
   headings that aren't part of a recipe) in all three languages.

   This is DIFFERENT from recipe content (ingredients/instructions), which
   lives in js/recipes-data.js. This file is only for the site's own
   interface text.

   To edit a label: find the line below and change the text between the
   quotes " ". Keep the quotes and the comma at the end of the line.

   sr = Serbian (main language)
   en = English
   fi = Finnish
   ========================================================================= */

const UI_STRINGS = {

  sr: {
    siteName: "Bubina Livada",

    nav_home: "Početna",
    nav_main: "Glavna jela",
    nav_soups: "Supe i jela na kašiku",
    nav_desserts: "Deserti i slatkiši",
    nav_shopping: "Lista za kupovinu",
    nav_about: "Naša priča",
    nav_menu: "Meni",

    home_eyebrow: "Porodična kuvarska sveska",
    home_tagline: "Recepti moje majke, sačuvani da nikada ne budu zaboravljeni.",
    // EDIT ME: this is the paragraph under the tagline on the home page.
    // Feel free to personalize it with your own words about your mother
    // and this collection of recipes.
    home_intro: "Bubina Livada je mala digitalna kuvarska sveska — mesto gde čuvam recepte kojima sam odrastao. Svaki od njih nosi priču, miris nedeljnog ručka i ruke koje su ih pravile godinama pre mene.",

    category_main_title: "Glavna jela",
    category_main_desc: "Jela za svaki dan i za nedeljni ručak.",
    category_soups_title: "Supe, čorbe, sosovi i jela na kašiku",
    category_soups_desc: "Domaće supe, čorbe, sosovi i kuvana jela za svaki dan.",
    category_desserts_title: "Deserti, slatkiši i peciva",
    category_desserts_desc: "Kolači, slatkiši i peciva za slatki kraj obroka.",
    category_explore: "Pogledaj recepte",

    page_main_title: "Glavna jela",
    page_main_intro: "Recepti za svakodnevne i praznične ručkove.",
    page_soups_title: "Supe, čorbe, sosovi i jela na kašiku",
    page_soups_intro: "Domaće supe, čorbe, sosovi i kuvana jela iz naše kuhinje.",
    page_desserts_title: "Deserti, slatkiši i peciva",
    page_desserts_intro: "Kolači i slatkiši za svaku priliku.",

    recipe_view: "Pogledaj recept",
    recipe_search_label: "Pretraži recepte",
    recipe_search_placeholder: "Pretraži po nazivu ili sastojku",
    recipe_saved_only: "Sačuvani",
    recipe_count: "Broj recepata: {count}",
    recipe_no_results: "Nema recepata koji odgovaraju pretrazi.",
    recipe_save: "Sačuvaj recept",
    recipe_saved: "Recept je sačuvan",
    recipe_print: "Štampaj recept",
    // Recipe detail labels, including the multiplier shown with ingredients.
    recipe_ingredients: "Sastojci",
    recipe_scale_label: "Skaliranje porcija",
    recipe_scale_down: "Smanji količinu",
    recipe_scale_up: "Povećaj količinu",
    recipe_scale_hint: "1× je originalna mera; 0,5× prepolovi, a 2× udvostruči recept.",
    shopping_title: "Lista za kupovinu",
    shopping_intro: "Sastojci iz recepata koje planiraš da pripremiš.",
    shopping_empty: "Lista je prazna.",
    shopping_browse: "Dodaj sastojke sa stranice recepta.",
    shopping_count: "Ukupno sastojaka: {count}",
    shopping_clear: "Isprazni listu",
    shopping_remove_recipe: "Ukloni recept",
    shopping_add_recipe: "Dodaj sastojke na listu",
    shopping_added: "Sastojci su dodati",
    cooking_start: "Započni pripremu",
    cooking_close: "Zatvori režim pripreme",
    cooking_step_counter: "Korak {current} od {total}",
    cooking_previous: "Prethodni korak",
    cooking_next: "Sledeći korak",
    cooking_finish: "Završi",
    recipe_instructions: "Priprema",
    recipe_servings: "Porcije",
    recipe_time_notes: "Vremena navedena u receptu",
    recipe_back_to: "Nazad na sve recepte",
    recipe_not_found_title: "Recept nije pronađen",
    recipe_not_found_text: "Ovaj recept ne postoji ili je uklonjen.",
    recipe_not_translated: "Ovaj recept još nije preveden, pa je prikazana originalna, srpska verzija.",

    empty_category: "Recepti za ovu kategoriju uskoro stižu.",

    about_title: "Naša priča",
    // EDIT ME: write the story of your mother and these recipes here.
    about_p1: "Odrastao sam uz mamine šerpe i oduvek sam voleo njeno kuvanje. Tek kasnije, kada sam odrastao, shvatio sam koliko domaća kuhinja znači. Kod nas se uglavnom spremala sveža hrana; retko smo naručivali iz restorana ili jeli gotove zamrznute obroke. Bio sam privilegovan što sam odrastao uz kvalitetnu, ukusnu, domaću hranu.",
    about_p2: "To iskustvo prenosim svojoj deci. Zato skupljam mamine recepte i čuvam ih ovde, kako bi i oni jednog dana umeli da pripremaju dobru, ukusnu i zdravu hranu za sebe i svoje porodice. Kuhinja mi je jedna od najvažnijih prostorija u domu. Spreman sam da se odreknem mnogih pogodnosti, ali oko dobre kuhinje ne pravim kompromise.",
    about_p3: "Nedeljni ručkovi su uvek bili važni u našoj porodici. Moje košarkaške utakmice ponekad su me sprečavale da budem za stolom, ali smo se okupljali kad god smo mogli, a porodica je čuvala taj običaj i kada smo odrasli i imali svoje obaveze. Srpska kuhinja je više od recepata: ona čuva regionalno i porodično nasleđe, neguje gostoprimstvo i okuplja ljude oko stola. Želim da tu ljubav prema domaćoj hrani prenesem i svojoj deci.",

    footer_tribute: "Napravljeno sa ljubavlju, u sećanje na moju majku.",
    footer_rights: "Bubina Livada — porodični recepti",

    lang_sr: "Srpski",
    lang_en: "Engleski",
    lang_fi: "Finski",
  },

  en: {
    siteName: "Bubina Livada",

    nav_home: "Home",
    nav_main: "Main Dishes",
    nav_soups: "Soups & Stews",
    nav_desserts: "Desserts & Pastries",
    nav_shopping: "Shopping List",
    nav_about: "Our Story",
    nav_menu: "Menu",

    home_eyebrow: "A family recipe book",
    home_tagline: "My mother's recipes, kept so they are never forgotten.",
    home_intro: "Bubina Livada is a small digital recipe book — a place where I keep the recipes I grew up with. Each one carries a story, the smell of a Sunday lunch, and the hands that made them for years before me.",

    category_main_title: "Main Dishes",
    category_main_desc: "Everyday meals and Sunday lunches.",
    category_soups_title: "Soups, Stews & Sauces",
    category_soups_desc: "Comforting soups, stews, sauces, and other slow-cooked dishes.",
    category_desserts_title: "Desserts & Pastries",
    category_desserts_desc: "Cakes, sweets and pastries for a sweet ending.",
    category_explore: "View recipes",

    page_main_title: "Main Dishes",
    page_main_intro: "Recipes for everyday and holiday lunches.",
    page_soups_title: "Soups, Stews & Sauces",
    page_soups_intro: "Comforting soups, stews, sauces, and slow-cooked family dishes.",
    page_desserts_title: "Desserts & Pastries",
    page_desserts_intro: "Cakes and sweets for every occasion.",

    recipe_view: "View recipe",
    recipe_search_label: "Search recipes",
    recipe_search_placeholder: "Search by name or ingredient",
    recipe_saved_only: "Saved",
    recipe_count: "Recipes: {count}",
    recipe_no_results: "No recipes match your search.",
    recipe_save: "Save recipe",
    recipe_saved: "Recipe saved",
    recipe_print: "Print recipe",
    // Recipe detail labels, including the multiplier shown with ingredients.
    recipe_ingredients: "Ingredients",
    recipe_scale_label: "Portion scale",
    recipe_scale_down: "Decrease recipe scale",
    recipe_scale_up: "Increase recipe scale",
    recipe_scale_hint: "1× is the original; 0.5× halves it, and 2× doubles it.",
    shopping_title: "Shopping List",
    shopping_intro: "Ingredients from recipes you plan to cook.",
    shopping_empty: "Your list is empty.",
    shopping_browse: "Add ingredients from a recipe page.",
    shopping_count: "Ingredients on your list: {count}",
    shopping_clear: "Clear list",
    shopping_remove_recipe: "Remove recipe",
    shopping_add_recipe: "Add ingredients to list",
    shopping_added: "Ingredients added",
    cooking_start: "Start cooking",
    cooking_close: "Exit cooking mode",
    cooking_step_counter: "Step {current} of {total}",
    cooking_previous: "Previous step",
    cooking_next: "Next step",
    cooking_finish: "Finish",
    recipe_instructions: "Instructions",
    recipe_servings: "Servings",
    recipe_time_notes: "Recipe time notes",
    recipe_back_to: "Back to all recipes",
    recipe_not_found_title: "Recipe not found",
    recipe_not_found_text: "This recipe doesn't exist or has been removed.",
    recipe_not_translated: "This recipe hasn't been translated yet, so the original Serbian version is shown below.",

    empty_category: "Recipes for this section are coming soon.",

    about_title: "Our Story",
    about_p1: "I grew up around my mother's pots and always loved her cooking. Only later, as an adult, did I understand what home cooking means. In our home, food was almost always made fresh; we rarely ordered from restaurants or ate ready-made frozen meals. I was fortunate to grow up with good-quality, delicious home-cooked food.",
    about_p2: "I want to pass that experience on to my children. That's why I'm gathering my mother's recipes here, so one day they can make wholesome, tasty food for themselves and their own families. The kitchen is one of the most important rooms in my home. I'm willing to give up many conveniences, but I won't compromise on having a good kitchen.",
    about_p3: "Sunday lunches have always mattered to our family. My basketball games sometimes kept me from the table, but whenever we could, we gathered together; that tradition continued even as we grew up and took on lives of our own. Serbian cuisine is more than a collection of recipes: it carries regional and family heritage, expresses hospitality, and brings people together around the table. I want to pass that love of home cooking on to my children.",

    footer_tribute: "Made with love, in memory of my mother.",
    footer_rights: "Bubina Livada — family recipes",

    lang_sr: "Serbian",
    lang_en: "English",
    lang_fi: "Finnish",
  },

  fi: {
    siteName: "Bubina Livada",

    nav_home: "Etusivu",
    nav_main: "Pääruoat",
    nav_soups: "Keitot ja padat",
    nav_desserts: "Jälkiruoat ja leivonnaiset",
    nav_shopping: "Ostoslista",
    nav_about: "Meidän tarinamme",
    nav_menu: "Valikko",

    home_eyebrow: "Perheen reseptikirja",
    home_tagline: "Äitini reseptit, tallennettuna niin ettei niitä koskaan unohdeta.",
    home_intro: "Bubina Livada on pieni digitaalinen reseptikirja — paikka, jossa säilytän reseptejä, joiden parissa kasvoin. Jokaisella niistä on oma tarinansa, sunnuntailounaan tuoksu ja kädet, jotka valmistivat niitä vuosia ennen minua.",

    category_main_title: "Pääruoat",
    category_main_desc: "Arkiruokia ja sunnuntailounaita.",
    category_soups_title: "Keitot, padat ja kastikkeet",
    category_soups_desc: "Lämpimiä keittoja, pataruokia, kastikkeita ja muita haudutettuja ruokia.",
    category_desserts_title: "Jälkiruoat ja leivonnaiset",
    category_desserts_desc: "Kakkuja, makeisia ja leivonnaisia makeaksi lopuksi.",
    category_explore: "Katso reseptit",

    page_main_title: "Pääruoat",
    page_main_intro: "Reseptejä arkeen ja juhlapyhien lounaille.",
    page_soups_title: "Keitot, padat ja kastikkeet",
    page_soups_intro: "Lämpimiä keittoja, pataruokia ja kastikkeita meidän keittiöstämme.",
    page_desserts_title: "Jälkiruoat ja leivonnaiset",
    page_desserts_intro: "Kakkuja ja makeisia joka tilaisuuteen.",

    recipe_view: "Katso resepti",
    recipe_search_label: "Hae reseptejä",
    recipe_search_placeholder: "Hae nimellä tai aineksella",
    recipe_saved_only: "Tallennetut",
    recipe_count: "Reseptejä: {count}",
    recipe_no_results: "Hakua vastaavia reseptejä ei löytynyt.",
    recipe_save: "Tallenna resepti",
    recipe_saved: "Resepti tallennettu",
    recipe_print: "Tulosta resepti",
    // Recipe detail labels, including the multiplier shown with ingredients.
    recipe_ingredients: "Ainekset",
    recipe_scale_label: "Annoskerroin",
    recipe_scale_down: "Pienennä reseptin määrää",
    recipe_scale_up: "Suurenna reseptin määrää",
    recipe_scale_hint: "1× on alkuperäinen; 0,5× puolittaa ja 2× kaksinkertaistaa reseptin.",
    shopping_title: "Ostoslista",
    shopping_intro: "Ainekset resepteistä, joita aiot valmistaa.",
    shopping_empty: "Ostoslista on tyhjä.",
    shopping_browse: "Lisää aineksia reseptisivulta.",
    shopping_count: "Aineksia listalla: {count}",
    shopping_clear: "Tyhjennä lista",
    shopping_remove_recipe: "Poista resepti",
    shopping_add_recipe: "Lisää ainekset listalle",
    shopping_added: "Ainekset lisätty",
    cooking_start: "Aloita ruoanlaitto",
    cooking_close: "Poistu kokkaustilasta",
    cooking_step_counter: "Vaihe {current} / {total}",
    cooking_previous: "Edellinen vaihe",
    cooking_next: "Seuraava vaihe",
    cooking_finish: "Valmis",
    recipe_instructions: "Valmistus",
    recipe_servings: "Annokset",
    recipe_time_notes: "Reseptissä mainitut ajat",
    recipe_back_to: "Takaisin kaikkiin resepteihin",
    recipe_not_found_title: "Reseptiä ei löytynyt",
    recipe_not_found_text: "Tätä reseptiä ei ole olemassa tai se on poistettu.",
    recipe_not_translated: "Tätä reseptiä ei ole vielä käännetty, joten alla näkyy alkuperäinen, serbiankielinen versio.",

    empty_category: "Tämän osion reseptit ovat tulossa pian.",

    about_title: "Meidän tarinamme",
    about_p1: "Kasvoin äitini kattiloiden ja patojen parissa ja rakastin aina hänen ruoanlaittoaan. Vasta myöhemmin aikuisena ymmärsin, mitä kotiruoka merkitsee. Meillä ruoka valmistettiin lähes aina tuoreista aineksista; tilasimme harvoin ravintolasta emmekä juuri syöneet kaupasta ostettuja valmisaterioita. Olin etuoikeutettu saadessani kasvaa laadukkaan ja herkullisen kotiruoan parissa.",
    about_p2: "Haluan siirtää tämän kokemuksen lapsilleni. Siksi kokoan äitini reseptejä tänne, jotta he voivat jonain päivänä valmistaa hyvää, maukasta ja terveellistä ruokaa itselleen ja omille perheilleen. Keittiö on yksi kotini tärkeimmistä huoneista. Olen valmis luopumaan monista mukavuuksista, mutta hyvästä keittiöstä en tingi.",
    about_p3: "Sunnuntailounaat ovat aina olleet perheellemme tärkeitä. Koripallo-otteluni estivät minua joskus pääsemästä pöytään, mutta kokoonnuimme aina kun pystyimme; tapa jatkui vielä aikuistuttuammekin ja omien kiireidemme keskellä. Serbialainen ruokakulttuuri on muutakin kuin reseptejä: se säilyttää alueellista ja perheen perintöä, vaalii vieraanvaraisuutta ja kokoaa ihmiset saman pöydän ääreen. Haluan välittää kotiruoan arvostuksen myös lapsilleni.",

    footer_tribute: "Tehty rakkaudella, äitini muistoksi.",
    footer_rights: "Bubina Livada — perheen reseptit",

    lang_sr: "Serbia",
    lang_en: "Englanti",
    lang_fi: "Suomi",
  },
};
