/* =========================================================================
   BUBINA LIVADA — RECIPE DATABASE
   =========================================================================
   THIS is the file you will edit most often — it's the only place you
   need to touch to add a new recipe. No other file needs to change.

   Every recipe is one { ... } block inside the RECIPES list below.
   To add a new recipe:

     1. Copy the whole template block under "COPY FROM HERE" further down
        (from the opening "{" to the closing "}," ).
     2. Paste it just above the line that says "// ADD NEW RECIPES ABOVE
        THIS LINE".
     3. Fill in your recipe's details between the quotes.
     4. Save the file and refresh the page in your browser. Done!

   A few rules to keep things working correctly:

     - "id" must be unique (no two recipes can share one) and should only
       contain lowercase letters, numbers and hyphens — no spaces, no
       accented letters. This is used in the recipe's web address.
       Example: "przene-tikvice"

     - "category" must be exactly one of these three (copy-paste one):
           "main-dishes"     → Glavna jela / Main Dishes
           "soups-sauces"    → Supe i sosovi / Soups & Sauces
           "desserts"        → Deserti i slatkiši / Desserts & Pastries

     - "image" is the path to a photo of the finished dish. If you don't
       have a photo yet, just leave it as an empty string: ""
       A neutral placeholder will be shown automatically until you add one.
       When you do have a photo:
         a) Put the image file inside the images/recipes folder.
         b) Name it something simple, e.g. przene-tikvice.jpg
         c) Set image: "images/recipes/przene-tikvice.jpg"
       (Photos around 1200px wide work well and won't be too heavy.)

     - "ingredients" and "instructions" are lists. Every item goes on its
       own line, wrapped in quotes, with a comma at the end. Add or
       remove as many lines as you need.

     - The "en" and "fi" sections let you add English and Finnish
       translations later. Until you fill them in, visitors browsing the
       site in English or Finnish will automatically see the Serbian
       version instead, with a small note explaining that. You can leave
       these empty for as long as you like.

   That's it — everything else on the site (menus, cards, layout) is
   generated automatically from what you put here.
   ========================================================================= */

const RECIPES = [

  // ======================================================================
  // COPY FROM HERE to add a new recipe -----------------------------------
  // {
  //   id: "my-recipe-id",
  //   category: "main-dishes", // or "soups-sauces" or "desserts"
  //   image: "",
  //   servings: "",
  //   sr: {
  //     title: "",
  //     description: "",
  //     ingredients: [
  //       "",
  //     ],
  //     instructions: [
  //       "",
  //     ],
  //   },
  //   en: {
  //     title: "",
  //     description: "",
  //     ingredients: [],
  //     instructions: [],
  //   },
  //   fi: {
  //     title: "",
  //     description: "",
  //     ingredients: [],
  //     instructions: [],
  //   },
  // },
  // ----------------------------------------------------------- TO HERE --
  // ======================================================================


  {
    id: "przene-tikvice",
    category: "main-dishes",
    image: "",
    servings: "",
    sr: {
      title: "Pržene tikvice",
      description: "Sočne pržene tikvice sa sirom, hrskave spolja, a mekane iznutra — klasik iz domaće kuhinje.",
      ingredients: [
        "1,5 kg tikvica",
        "3 jaja",
        "8–9 kašika brašna (po potrebi i više)",
        "1 kašičica praška za pecivo",
        "Malo ulja",
        "So (po ukusu)",
        "Opcionalno: mladi sir ili feta sir po izboru",
      ],
      instructions: [
        "Oljuštiti tikvice i izrendati ih u veću činiju.",
        "Posoliti izrendane tikvice i dobro promešati. Prebaciti ih u sito da se cede najmanje 1 sat, povremeno promešati i ispritiskati kako bi izašlo što više vode.",
        "U posebnoj činiji umutiti jaja, dodati 6–7 kašika brašna i mešati dok masa ne postane gusta, ali još uvek tečna. Ubaciti prašak za pecivo i malo ulja, pa sve dobro sjediniti.",
        "U smesu dodati dobro oceđene tikvice i promešati. Ako je masa previše retka, dodati još brašna.",
        "Po želji dodati komadiće mladog sira ili fete.",
        "Kašikom vaditi smesu i stavljati u tiganj sa ugrejanim uljem na blagoj vatri. Pržiti dok ne porumene sa jedne strane, zatim okrenuti i ispeći i drugu stranu.",
        "Pečene tikvice stavljati u činiju sa poklopcem da ostanu tople i sočne.",
      ],
    },
    en: {
      title: "Fried Zucchini",
      description: "Juicy fried zucchini with cheese, crispy on the outside and soft on the inside - a classic from home cooking.",
      ingredients: [
        "1.5 kg zucchini",
        "3 eggs",
        "8-9 tablespoons flour (more if needed)",
        "1 teaspoon baking powder",
        "A little oil",
        "Salt (to taste)",
        "Optional: fresh cheese or feta, as desired",
      ],
      instructions: [
        "Peel the zucchini and grate them into a large bowl.",
        "Salt the grated zucchini and mix well. Transfer them to a sieve and let them drain for at least 1 hour, stirring and pressing occasionally so as much water as possible comes out.",
        "In a separate bowl, whisk the eggs, add 6-7 tablespoons of flour, and mix until the batter becomes thick but still pourable. Add the baking powder and a little oil, then combine everything well.",
        "Add the well-drained zucchini to the mixture and stir. If the batter is too runny, add more flour.",
        "If desired, add pieces of fresh cheese or feta.",
        "Spoon the mixture into a pan with heated oil over low heat. Fry until golden on one side, then turn and cook the other side.",
        "Place the fried zucchini in a bowl with a lid so they stay warm and juicy.",
      ],
    },
    fi: {
      title: "Paistetut kesäkurpitsat",
      description: "Meheviä paistettuja kesäkurpitsoja juustolla - rapeita ulkoa ja pehmeitä sisältä, kotikeittiön klassikko.",
      ingredients: [
        "1,5 kg kesäkurpitsoja",
        "3 kananmunaa",
        "8-9 rkl jauhoja (tarvittaessa enemmän)",
        "1 tl leivinjauhetta",
        "Hieman öljyä",
        "Suolaa maun mukaan",
        "Valinnainen: tuorejuustoa tai fetaa halutessasi",
      ],
      instructions: [
        "Kuori kesäkurpitsat ja raasta ne suureen kulhoon.",
        "Suolaa raastetut kesäkurpitsat ja sekoita hyvin. Siirrä ne siivilään valumaan vähintään 1 tunniksi ja sekoita sekä paina välillä, jotta mahdollisimman paljon vettä poistuu.",
        "Vatkaa kananmunat toisessa kulhossa, lisää 6-7 rkl jauhoja ja sekoita, kunnes taikinasta tulee paksua mutta edelleen juoksevaa. Lisää leivinjauhe ja hieman öljyä ja sekoita kaikki hyvin yhteen.",
        "Lisää hyvin valutetut kesäkurpitsat seokseen ja sekoita. Jos massa on liian löysää, lisää jauhoja.",
        "Halutessasi lisää paloina tuorejuustoa tai fetaa.",
        "Nosta seosta lusikalla pannulle kuumaan öljyyn miedolla lämmöllä. Paista, kunnes toinen puoli on kullanruskea, käännä sitten ja paista toinen puoli.",
        "Laita paistetut kesäkurpitsat kannelliseen astiaan, jotta ne pysyvät lämpiminä ja mehevinä.",
      ],
    },
  },
{
   id: "proja",
   category: "desserts",
   image: "",
   servings: "",
   sr: {
     title: "Proja",
     description: "Tradicionalni recept za proju, jednostavno i brzo jelo od kukuruznog brašna.",
     ingredients: [
       "2dl belog brašna",
       "2dl kukuruznog brašna ili griza",
       "3dl ulja",
       "2 feta sira (400g)",
       "4,5-5dl kefira ili jogurta",
       "2,5-3 kašike praška za pecivo",
       "5 jaja",
     ],
     instructions: [
       "Izmeriti i odvojiti sve. Jaja u činiju gde će sve da se muti. ",
       "Sve suvo odvojiti i izmeriti u drugu činiju (belo brašno, kukuruzno brašno ili griz, prašak sa pecivo). Sve te sastojke malo izmešati u toj činiji. Kefir sipati u odvojenu čašu ili činiju. Ulje u svoju odvojenu činiju. Feta sir izdrobiti u posebnu činiju.",
       "Upaliti mikser na na jaku brzinu i izmutitio jaja dok se ne zapene i ne postanu “bubbly” penasta i porastu malo.",
       "Nakon toga, sipati suve sastojke i kefir. Malo suve sastojke, malo kefira, pa tako ponoviti dok svi suvi sastojci i kefir nisu u činiji. Mikser staviti na najsporije.",
       "Posle toga dolazi ulje, sipati ulje sve u činiju.",
       "Nakon što je sve izmešano u mikseru, mešati rukom da se sve izjednači. ",
       "Sada je vreme da se sipa feta sir. Sipati malo po malo i mešati ručno.",
       "Posle celu smesu sipati na ili u tepsiju. Na tepsiju staviti papir za pečenje ili namaziti maslacom. Razvući sve po tepsiji sto je bolje moguće. ",
       "Peći u rerni na 180 stepeni 30-35 minuta. Treba dobiti narandžasto-braon boju.",
       "Ostaviti da se ohladi, ali ne da se osuši. ",
     ],
   },
   en: {
     title: "Proja",
     description: "A traditional proja recipe, a simple and quick dish made with corn flour.",
     ingredients: [
       "2 dl white flour",
       "2 dl corn flour or semolina",
       "3 dl oil",
       "2 feta cheeses (400 g)",
       "4.5-5 dl kefir or yogurt",
       "2.5-3 tablespoons baking powder",
       "5 eggs",
     ],
     instructions: [
       "Measure and set aside everything. Put the eggs into the bowl where everything will be mixed.",
       "Put all the dry ingredients in another bowl and measure them out (white flour, corn flour or semolina, baking powder). Mix those ingredients lightly in that bowl. Pour the kefir into a separate glass or bowl. Put the oil in its own separate bowl. Crumble the feta cheese into a separate bowl.",
       "Turn the mixer on high speed and beat the eggs until they foam up and become bubbly and slightly larger in volume.",
       "Then add the dry ingredients and kefir. A little dry ingredients, a little kefir, and repeat until all the dry ingredients and kefir are in the bowl. Set the mixer to the slowest speed.",
       "After that comes the oil - pour all of it into the bowl.",
       "Once everything has been mixed in the mixer, stir by hand so everything becomes even.",
       "Now it is time to add the feta cheese. Add a little at a time and mix by hand.",
       "Then pour the whole mixture into or onto a baking tray. Put baking paper on the tray or grease it with butter. Spread everything over the tray as well as possible.",
       "Bake in the oven at 180 degrees for 30-35 minutes. It should get an orange-brown color.",
       "Let it cool, but not dry out.",
     ],
   },
   fi: {
     title: "Proja",
     description: "Perinteinen proja-resepti, yksinkertainen ja nopea maissijauhosta tehty ruoka.",
     ingredients: [
       "2 dl vehnäjauhoja",
       "2 dl maissijauhoja tai mannaryynejä",
       "3 dl öljyä",
       "2 fetajuustoa (400 g)",
       "4,5-5 dl kefiiriä tai jogurttia",
       "2,5-3 rkl leivinjauhetta",
       "5 kananmunaa",
     ],
     instructions: [
       "Mittaa ja erottele kaikki valmiiksi. Laita kananmunat kulhoon, jossa kaikki vatkataan.",
       "Laita kuivat aineet toiseen kulhoon ja mittaa ne valmiiksi (vehnäjauhot, maissijauhot tai mannaryynit, leivinjauhe). Sekoita niitä hieman kulhossa. Kaada kefiiri erilliseen lasiin tai kulhoon. Laita öljy omaan erilliseen kulhoonsa. Murenna fetajuusto erilliseen kulhoon.",
       "Käynnistä vatkain suurella nopeudella ja vatkaa kananmunia, kunnes ne vaahtoutuvat, muuttuvat kuohkeiksi ja nousevat hieman.",
       "Lisää sitten kuivat aineet ja kefiiri. Vähän kuivia aineita, vähän kefiiriä, ja toista näin, kunnes kaikki kuivat aineet ja kefiiri ovat kulhossa. Säädä vatkain hitaimmalle nopeudelle.",
       "Sen jälkeen lisätään öljy - kaada kaikki öljy kulhoon.",
       "Kun kaikki on sekoitettu vatkaimella, sekoita vielä käsin, jotta seos tasoittuu.",
       "Nyt on aika lisätä fetajuusto. Lisää vähän kerrallaan ja sekoita käsin.",
       "Kaada sitten koko seos uunivuokaan tai pellille. Laita pellille leivinpaperi tai voitele se voilla. Levitä seos mahdollisimman tasaisesti pellille.",
       "Paista uunissa 180 asteessa 30-35 minuuttia. Pinnan pitäisi saada oranssinruskea väri.",
       "Anna jäähtyä, mutta älä anna kuivua.",
     ],
     },
  },
  // ADD NEW RECIPES ABOVE THIS LINE
];
