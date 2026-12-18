// All the content lives here: recipes, shopping list and timings.
// Change a quantity in a recipe? Change the matching number in SHOPPING too.

const RECIPES = [
  {
    id: "gravadlax", day: "xmas", course: "Starter", name: "Beetroot gravadlax", serves: "12 as a starter",
    when: "Start Wed 23 Dec. It needs two full 24-hour cures.",
    src: ["Jamie Oliver: home-cured beetroot gravadlax", "https://www.jamieoliver.com/recipes/fish/home-cured-beetroot-gravadlax/"],
    note: "Jamie's recipe uses an 800g side for 6. This is 1.5 times that, about 100g of raw salmon each, which is plenty before a full roast.",
    ing: [
      ["Beetroot cure", ["1.2kg side of salmon, skin on, pin-boned", "3 large raw beetroots, peeled and quartered", "Zest of 2 oranges", "Zest of 3 lemons", "3 juniper berries, bashed", "9 tbsp rock salt", "3 tbsp demerara sugar", "75ml gin"]],
      ["Herb cure", ["2 small bunches dill, finely chopped", "2 small bunches tarragon, leaves finely chopped", "6 tbsp freshly grated horseradish", "75ml gin"]],
      ["To serve", ["2 loaves brown bread", "100g butter", "160g watercress", "Lemon wedges"]]
    ],
    method: [
      "<b>Wed 23, morning.</b> Blitz the beetroot, citrus zest and juniper to a paste. Stir in the salt and sugar, then the gin.",
      "Sit the salmon skin-side down on a tray with a lip. Cover all the flesh with the paste, wrap in greaseproof and then cling film, and chill for 24 hours. Keep the zested lemons and oranges: you'll use them for wedges and in the turkey.",
      "<b>Thu 24, same time.</b> Unwrap and rinse off the beetroot over a tray with about 150ml cold water, a little at a time. Pat dry.",
      "Mix the herbs, horseradish and second lot of gin. Pack it over the flesh, wrap again on a clean tray and chill for another 24 hours.",
      "<b>Christmas Day.</b> Slice thinly at an angle, leaving the skin behind. Serve with buttered bread, watercress and lemon."
    ],
    warn: "The fish is cured, not cooked. Buy farmed salmon, or salmon that's been frozen, and tell the fishmonger you're eating it raw. Anyone pregnant or with a weakened immune system should skip it. The gin in the herb cure isn't cooked off, so bear that in mind for kids."
  },
  {
    id: "turkey", day: "xmas", course: "Main", name: "Roast turkey with streaky bacon", serves: "12, with about 1.2kg left for the pie",
    when: "5 hr 15 min in the oven, then up to 2 hours' rest.",
    src: ["Jamie Oliver: cooking the turkey", "https://www.jamieoliver.com/recipes/turkey/cooking-the-turkey/"],
    src2: ["Food Standards Agency: turkey times", "https://www.food.gov.uk/science/microbiology/lets-talk-turkey"],
    note: "The time is the Food Standards Agency figure for birds over 6.5kg: 35 minutes per kg, so 9 × 35 = 315 minutes. If the label on your bird gives a time, use that. Weigh it again if you stuff it.",
    ing: [["", ["9kg turkey, giblets removed", "100g soft butter", "16 rashers smoked streaky bacon", "2 onions, thickly sliced", "2 carrots, halved lengthways", "2 sticks celery", "1 orange, halved (a zested one from the gravadlax)", "2 bay leaves, a few sprigs of thyme and rosemary", "Salt and pepper"]]],
    method: [
      "<b>Christmas Eve.</b> Check inside the cavity for ice. Rub the butter over the breast and legs, season well, and put the orange and herbs in the cavity. Sit it on the onion, carrot and celery in your biggest tin, cover and chill.",
      "<b>Christmas Day.</b> Take it out of the fridge an hour before cooking. Heat the oven to 180°C / 160°C fan / gas 4.",
      "Cover loosely with a double layer of foil and roast for 4 hr 15 min, basting every hour or two.",
      "Take the foil off and lay the bacon over the breast in a criss-cross. Roast for the last hour. Loosely re-cover if the bacon gets too dark.",
      "Check the thickest part of the thigh and breast: you want at least 70°C held for 2 minutes, clear juices and no pink meat.",
      "Lift onto a board or platter, cover with double foil and a clean tea towel, and rest. Keep the tin and juices for the gravy."
    ],
    warn: "If the turkey is frozen, it needs 10 to 12 hours per kg in the fridge. For 9kg that's four to four and a half days, so move it to the fridge on Saturday night or first thing Sunday 20 Dec."
  },
  {
    id: "gravy", day: "xmas", course: "Main", name: "Jamie's get-ahead gravy", serves: "2 litres",
    when: "Make this weekend and freeze. Move to the fridge on Wed 23 Dec.",
    src: ["Jamie Oliver: get-ahead gravy", "https://www.jamieoliver.com/recipes/chicken/get-ahead-gravy/"],
    note: "The original makes 1 litre, which is only about 80ml each for 12. This is double, with some kept back for Boxing Day. Use two trays so the wings brown.",
    ing: [["", ["20 chicken wings (about 2kg)", "4 onions", "4 carrots", "4 sticks celery", "4 rashers smoked streaky bacon", "4 bay leaves", "4 sprigs sage", "4 sprigs rosemary", "4 star anise", "Olive oil", "120ml sherry or port (optional)", "8 tbsp plain flour", "4 litres boiling water", "4 tbsp cranberry sauce, on the day"]]],
    method: [
      "Heat the oven to 180°C / 160°C fan / gas 4. Roughly chop the veg and bacon and split between two sturdy roasting trays with the herbs and star anise.",
      "Bash the wings with a rolling pin to crack the bones. Add to the trays with oil, salt and pepper. Roast for 1 hour, until golden and tender.",
      "Put the trays over a low heat on the hob. Mash everything hard and scrape up the sticky bits. The longer it fries, the darker the gravy. Add the sherry or port and let it bubble off.",
      "Stir in the flour, then add 2 litres of boiling water to each tray. Simmer for 30 minutes, until thickened.",
      "Push through a coarse sieve, season, cool and freeze. <b>Freeze 500ml separately</b> for Boxing Day.",
      "<b>Christmas Day.</b> Skim the fat from the turkey tin, pour in the gravy and bring to the boil, scraping the tin. Stir in the cranberry sauce, sieve into a pan and keep on the lowest heat. Top up with resting juices."
    ]
  },
  {
    id: "roasties", day: "xmas", course: "Main", name: "Goose fat roast potatoes", serves: "12",
    when: "Boil on Christmas Eve, roast for 75 min on the day.",
    src: ["Mary Berry: roast potatoes", "https://maryberry.co.uk/recipes/recipe/roast-potatoes"],
    ing: [["", ["3kg Maris Piper or King Edward potatoes", "150g goose fat", "Sea salt", "A few garlic cloves and thyme sprigs (optional)"]]],
    method: [
      "<b>Christmas Eve.</b> Peel and cut into large, even chunks. Start in cold salted water, bring to the boil and cook for 8 to 10 minutes, until the edges are soft.",
      "Drain, steam dry for 5 minutes, then shake to rough up the edges. Cool on a tray and chill.",
      "<b>Christmas Day.</b> Split the goose fat between two large trays and heat for 15 minutes at 220°C / 200°C fan / gas 7.",
      "Carefully add the potatoes, turn to coat and space them out. Roast for about 75 minutes, turning at 35 minutes. When they've shrunk, tip them into one tray for the last 15 minutes.",
      "Salt just before serving."
    ]
  },
  {
    id: "roots", day: "xmas", course: "Main", name: "Honey, mustard and thyme carrots and parsnips", serves: "12, plus 500g for the pie",
    when: "First roast on Christmas Eve, 20 min to glaze on the day.",
    src: ["delicious. magazine: sticky roast root veg", "https://www.deliciousmagazine.co.uk/recipes/sticky-roast-root-veg/"],
    note: "Yes to thyme. It works well with the honey.",
    ing: [["", ["1.5kg carrots", "1.2kg parsnips", "4 tbsp olive oil", "6 tbsp honey", "4 tbsp wholegrain mustard", "8 sprigs thyme, leaves picked"]]],
    method: [
      "<b>Christmas Eve.</b> Peel and quarter lengthways, cutting out any woody parsnip cores. Toss with the oil, salt and pepper on two trays.",
      "Roast at 200°C / 180°C fan / gas 6 for 30 minutes, until just tender. Cool. <b>Box up 500g for the Boxing Day pie</b>, then chill the rest.",
      "<b>Christmas Day.</b> Mix the honey, mustard and thyme, toss through the veg and roast at 220°C / 200°C fan / gas 7 for 20 minutes, until sticky and piping hot."
    ]
  },
  {
    id: "cauli", day: "xmas", course: "Main", name: "Cauliflower cheese", serves: "12 as a side",
    when: "Assemble on Christmas Eve, bake for 45 min on the day.",
    src: ["Tesco Real Food: how to make cauliflower cheese", "https://realfood.tesco.com/step-by-step/how-to-make-cauliflower-cheese.html"],
    ing: [["", ["2 large cauliflowers", "80g butter", "80g plain flour", "1 litre whole milk", "350g mature cheddar, grated", "2 tsp mustard", "Salt and pepper"]]],
    method: [
      "<b>Christmas Eve.</b> Cut into florets and steam or boil for 5 minutes, until just tender. Drain very well and leave to steam dry, or the sauce goes watery.",
      "Melt the butter, stir in the flour and cook for 2 minutes. Whisk in the milk gradually, then simmer for 5 minutes until thick.",
      "Off the heat, stir in the mustard and 250g of the cheese. Season.",
      "Mix with the cauliflower in a large ovenproof dish and top with the last 100g of cheese. Cool, cover and chill.",
      "<b>Christmas Day.</b> Bake at 220°C / 200°C fan / gas 7 for 45 minutes, with foil on for the first 20, until bubbling and hot in the middle."
    ]
  },
  {
    id: "pigs", day: "xmas", course: "Main", name: "Pigs in blankets", serves: "24, so 2 each",
    when: "Wrap on Christmas Eve, roast for 30 min on the day.",
    src: ["delicious. magazine: marmalade pigs in blankets", "https://www.deliciousmagazine.co.uk/recipes/marmalade-pigs-in-blankets/"],
    note: "Buying them instead? Flip the switch on the shopping list. It swaps the chipolatas for ready-made and takes off a pack of bacon.",
    ing: [["", ["24 pork chipolatas", "12 rashers smoked streaky bacon"]]],
    method: [
      "<b>Christmas Eve.</b> Run the back of a knife along each rasher to stretch it, then cut in half. Wrap half a rasher around each chipolata, join underneath, on a lined tray. Cover and chill.",
      "<b>Christmas Day.</b> Roast at 220°C / 200°C fan / gas 7 for 30 minutes, turning once, until the bacon is crisp and the sausages are cooked through.",
      "Shop-bought: follow the time on the pack. They go in the same oven slot."
    ]
  },
  {
    id: "sprouts", day: "xmas", course: "Main", name: "Sprouts with chestnuts and bacon", serves: "12",
    when: "Trim on Christmas Eve, 15 min on the hob on the day.",
    src: ["BBC Good Food: sprouts with bacon and chestnuts", "https://bbcgoodfoodme.com/recipes/buttered-sprouts-with-chestnuts-and-bacon"],
    ing: [["", ["1.2kg Brussels sprouts", "8 rashers smoked streaky bacon, sliced", "180g vac-packed cooked chestnuts", "40g butter"]]],
    method: [
      "<b>Christmas Eve.</b> Trim and halve the sprouts. Keep in a bag in the fridge.",
      "<b>Christmas Day.</b> Fry the bacon in a very large pan until crisp. Scoop out, leaving the fat.",
      "Add the sprouts cut-side down with half the butter and brown for 3 to 4 minutes. Add 100ml water, cover and steam for 5 minutes, until just tender.",
      "Take the lid off, crumble in the chestnuts, add the bacon and the rest of the butter, and toss until hot."
    ]
  },
  {
    id: "yorkies", day: "xmas", course: "Main", name: "Yorkshire puddings", serves: "24 small, so 2 each",
    when: "Bake on Christmas Eve, 5 min to crisp up on the day.",
    src: ["Kitchen Sanctuary: perfect Yorkshire puddings", "https://www.kitchensanctuary.com/perfect-yorkshire-puddings/"],
    note: "With one oven there's no shelf free for these during the last half hour, so they're baked the day before. If you've got a second oven, chill the batter overnight and bake them fresh 25 minutes before you serve.",
    ing: [["", ["280g plain flour", "8 eggs", "400ml milk", "½ tsp salt", "6 tbsp sunflower oil"]]],
    method: [
      "<b>Christmas Eve.</b> Whisk the flour, salt and eggs until smooth, then whisk in the milk. Rest for 30 minutes.",
      "Put about ¾ tsp oil in each hole of two 12-hole tins. Heat at 220°C / 200°C fan / gas 7 for 10 minutes, until the oil is shimmering.",
      "Pour in the batter quickly and bake for 20 to 25 minutes. Don't open the door before 20.",
      "Cool on a rack, then box up and chill.",
      "<b>Christmas Day.</b> Put straight onto a hot tray or the oven shelf at 220°C / 200°C fan for 5 minutes."
    ]
  },
  {
    id: "pudding", day: "xmas", course: "Dessert", name: "Bread and butter panettone pudding tart", serves: "12 to 14",
    when: "Assemble on Christmas Eve, bake while you eat the main.",
    src: ["Jamie Oliver: bonkers bread and butter panettone pudding tart", "https://www.jamieoliver.com/recipes/chocolate/bonkers-bread-butter-panettone-pudding-tart/"],
    note: "Jamie bakes it straight away for about 25 minutes. Yours goes in fridge-cold, so allow 30 to 35.",
    ing: [["", ["125g unsalted butter, plus 15g for the tin", "4 tbsp demerara sugar", "750g plain panettone", "1 vanilla pod", "300ml double cream", "300ml whole milk", "5 large eggs", "100g golden caster sugar", "60g dark chocolate (70%)", "60g bitter orange marmalade", "600ml double cream, or custard, to serve"]]],
    method: [
      "<b>Christmas Eve.</b> Butter a 28cm loose-bottomed tart tin and coat it with half the demerara. Slice about half the panettone and press it over the base and up the sides to make a shell.",
      "Simmer the split vanilla pod, cream, milk and butter gently for 5 minutes. Whisk the eggs and caster sugar for 2 minutes, then slowly whisk in the hot cream. Take out the pod.",
      "Pour a third of the custard into the shell and let it soak in. Tear up the rest of the panettone, dunk it in the custard and layer it in with bits of chocolate and blobs of marmalade.",
      "Pour over the remaining custard and scatter with the rest of the demerara. Cool, cover and chill on a tray in case it leaks.",
      "<b>Christmas Day.</b> Bake at 180°C / 160°C fan / gas 4 for 30 to 35 minutes, until set and golden. Rest for 10 minutes before taking it out of the tin."
    ]
  },
  {
    id: "pie", day: "boxing", course: "Main", name: "Leftover turkey, gammon and leek pie", serves: "15 to 17, counting 8 kids",
    when: "Make and bake on Boxing Day. Two large pies.",
    src: ["Hairy Bikers: creamy chicken, ham and leek pie", "https://www.bbc.co.uk/food/recipes/creamy_chicken_ham_and_03877"],
    note: "Based on the Hairy Bikers' filling at about three times the size, with a béchamel base, cooked leftovers instead of raw chicken, and puff pastry on top.",
    ing: [
      ["Filling", ["1.2kg leftover turkey, in chunks", "400g leftover gammon, in chunks", "500g roast carrots and parsnips (kept back on Christmas Eve)", "A few handfuls of leftover roasties and sprouts", "6 leeks, sliced", "4 garlic cloves, crushed"]],
      ["Béchamel", ["200g butter", "165g plain flour", "900ml whole milk", "600ml chicken stock", "150ml white wine", "200ml double cream", "1 tbsp mustard"]],
      ["Top", ["2 × 320g sheets ready-rolled puff pastry", "1 egg, beaten"]]
    ],
    method: [
      "Soften the leeks in the butter over a low heat for 10 minutes. Add the garlic for the last minute.",
      "Stir in the flour and cook for 2 minutes. Add the wine, then gradually stir in the stock and milk. Simmer for 5 minutes until thick, then add the cream and mustard. Season lightly, as the gammon is salty.",
      "Spread out in a wide dish and cool completely. A hot filling melts the pastry.",
      "Fold in the turkey, gammon and veg and split between two 2.5 to 3 litre pie dishes.",
      "Brush the rims with egg, lay on the pastry, trim, crimp and cut a couple of steam holes. Brush with egg and chill for 15 minutes.",
      "Bake at 200°C / 180°C fan / gas 6 for 45 to 50 minutes, swapping shelves halfway, until deep golden and steaming hot in the middle (75°C)."
    ],
    warn: "Get the leftover turkey into the fridge as soon as the main is cleared. Reheat leftovers once only, so leave out anything already reheated on Christmas Day, like the glazed carrots. That's why 500g is kept back."
  },
  {
    id: "cabbage", day: "boxing", course: "Side", name: "Slow-cooker red cabbage", serves: "15 to 17 as a side",
    when: "Make on Christmas Eve, reheat on Boxing Day.",
    src: ["Jamie Oliver: slow-cooker red cabbage", "https://www.jamieoliver.com/recipes/christmas/slow-cooker-red-cabbage"],
    note: "This is 1.5 times Jamie's recipe, which he tested in a 6.5 litre slow cooker. If yours is smaller, add the cabbage in two goes as it wilts. The pressure cooker timing is a general guide, not from his recipe.",
    ing: [["", ["1.5kg red cabbage", "2 red onions", "6 eating apples", "3 sprigs thyme", "3 tbsp golden caster sugar", "1½ tsp fennel seeds", "1½ tsp mixed spice", "2 clementines, zest and juice", "40g butter", "115ml red wine vinegar"]]],
    method: [
      "Finely slice the cabbage and onions. Peel, core and dice the apples. Chop the thyme leaves.",
      "Put everything in the slow cooker, season and mix well.",
      "<b>Slow cooker:</b> low for 4 to 5 hours, stirring once or twice, until tender. If there's lots of liquid, take the lid off for the last 30 minutes.",
      "<b>Pressure cooker:</b> add 100ml water and don't go over two-thirds full. High pressure for 5 minutes, then 10 minutes' natural release. Simmer with the lid off to reduce.",
      "Cool, cover and chill. On Boxing Day, reheat in a pan for 15 minutes until steaming."
    ]
  },
  {
    id: "mash", day: "boxing", course: "Side", name: "Make-ahead mash", serves: "15 to 17 as a side",
    when: "Make on Christmas Eve, reheat on Boxing Day.",
    ing: [["", ["3kg Maris Piper potatoes", "150g butter", "250ml whole milk", "Salt and pepper"]]],
    method: [
      "<b>Christmas Eve.</b> Peel and cut into even chunks. Start in cold salted water and simmer for 15 to 20 minutes, until completely soft.",
      "Drain and steam dry for 5 minutes. Mash with the butter and 200ml hot milk and season well. Make it a bit looser than you'd like, as it firms up overnight.",
      "Spread in a wide dish to cool quickly, then cover and chill.",
      "<b>Boxing Day.</b> Reheat in a pan or the microwave with the last 50ml milk, stirring often, until steaming all the way through."
    ]
  }
];

// uses: amount per recipe, added up to give the total. pack: what one pack holds, so the number of packs is worked out.
const SHOPPING = [
  { shop: "Shop 1: this weekend (19 to 20 Dec)", sub: "Everything for the gravy, plus things that keep.", groups: [
    ["Meat", [
      { id: "turkey", n: "Turkey", uses: { turkey: 9 }, u: "kg", note: "Frozen: get it by Saturday and start thawing. Fresh: collect 23 or 24 Dec." },
      { id: "wings", n: "Chicken wings", uses: { gravy: 20 }, u: "", note: "About 2kg" },
      { id: "bacon", n: "Smoked streaky bacon", uses: { turkey: 16, pigs: 12, sprouts: 8, gravy: 4 }, u: " rashers", pack: 12, pn: "pack", ps: "of 12", note: "Check the use-by is after 25 Dec, or freeze" }
    ]],
    ["Veg and herbs that keep", [
      { id: "onions", n: "Brown onions", uses: { gravy: 4, turkey: 2 }, u: "" },
      { id: "carrots", n: "Carrots", uses: { roots: 1500, gravy: 400, turkey: 200 }, u: "g", note: "1.5kg to roast, plus 6 medium" },
      { id: "celery", n: "Celery", uses: { gravy: 4, turkey: 2 }, u: " sticks", pack: 7, pn: "head", ps: "" },
      { id: "bay", n: "Fresh bay leaves", uses: { gravy: 4, turkey: 2 }, u: "" },
      { id: "rosemary", n: "Rosemary", uses: { gravy: 4, turkey: 2 }, u: " sprigs" },
      { id: "sage", n: "Sage", uses: { gravy: 4 }, u: " sprigs" }
    ]],
    ["Baking", [
      { id: "panettone", n: "Plain panettone", uses: { pudding: 750 }, u: "g" },
      { id: "flour", n: "Plain flour", uses: { yorkies: 280, pie: 165, gravy: 100, cauli: 80 }, u: "g", pack: 1500, pn: "bag", ps: "of 1.5kg" },
      { id: "caster", n: "Golden caster sugar", uses: { pudding: 100, cabbage: 45 }, u: "g", pack: 500, pn: "bag", ps: "of 500g" },
      { id: "demerara", n: "Demerara sugar", uses: { pudding: 60, gravadlax: 45 }, u: "g", pack: 500, pn: "bag", ps: "of 500g" },
      { id: "choc", n: "Dark chocolate (70%)", uses: { pudding: 60 }, u: "g", pack: 100, pn: "bar", ps: "of 100g" },
      { id: "vanilla", n: "Vanilla pod", uses: { pudding: 1 }, u: "" }
    ]],
    ["Spices and cupboard", [
      { id: "staranise", n: "Star anise", uses: { gravy: 4 }, u: "" },
      { id: "juniper", n: "Juniper berries", uses: { gravadlax: 3 }, u: "" },
      { id: "fennel", n: "Fennel seeds", uses: { cabbage: 1.5 }, u: " tsp" },
      { id: "mixedspice", n: "Mixed spice", uses: { cabbage: 1.5 }, u: " tsp" },
      { id: "rocksalt", n: "Rock salt", uses: { gravadlax: 9 }, u: " tbsp", note: "About 160g" },
      { id: "seasoning", n: "Sea salt and black pepper", free: "Check you've got plenty" },
      { id: "marmalade", n: "Bitter orange marmalade", uses: { pudding: 60 }, u: "g", pack: 340, pn: "jar", ps: "" },
      { id: "cranberry", n: "Cranberry sauce", uses: { gravy: 4 }, u: " tbsp", pack: 12, pn: "jar", ps: "", note: "The rest is for the table" },
      { id: "chestnuts", n: "Vac-packed cooked chestnuts", uses: { sprouts: 180 }, u: "g", pack: 180, pn: "pack", ps: "of 180g" },
      { id: "rwv", n: "Red wine vinegar", uses: { cabbage: 115 }, u: "ml", pack: 250, pn: "bottle", ps: "" },
      { id: "stock", n: "Chicken stock cubes or pots", uses: { pie: 2 }, u: "", note: "For 600ml" },
      { id: "oliveoil", n: "Olive oil", free: "About 100ml, for the gravy and root veg" },
      { id: "sunoil", n: "Sunflower oil", uses: { yorkies: 6 }, u: " tbsp" }
    ]],
    ["Drinks for cooking", [
      { id: "gin", n: "Gin", uses: { gravadlax: 150 }, u: "ml" },
      { id: "wine", n: "White wine", uses: { pie: 150 }, u: "ml" },
      { id: "sherry", n: "Sherry or port (optional)", uses: { gravy: 120 }, u: "ml" }
    ]],
    ["Kit to check", [
      { id: "k-tin", n: "Roasting tin big enough for a 9kg turkey", free: "Check it fits your oven" },
      { id: "k-therm", n: "Meat thermometer", free: "" },
      { id: "k-tart", n: "28cm loose-bottomed tart tin", free: "" },
      { id: "k-york", n: "Two 12-hole bun tins", free: "" },
      { id: "k-pie", n: "Two pie dishes, 2.5 to 3 litres each", free: "Up to about 33 × 22cm, to fit the pastry sheets" },
      { id: "k-foil", n: "Extra-wide foil, greaseproof paper, cling film", free: "" },
      { id: "k-tubs", n: "Tubs or bags for the gravy and leftovers", free: "" }
    ]]
  ]},
  { shop: "Shop 2: Mon 21 or Tue 22 Dec", sub: "The fresh stuff. You need the salmon at home by first thing Wednesday.", groups: [
    ["Fish and meat", [
      { id: "salmon", n: "Side of salmon, skin on, pin-boned", uses: { gravadlax: 1.2 }, u: "kg", note: "Farmed or previously frozen, as it's eaten uncooked" },
      { id: "chipolatas", n: "Pork chipolatas", uses: { pigs: 24 }, u: "", pack: 12, pn: "pack", ps: "of 12", only: "make" },
      { id: "pigsbought", n: "Ready-made pigs in blankets", uses: { pigs: 24 }, u: "", only: "buy", note: "Pack sizes vary: aim for 24 or more" }
    ]],
    ["Veg", [
      { id: "potatoes", n: "Maris Piper potatoes", uses: { roasties: 3, mash: 3 }, u: "kg" },
      { id: "parsnips", n: "Parsnips", uses: { roots: 1200 }, u: "g" },
      { id: "caulis", n: "Large cauliflowers", uses: { cauli: 2 }, u: "" },
      { id: "sprouts", n: "Brussels sprouts", uses: { sprouts: 1200 }, u: "g" },
      { id: "leeks", n: "Leeks", uses: { pie: 6 }, u: "" },
      { id: "redcab", n: "Red cabbage", uses: { cabbage: 1500 }, u: "g", note: "2 small or 1 very large" },
      { id: "redonion", n: "Red onions", uses: { cabbage: 2 }, u: "" },
      { id: "beetroot", n: "Large raw beetroots", uses: { gravadlax: 3 }, u: "", note: "Raw, not vac-packed cooked" },
      { id: "horseradish", n: "Fresh horseradish root", uses: { gravadlax: 6 }, u: " tbsp grated", note: "1 root, about 100g. Order ahead if you can: shops run out" },
      { id: "watercress", n: "Watercress", uses: { gravadlax: 160 }, u: "g", pack: 80, pn: "bag", ps: "of 80g" },
      { id: "garlic", n: "Garlic", uses: { pie: 4 }, u: " cloves", pack: 10, pn: "bulb", ps: "" }
    ]],
    ["Fruit and soft herbs", [
      { id: "lemons", n: "Lemons", uses: { gravadlax: 4 }, u: "", note: "3 for zest, plus 1 for wedges" },
      { id: "oranges", n: "Oranges", uses: { gravadlax: 2 }, u: "", note: "One then goes inside the turkey" },
      { id: "clementines", n: "Clementines", uses: { cabbage: 2 }, u: "" },
      { id: "apples", n: "Eating apples", uses: { cabbage: 6 }, u: "" },
      { id: "dill", n: "Dill", uses: { gravadlax: 2 }, u: " small bunches" },
      { id: "tarragon", n: "Tarragon", uses: { gravadlax: 2 }, u: " small bunches" },
      { id: "thyme", n: "Thyme", uses: { roots: 8, cabbage: 3, turkey: 3 }, u: " sprigs", pack: 10, pn: "pack", ps: "" }
    ]],
    ["Dairy, eggs and chilled", [
      { id: "butter", n: "Butter", uses: { pie: 200, mash: 150, pudding: 140, turkey: 100, gravadlax: 100, cauli: 80, sprouts: 40, cabbage: 40 }, u: "g", pack: 250, pn: "block", ps: "of 250g", note: "Make one or two unsalted, for the pudding" },
      { id: "milk", n: "Whole milk", uses: { cauli: 1000, pie: 900, yorkies: 400, pudding: 300, mash: 250 }, u: "ml", note: "One 4-pint and one 2-pint bottle" },
      { id: "cream", n: "Double cream", uses: { pudding: 900, pie: 200 }, u: "ml", pack: 600, pn: "pot", ps: "of 600ml", note: "Includes 600ml for pouring on the pudding" },
      { id: "cheddar", n: "Mature cheddar", uses: { cauli: 350 }, u: "g" },
      { id: "eggs", n: "Large eggs", uses: { yorkies: 8, pudding: 5, pie: 1 }, u: "", pack: 15, pn: "box", ps: "of 15" },
      { id: "puff", n: "Ready-rolled puff pastry, 320g sheets", uses: { pie: 2 }, u: "" }
    ]],
    ["Bakery", [
      { id: "bread", n: "Brown bread", uses: { gravadlax: 2 }, u: " loaves", note: "Buy close to the day, or freeze" }
    ]]
  ]},
  { shop: "Already in: check you have enough", sub: "Tick once you've looked.", groups: [
    ["At home", [
      { id: "goosefat", n: "Goose fat", uses: { roasties: 150 }, u: "g" },
      { id: "honey", n: "Honey", uses: { roots: 6 }, u: " tbsp" },
      { id: "mustard", n: "Mustard", free: "4 tbsp wholegrain for the carrots, 1 tbsp for the pie, 2 tsp for the cauliflower" },
      { id: "gammon", n: "Leftover gammon", uses: { pie: 400 }, u: "g" }
    ]]
  ]}
];

const PREP = [
  { id: "d19", day: "Sat 19 to Sun 20 Dec", title: "Gravy and turkey", steps: [
    ["Any time", "Do shop 1", "shopping"],
    ["2½ hours", "Make the gravy, cool it and freeze it. Freeze 500ml separately for Boxing Day.", "gravy"],
    ["Sat night", "Frozen turkey: move it to the bottom of the fridge on a deep tray, by first thing Sunday at the latest. A 9kg bird takes up to 4½ days.", "turkey"]
  ]},
  { id: "d21", day: "Mon 21 to Tue 22 Dec", title: "Fresh shop", steps: [
    ["Any time", "Do shop 2", "shopping"],
    ["Any time", "Clear as much fridge space as you can. Drinks can live outside."]
  ]},
  { id: "d23", day: "Wed 23 Dec", title: "Start the salmon", steps: [
    ["10:00", "Beetroot cure on the salmon. This is the latest day you can start.", "gravadlax"],
    ["Evening", "Move the gravy from the freezer to the fridge. Leave the Boxing Day tub until Christmas Day.", "gravy"],
    ["Evening", "Collect the turkey if it's fresh", "turkey"]
  ]},
  { id: "d24", day: "Thu 24 Dec", title: "Christmas Eve prep", intro: "About seven hours with gaps. Cool things quickly and get each one in the fridge within two hours.", steps: [
    ["10:00", "Rinse the salmon and put the herb cure on", "gravadlax"],
    ["10:30", "Red cabbage into the slow cooker on low. Ready around 15:00.", "cabbage"],
    ["11:00", "Peel 6kg of potatoes, the carrots and the parsnips. Trim and halve the sprouts."],
    ["12:00", "Boil 3kg of potatoes for roasting, 8 to 10 min. Rough up, cool and chill.", "roasties"],
    ["12:30", "Boil the other 3kg and make the mash. Cool and chill.", "mash"],
    ["13:15", "Roast the carrots and parsnips for 30 min at 200°C / 180°C fan. Box up 500g for the pie.", "roots"],
    ["14:00", "Make and assemble the cauliflower cheese. Cool and chill.", "cauli"],
    ["14:45", "Make the Yorkshire batter and rest it for 30 min", "yorkies"],
    ["15:00", "Red cabbage: check it's tender, cool and chill", "cabbage"],
    ["15:15", "Heat the tins for 10 min, then bake the Yorkshires for 20 to 25 min at 220°C / 200°C fan. Cool and box up.", "yorkies"],
    ["16:00", "Assemble the panettone pudding. Cool and chill.", "pudding"],
    ["16:45", "Wrap the pigs in blankets", "pigs", "make"],
    ["17:15", "Check the turkey has no ice inside. Butter it, season it, sit it on its veg in the tin and put it back in the fridge.", "turkey"],
    ["17:30", "Get out serving dishes and label them. Check the gravy has thawed."]
  ]}
];

// Minutes relative to serving the main course
const XMAS = [
  [-495, "Turkey out of the fridge", "turkey"],
  [-460, "Oven on: 180°C / 160°C fan"],
  [-435, "Turkey in, covered with foil. 5 hr 15 min from here.", "turkey"],
  [-300, "Baste the turkey", "turkey"],
  [-180, "Foil off, baste, lay 16 rashers of bacon over the top", "turkey"],
  [-165, "Start checking the temperature now and then. Big birds can finish early.", "turkey"],
  [-150, "Potatoes, carrots, cauliflower cheese and pigs out of the fridge"],
  [-120, "Turkey should be done: 70°C for 2 minutes and clear juices. Lift out, cover with double foil and a tea towel, and rest. You've 10 minutes' slack here if it needs longer.", "turkey"],
  [-110, "Oven up to 220°C / 200°C fan. Two trays of goose fat in to heat.", "roasties"],
  [-95, "Potatoes in, top and middle shelves. Cauliflower cheese on the bottom, foil on.", "roasties"],
  [-85, "Finish the gravy in the turkey tin, sieve it and keep on the lowest heat", "gravy"],
  [-75, "Foil off the cauliflower cheese", "cauli"],
  [-70, "Slice the salmon, butter the bread, plate the starters", "gravadlax"],
  [-60, "Turn the potatoes", "roasties"],
  [-50, "Cauliflower cheese out, wrap in foil. Pigs in blankets in on the bottom.", "pigs"],
  [-45, "Sit down for the starter", "gravadlax", "serve"],
  [-20, "Pigs out, under foil. Potatoes into one tray on the top shelf. Glazed carrots and parsnips in below. Start the sprouts. Pudding out of the fridge.", "roots"],
  [-15, "Carve the turkey", "turkey"],
  [-5, "Potatoes into a dish. Yorkshires onto the top shelf for 5 min.", "yorkies"],
  [0, "Serve the main", null, "serve"],
  [5, "Oven down to 180°C / 160°C fan"],
  [20, "Pudding in for 30 to 35 min", "pudding"],
  [35, "Main cleared: strip the turkey and get it in the fridge. Put 1.2kg aside for the pie, and move the last tub of gravy from freezer to fridge.", "pie"],
  [55, "Pudding out, rest for 10 min", "pudding"],
  [65, "Serve pudding", "pudding", "serve"]
];

// Minutes relative to serving on Boxing Day
const BOXING = [
  [-210, "Make the leek béchamel and spread it out to cool", "pie"],
  [-120, "Fold in the turkey, gammon and veg. Fill two dishes, add the pastry lids, glaze and chill.", "pie"],
  [-85, "Oven on: 200°C / 180°C fan"],
  [-65, "Pies in. Swap shelves after 25 min.", "pie"],
  [-30, "Mash on to reheat with a splash of milk, stirring often", "mash"],
  [-25, "Red cabbage on to reheat", "cabbage"],
  [-15, "Pies out to rest. Check they're steaming hot in the middle.", "pie"],
  [-10, "Boil the leftover gravy", "gravy"],
  [0, "Serve", null, "serve"]
];

// What's on each oven shelf on Christmas Day: [from, to, label, tone]
const OVEN = { from: -120, to: 60, temps: [[-110, 5, "220°C / 200°C fan"], [5, 55, "180°C / 160°C fan"]], shelves: [
  ["Top", [[-110, -95, "Fat", "c"], [-95, -5, "Roast potatoes", "a"], [-5, 0, "Yorkies", "d"]]],
  ["Middle", [[-110, -95, "Fat", "c"], [-95, -20, "Roast potatoes", "a"], [-20, 0, "Carrots", "b"], [20, 55, "Pudding", "d"]]],
  ["Bottom", [[-95, -50, "Cauliflower", "d"], [-50, -20, "Pigs", "c"], [-20, 0, "Carrots", "b"]]]
]};
