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
      ["Herb cure", ["2 small bunches dill, finely chopped", "2 small bunches tarragon, leaves finely chopped", "Zest of 1 lemon", "Juice of ½ lemon"]],
      ["To serve", ["2 loaves brown bread", "100g butter", "160g watercress", "Lemon wedges", "Jarred horseradish sauce, loosened with a spoonful of crème fraîche or soured cream (optional)"]]
    ],
    method: [
      "<b>Wed 23, morning.</b> Blitz the beetroot, citrus zest and juniper to a paste. Stir in the salt and sugar, then the gin.",
      "Sit the salmon skin-side down on a tray with a lip. Cover all the flesh with the paste, wrap in greaseproof and then cling film, and chill for 24 hours. Keep the zested lemons and oranges: you'll use them for wedges and in the turkey.",
      "<b>Thu 24, same time.</b> Unwrap and rinse off the beetroot over a tray with about 150ml cold water, a little at a time. Pat dry.",
      "Mix the herbs with the lemon zest and juice. Pack it over the flesh, wrap again on a clean tray and chill for another 24 hours.",
      "<b>Christmas Day.</b> Slice thinly at an angle, leaving the skin behind. Serve with buttered bread, watercress, lemon and a bowl of horseradish sauce."
    ],
    warn: "The fish is cured, not cooked. Buy farmed salmon, or salmon that's been frozen, and tell the fishmonger you're eating it raw. Anyone pregnant or with a weakened immune system should skip it. The gin in the first cure is rinsed off before the herbs go on."
  },
  {
    id: "turkey", day: "xmas", course: "Main", name: "Roast turkey with streaky bacon", serves: "12, with about 1.2kg left for the pie",
    when: "5 hr 30 min in the bottom oven, then about 1 hr 15 min resting.",
    src: ["Jamie Oliver: cooking the turkey", "https://www.jamieoliver.com/recipes/turkey/cooking-the-turkey/"],
    src2: ["Food Standards Agency: turkey times", "https://www.food.gov.uk/science/microbiology/lets-talk-turkey"],
    note: "The time is the Food Standards Agency figure for birds over 6.5kg: 35 minutes per kg, so 9 × 35 = 315 minutes. The plan adds 15 minutes because it goes in nearly fridge-cold. If the label on your bird gives a time, use that. The stuffing is cooked separately, so it doesn't change the time.",
    ing: [["", ["9kg turkey, giblets removed", "100g soft butter", "16 rashers smoked streaky bacon", "2 onions, thickly sliced", "2 carrots, halved lengthways", "2 sticks celery", "1 orange, halved (a zested one from the gravadlax)", "2 bay leaves, a few sprigs of thyme and rosemary", "Salt and pepper"]]],
    method: [
      "<b>Christmas Eve.</b> Take out the giblets if they're in the cavity. Rub the butter over the breast and legs, season well, and put the orange and herbs in the cavity. Sit it on the onion, carrot and celery in your biggest tin, cover and chill.",
      "<b>Christmas Day.</b> Heat the oven to 180°C / 160°C fan / gas 4 and take the turkey out of the fridge while it warms up, about 30 minutes.",
      "Cover loosely with a double layer of foil and roast for 4 hr 30 min, basting every hour or two.",
      "Take the foil off and lay the bacon over the breast in a criss-cross. Roast for the last hour. Loosely re-cover if the bacon gets too dark.",
      "Check the thickest part of the thigh and breast: you want at least 70°C held for 2 minutes, clear juices and no pink meat.",
      "Lift onto a board or platter, cover with double foil and a clean tea towel, and rest. Keep the tin and juices for the gravy."
    ],
    warn: "It's arriving fresh on Christmas Eve, so there's no thawing. Put it straight in the bottom of the fridge, in a tray and away from ready-to-eat food. Check the weight on the label: if it isn't 9kg, the cooking time is 35 minutes per kg, plus 15 minutes for going in cold."
  },
  {
    id: "gravy", day: "xmas", course: "Main", name: "Jamie's get-ahead gravy", serves: "2 litres",
    when: "Make this weekend and freeze. Move to the fridge on Wed 23 Dec.",
    src: ["Jamie Oliver: get-ahead gravy", "https://www.jamieoliver.com/recipes/chicken/get-ahead-gravy/"],
    note: "The original makes 1 litre, which is only about 80ml each for 12. This is double, with some kept back for Boxing Day. Use two trays so the wings brown.",
    ing: [["", ["20 chicken wings (about 2kg)", "4 onions", "4 carrots", "4 sticks celery", "4 rashers smoked streaky bacon", "4 bay leaves", "4 sprigs sage", "4 sprigs rosemary", "4 star anise", "Olive oil", "120ml sherry or port (optional)", "8 tbsp plain flour", "4 litres boiling water", "4 tbsp cranberry sauce, on the day"]]],
    method: [
      "Heat the oven to 180°C / 160°C fan / gas 4. Roughly chop the veg and bacon and split between two sturdy roasting trays with the herbs and star anise.",
      "Bash the wings with a rolling pin to crack the bones. Add to the trays with oil, salt and pepper. Roast for 1 hour, both trays in the bottom oven, until golden and tender.",
      "Put the trays over a low heat on the hob. Mash everything hard and scrape up the sticky bits. The longer it fries, the darker the gravy. Add the sherry or port and let it bubble off.",
      "Stir in the flour, then add 2 litres of boiling water to each tray. Simmer for 30 minutes, until thickened.",
      "Push through a coarse sieve, season, cool and freeze. <b>Freeze 500ml separately</b> for Boxing Day.",
      "<b>Christmas Day.</b> Skim the fat from the turkey tin, pour in the gravy and bring to the boil, scraping the tin. Stir in the cranberry sauce, sieve and pour into the Instant Pot on Keep Warm, lid on. Top up with resting juices."
    ]
  },
  {
    id: "roasties", day: "xmas", course: "Main", name: "Goose fat roast potatoes", serves: "12",
    when: "Boil on Christmas Eve, 75 min in the top oven on the day.",
    src: ["Mary Berry: roast potatoes", "https://maryberry.co.uk/recipes/recipe/roast-potatoes"],
    ing: [["", ["3kg Maris Piper or King Edward potatoes", "150g goose fat", "Sea salt", "A few garlic cloves and thyme sprigs (optional)"]]],
    method: [
      "<b>Christmas Eve.</b> Peel and cut into large, even chunks. Start in cold salted water, bring to the boil and cook for 8 to 10 minutes, until the edges are soft.",
      "Drain, steam dry for 5 minutes, then shake to rough up the edges. Cool on a tray and chill.",
      "<b>Christmas Day.</b> Split the goose fat between the two shallow trays and heat in the <b>top oven</b> for 15 minutes at 220°C / 200°C fan / gas 7.",
      "Carefully add the potatoes, turn to coat and space them out. Roast for about 75 minutes. Turn them and swap the trays over at 30 minutes.",
      "Salt and take straight to the table. Keep them out of the hostess, as the steam makes them soft."
    ]
  },
  {
    id: "roots", day: "xmas", course: "Main", name: "Honey, mustard and thyme carrots and parsnips", serves: "12, plus 500g for the pie",
    when: "Part-roast on Christmas Eve, 35 min in the bottom oven on the day.",
    src: ["Taming Twins: make-ahead honey roasted carrots and parsnips", "https://www.tamingtwins.com/honey-roasted-carrots-and-parsnips/"],
    note: "Yes to thyme. It works well with the honey.",
    ing: [["", ["1.5kg carrots", "1.2kg parsnips", "4 tbsp olive oil", "6 tbsp honey", "4 tbsp wholegrain mustard", "8 sprigs thyme, leaves picked"]]],
    method: [
      "<b>Christmas Eve.</b> Peel and quarter lengthways, cutting out any woody parsnip cores. Toss with the oil, salt and pepper on two trays.",
      "Roast at 200°C / 180°C fan / gas 6 for 20 minutes, until starting to soften. Cool. <b>Box up 500g for the Boxing Day pie</b>, then chill the rest.",
      "<b>Christmas Day.</b> Mix the honey, mustard and thyme, toss through the veg on one large tray and roast in the <b>bottom oven</b> at 220°C / 200°C fan / gas 7 for 35 minutes, until sticky and piping hot. Cover with foil if they catch. Keep in the hostess."
    ]
  },
  {
    id: "cauli", day: "xmas", course: "Main", name: "Cauliflower cheese", serves: "12 as a side",
    note: "The sauce sets firm in the fridge, then loosens as it bakes, so assemble it the day before and don't worry. If you'd rather keep the sauce separate, warm it gently with a splash of milk, whisking, then pour it over and bake straight away.",
    when: "Sauce on Wed 23, assemble on Christmas Eve, bake for 45 min on the day.",
    src: ["Tesco Real Food: how to make cauliflower cheese", "https://realfood.tesco.com/step-by-step/how-to-make-cauliflower-cheese.html"],
    ing: [["", ["2 large cauliflowers", "80g butter", "80g plain flour", "1 litre whole milk", "350g mature cheddar, grated", "2 tsp mustard", "Salt and pepper"]]],
    method: [
      "<b>Christmas Eve.</b> Cut into florets and steam or boil for 5 minutes, until just tender. Drain very well and leave to steam dry, or the sauce goes watery.",
      "Melt the butter, stir in the flour and cook for 2 minutes. Whisk in the milk gradually, then simmer for 5 minutes until thick.",
      "Off the heat, stir in the mustard and 250g of the cheese. Season.",
      "Mix with the cauliflower in a large ovenproof dish and top with the last 100g of cheese. Cool, cover and chill.",
      "<b>Christmas Day.</b> Bake in the <b>bottom oven</b> at 220°C / 200°C fan / gas 7 for 45 minutes, with foil on for the first 15, until bubbling and hot in the middle. Straight to the table, as it doesn't keep well in the hostess."
    ]
  },
  {
    id: "pigs", day: "xmas", course: "Main", name: "Pigs in blankets", serves: "24, so 2 each",
    when: "Wrap on Christmas Eve, 15 min in the air fryer on the day.",
    src: ["delicious. magazine: marmalade pigs in blankets", "https://www.deliciousmagazine.co.uk/recipes/marmalade-pigs-in-blankets/"],
    note: "Buying them instead? Flip the switch on the shopping list. It swaps the chipolatas for ready-made and takes off a pack of bacon.",
    ing: [["", ["24 pork chipolatas", "12 rashers smoked streaky bacon"]]],
    method: [
      "<b>Christmas Eve.</b> Run the back of a knife along each rasher to stretch it, then cut in half. Wrap half a rasher around each chipolata, join underneath, on a lined tray. Cover and chill.",
      "<b>Christmas Day.</b> Put 12 in each air fryer drawer in a single layer. Cook at 180°C for 15 minutes, until the bacon is crisp and the sausages are cooked through (75°C). Give them a few more minutes if they need it.",
      "Shop-bought: follow the air fryer time on the pack."
    ]
  },
  {
    id: "stuffing", day: "xmas", course: "Main", name: "Sage and onion sausagemeat stuffing", serves: "24 balls, so 2 each",
    when: "Make on Christmas Eve, 35 min in the bottom oven on the day.",
    src: ["delicious. magazine: sausage, sage, prune and onion stuffing", "https://deliciousmagazine.co.uk/recipes/sausage-sage-prune-and-onion-stuffing/"],
    note: "Based on this recipe, doubled and kept to plain sage and onion.",
    ing: [["", ["800g pork sausagemeat", "2 onions, finely chopped", "40g butter", "200g fresh breadcrumbs", "6 sprigs sage, leaves finely chopped", "1 egg, beaten", "Salt and pepper"]]],
    method: [
      "<b>Christmas Eve.</b> Soften the onions in the butter for 10 minutes. Stir in the sage and cool completely.",
      "Mix with the sausagemeat, breadcrumbs and egg. Season lightly, as sausagemeat is already salty.",
      "Roll into 24 balls of about 50g, space out on a lined tray, cover and chill.",
      "<b>Christmas Day.</b> Roast in the <b>bottom oven</b> at 220°C / 200°C fan / gas 7 for 30 to 35 minutes, until golden and 75°C in the middle. Keep in the hostess."
    ],
    warn: "Cook this on its own tray, not inside the turkey. A stuffed bird takes longer to cook through, and the timings here are for an empty one."
  },
  {
    id: "sprouts", day: "xmas", course: "Main", name: "Sprouts with chestnuts and bacon", serves: "12",
    when: "Trim on Christmas Eve, finish on the hob on the day.",
    src: ["BBC Good Food: sprouts with bacon and chestnuts", "https://bbcgoodfoodme.com/recipes/buttered-sprouts-with-chestnuts-and-bacon"],
    ing: [["", ["1.2kg Brussels sprouts", "8 rashers smoked streaky bacon, sliced", "180g vac-packed cooked chestnuts", "40g butter"]]],
    method: [
      "<b>Christmas Eve.</b> Trim and halve the sprouts. Keep dry in a sealed bag or tub in the fridge, not in water.",
      "<b>Christmas Day.</b> Fry the bacon in a very large pan until crisp. Scoop out, leaving the fat.",
      "Add the sprouts cut-side down with half the butter and brown for 3 to 4 minutes. Take off the heat until the starter is finished.",
      "Back on a high heat, add 100ml water, cover and steam for 5 minutes until just tender. Take the lid off, crumble in the chestnuts, add the bacon and the rest of the butter, and toss until hot."
    ]
  },
  {
    id: "yorkies", day: "xmas", course: "Main", name: "Yorkshire puddings", serves: "24 small, so 2 each",
    when: "Batter on Christmas Eve, baked fresh on the day.",
    src: ["Kitchen Sanctuary: perfect Yorkshire puddings", "https://www.kitchensanctuary.com/perfect-yorkshire-puddings/"],
    ing: [["", ["280g plain flour", "8 eggs", "400ml milk", "½ tsp salt", "6 tbsp sunflower oil"]]],
    method: [
      "<b>Christmas Eve.</b> Whisk the flour, salt and eggs until smooth, then whisk in the milk. Cover and chill overnight.",
      "<b>Christmas Day.</b> Take the batter out of the fridge 25 minutes before you need it and whisk it. Put about ¾ tsp oil in each hole of two 12-hole tins and heat in the <b>bottom oven</b> at 220°C / 200°C fan / gas 7 for 10 minutes, until shimmering.",
      "Pour in the batter quickly and bake for 20 to 25 minutes. Don't open the door before 20.",
      "Cool on a wire rack, uncovered, until you serve. The cauliflower cheese is still using the oven."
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
      "<b>Christmas Day.</b> Bake in the <b>bottom oven</b> at 180°C / 160°C fan / gas 4 for 30 to 35 minutes, until set and golden. Rest for 10 minutes before taking it out of the tin."
    ]
  },
  {
    id: "pie", day: "boxing", course: "Main", name: "Leftover turkey, gammon and leek pie", serves: "15 to 17, counting 8 kids",
    when: "Béchamel on Wed 23 and frozen. Fill and bake on Boxing Day. Two large pies.",
    src: ["Hairy Bikers: creamy chicken, ham and leek pie", "https://www.bbc.co.uk/food/recipes/creamy_chicken_ham_and_03877"],
    note: "Based on the Hairy Bikers' filling at about three times the size, with a béchamel base, cooked leftovers instead of raw chicken, and puff pastry on top. The leek béchamel is made on Wed 23 and frozen, then thawed in the fridge on Christmas night. On Boxing Day, beat it cold with a splash of milk to loosen it. Don't warm it, as it needs to be cold under the pastry.",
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
      "Bake in the <b>bottom oven</b> at 200°C / 180°C fan / gas 6 for 45 to 50 minutes, swapping shelves halfway, until deep golden and steaming hot in the middle (75°C)."
    ],
    warn: "Get the leftover turkey into the fridge as soon as the main is cleared. Reheat leftovers once only, so leave out anything already reheated on Christmas Day, like the glazed carrots. That's why 500g is kept back."
  },
  {
    id: "cabbage", day: "boxing", course: "Side", name: "Red cabbage in the Instant Pot", serves: "15 to 17 as a small side",
    when: "Make on Wed 23 and freeze. Thaw in the fridge on Christmas night, reheat on Boxing Day.",
    src: ["Jamie Oliver: slow-cooker red cabbage", "https://www.jamieoliver.com/recipes/christmas/slow-cooker-red-cabbage"],
    note: "These are Jamie's quantities for 1kg of cabbage, with an orange instead of clementines. It's a smallish side for 17, but goes further with the mash and gravy. The Instant Pot timing is a general guide, not from his recipe.",
    ing: [["", ["1kg red cabbage", "1 large red onion", "4 eating apples", "2 sprigs thyme", "2 tbsp golden caster sugar", "1 tsp fennel seeds", "1 tsp mixed spice", "1 orange, zest and juice", "25g butter", "75ml red wine vinegar"]]],
    method: [
      "Pull off any tatty outer leaves. Cut the cabbage into wedges, cut out the core and slice finely. Peel and finely slice the onion. Peel, core and dice the apples. Chop the thyme leaves. Zest and juice the orange.",
      "Press <b>Sauté</b>, set to <b>Normal</b> (Medium), and heat for 2 minutes. Melt the butter and add the onion and half the cabbage. Stir for 3 minutes, then add the rest a handful at a time as it wilts, about 6 minutes in all. Press <b>Cancel</b>.",
      "Add the apples, thyme, sugar, fennel seeds, mixed spice, orange zest and juice, vinegar and 100ml water. Season. Stir and scrape the bottom clean, so you don't get a Burn warning. Keep it below the PC MAX (two-thirds) line.",
      "Lid on, valve to <b>Sealing</b>. <b>Pressure Cook</b> (Manual) on <b>High</b> for <b>5 minutes</b>. It takes 10 to 15 minutes to come up to pressure first.",
      "When it beeps, leave it for <b>10 minutes' natural release</b>, then turn the valve to <b>Venting</b> with a long spoon. Open the lid once the float valve drops.",
      "Press <b>Sauté</b>, set to <b>More</b> (High), and bubble with the lid off for 5 to 10 minutes, stirring, until most of the liquid has gone. Press <b>Cancel</b>. Taste and add a pinch of sugar or a splash of vinegar to balance it.",
      "<b>If it shows Burn:</b> press Cancel, release the pressure, stir and scrape the bottom, add 100ml water and start the pressure cook again.",
      "<b>Slow cooker instead:</b> skip the water and cook on low for 4 to 5 hours, until tender.",
      "Cool quickly, then freeze within two hours. Thaw in the fridge on Christmas night. On Boxing Day, reheat on <b>Sauté</b> (Normal) with a splash of water for 10 to 15 minutes, stirring, until steaming hot. Keep in the hostess."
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
      "<b>Boxing Day.</b> Reheat in the microwave in two batches with the last 50ml milk, stirring every 2 minutes, until steaming all the way through. Keep in the hostess."
    ]
  }
];

// uses: amount per recipe, added up to give the total. pack: what one pack holds, so the number of packs is worked out.
const SHOPPING = [
  { shop: "Shopping", sub: "Everything you need to buy, by aisle.", groups: [
    ["Meat and fish", [
      {"id":"wings","n":"Chicken wings","uses":{"gravy":20},"u":"","note":"About 2kg"},
      {"id":"bacon","n":"Smoked streaky bacon","uses":{"turkey":16,"pigs":12,"sprouts":8,"gravy":4},"u":" rashers","pack":12,"pn":"pack","ps":"of 12","note":"Check the use-by is after 25 Dec, or freeze"},
      {"id":"salmon","n":"Side of salmon, skin on, pin-boned","uses":{"gravadlax":1.2},"u":"kg","note":"Farmed or previously frozen, as it's eaten uncooked"},
      {"id":"chipolatas","n":"Pork chipolatas","uses":{"pigs":24},"u":"","pack":12,"pn":"pack","ps":"of 12","only":"make"},
      {"id":"sausagemeat","n":"Pork sausagemeat","uses":{"stuffing":800},"u":"g"},
      {"id":"pigsbought","n":"Ready-made pigs in blankets","uses":{"pigs":24},"u":"","only":"buy","note":"Pack sizes vary: aim for 24 or more"}
    ]],
    ["Fruit and veg", [
      {"id":"onions","n":"Brown onions","uses":{"gravy":4,"turkey":2,"stuffing":2},"u":""},
      {"id":"carrots","n":"Carrots","uses":{"roots":1500,"gravy":400,"turkey":200},"u":"g","note":"1.5kg to roast, plus 6 medium"},
      {"id":"celery","n":"Celery","uses":{"gravy":4,"turkey":2},"u":" sticks","pack":7,"pn":"head","ps":""},
      {"id":"bay","n":"Fresh bay leaves","uses":{"gravy":4,"turkey":2},"u":""},
      {"id":"rosemary","n":"Rosemary","uses":{"gravy":4,"turkey":2},"u":" sprigs"},
      {"id":"sage","n":"Sage","uses":{"stuffing":6,"gravy":4},"u":" sprigs"},
      {"id":"potatoes","n":"Maris Piper potatoes","uses":{"roasties":3,"mash":3},"u":"kg"},
      {"id":"parsnips","n":"Parsnips","uses":{"roots":1200},"u":"g"},
      {"id":"caulis","n":"Large cauliflowers","uses":{"cauli":2},"u":""},
      {"id":"sprouts","n":"Brussels sprouts","uses":{"sprouts":1200},"u":"g"},
      {"id":"leeks","n":"Leeks","uses":{"pie":6},"u":""},
      {"id":"redcab","n":"Red cabbage","uses":{"cabbage":1000},"u":"g","note":"Already got 1kg"},
      {"id":"redonion","n":"Red onion","uses":{"cabbage":1},"u":""},
      {"id":"beetroot","n":"Large raw beetroots","uses":{"gravadlax":3},"u":"","note":"Raw, not vac-packed cooked"},
      {"id":"horseradish","n":"Jarred horseradish sauce","qty":"1 jar","free":"Already got. Served on the side with the salmon. Crème fraîche or soured cream to loosen it is optional"},
      {"id":"watercress","n":"Watercress","uses":{"gravadlax":160},"u":"g","pack":80,"pn":"bag","ps":"of 80g"},
      {"id":"garlic","n":"Garlic","uses":{"pie":4},"u":" cloves","pack":10,"pn":"bulb","ps":""},
      {"id":"lemons","n":"Lemons","uses":{"gravadlax":5},"u":"","note":"3 for zest in the first cure, 1 for the herb cure, 1 for wedges"},
      {"id":"oranges","n":"Oranges","uses":{"gravadlax":2,"cabbage":1},"u":"","note":"One then goes inside the turkey"},
      {"id":"apples","n":"Eating apples","uses":{"cabbage":4},"u":""},
      {"id":"dill","n":"Dill","uses":{"gravadlax":2},"u":" small bunches"},
      {"id":"tarragon","n":"Tarragon","uses":{"gravadlax":2},"u":" small bunches"},
      {"id":"thyme","n":"Thyme","uses":{"roots":8,"cabbage":2,"turkey":3},"u":" sprigs","pack":10,"pn":"pack","ps":""},
      {"id":"lettuce","n":"Lettuce","qty":"2","free":""}
    ]],
    ["Dairy, eggs and cheese", [
      {"id":"butter","n":"Butter","uses":{"pie":200,"mash":150,"pudding":140,"turkey":100,"gravadlax":100,"cauli":80,"stuffing":40,"sprouts":40,"cabbage":25},"u":"g","pack":250,"pn":"block","ps":"of 250g","note":"Make one or two unsalted, for the pudding"},
      {"id":"milk","n":"Whole milk","uses":{"cauli":1000,"pie":900,"yorkies":400,"pudding":300,"mash":250},"u":"ml","note":"One 4-pint and one 2-pint bottle"},
      {"id":"cream","n":"Double cream","uses":{"pudding":900,"pie":200},"u":"ml","pack":600,"pn":"pot","ps":"of 600ml","note":"Includes 600ml for pouring on the pudding"},
      {"id":"cheddar","n":"Mature cheddar","uses":{"cauli":350},"u":"g"},
      {"id":"eggs","n":"Large eggs","uses":{"yorkies":8,"pudding":5,"stuffing":1,"pie":1},"u":"","pack":6,"pn":"box","ps":"of 6"},
      {"id":"puff","n":"Ready-rolled puff pastry, 320g sheets","uses":{"pie":2},"u":""},
      {"id":"cheeseboard","n":"Fancy cheeses for a cheeseboard","qty":"About 1kg","free":"3 or 4 different cheeses for 12 people. Add crackers and chutney if you don't have them"}
    ]],
    ["Bakery", [
      {"id":"bread","n":"Brown bread","uses":{"gravadlax":2},"u":" loaves","note":"Buy close to the day, or freeze"},
      {"id":"whitebread","n":"White bread, for breadcrumbs","uses":{"stuffing":200},"u":"g","note":"About 5 thick slices. Day-old is best"}
    ]],
    ["Baking", [
      {"id":"panettone","n":"Plain panettone","uses":{"pudding":750},"u":"g"},
      {"id":"flour","n":"Plain flour","uses":{"yorkies":280,"pie":165,"gravy":100,"cauli":80},"u":"g","pack":1500,"pn":"bag","ps":"of 1.5kg"},
      {"id":"caster","n":"Golden caster sugar","uses":{"pudding":100,"cabbage":30},"u":"g","pack":500,"pn":"bag","ps":"of 500g"},
      {"id":"demerara","n":"Demerara sugar","uses":{"pudding":60,"gravadlax":45},"u":"g","pack":500,"pn":"bag","ps":"of 500g"},
      {"id":"choc","n":"Dark chocolate (70%)","uses":{"pudding":60},"u":"g","pack":100,"pn":"bar","ps":"of 100g"},
      {"id":"vanilla","n":"Vanilla pod","uses":{"pudding":1},"u":""}
    ]],
    ["Cupboard", [
      {"id":"staranise","n":"Star anise","uses":{"gravy":4},"u":""},
      {"id":"juniper","n":"Juniper berries","uses":{"gravadlax":3},"u":""},
      {"id":"fennel","n":"Fennel seeds","uses":{"cabbage":1},"u":" tsp"},
      {"id":"mixedspice","n":"Mixed spice","uses":{"cabbage":1},"u":" tsp"},
      {"id":"rocksalt","n":"Rock salt","uses":{"gravadlax":9},"u":" tbsp","note":"About 160g"},
      {"id":"seasoning","n":"Sea salt and black pepper","free":"Check you've got plenty"},
      {"id":"marmalade","n":"Bitter orange marmalade","uses":{"pudding":60},"u":"g","pack":340,"pn":"jar","ps":""},
      {"id":"cranberry","n":"Cranberry sauce","uses":{"gravy":4},"u":" tbsp","pack":12,"pn":"jar","ps":"","note":"The rest is for the table"},
      {"id":"chestnuts","n":"Vac-packed cooked chestnuts","uses":{"sprouts":180},"u":"g","pack":180,"pn":"pack","ps":"of 180g"},
      {"id":"rwv","n":"Red wine vinegar","uses":{"cabbage":75},"u":"ml","pack":250,"pn":"bottle","ps":""},
      {"id":"stock","n":"Chicken stock cubes or pots","uses":{"pie":2},"u":"","note":"For 600ml"},
      {"id":"oliveoil","n":"Olive oil","free":"About 100ml, for the gravy and root veg"},
      {"id":"sunoil","n":"Sunflower oil","uses":{"yorkies":6},"u":" tbsp"}
    ]],
    ["Treats", [
      {"id":"matchmakers","n":"Orange Matchmakers","qty":"2 boxes","free":""}
    ]],
    ["Beer, wine and spirits", [
      {"id":"beer","n":"Beer","free":"About 24 cans or bottles across the two days"},
      {"id":"redwine","n":"Red wine","free":"About 3 bottles"},
      {"id":"wine","n":"White wine","free":"About 3 bottles, including 150ml for the pie"},
      {"id":"gin","n":"Gin","uses":{"gravadlax":75},"u":"ml"},
      {"id":"sherry","n":"Sherry or port (optional)","uses":{"gravy":120},"u":"ml"}
    ]],
    ["Kit to check", [
      {"id":"k-tin","n":"Roasting tin big enough for a 9kg turkey","free":"Check it fits the bottom oven"},
      {"id":"k-shallow","n":"Two shallow trays that fit the top oven","free":"For the roast potatoes"},
      {"id":"k-plates","n":"12 microwave-safe dinner plates","free":"No metallic trim. You need 17 on Boxing Day"},
      {"id":"k-therm","n":"Meat thermometer","free":""},
      {"id":"k-tart","n":"28cm loose-bottomed tart tin","free":""},
      {"id":"k-york","n":"Two 12-hole bun tins","free":""},
      {"id":"k-pie","n":"Two pie dishes, 2.5 to 3 litres each","free":"Up to about 33 × 22cm, to fit the pastry sheets"},
      {"id":"k-foil","n":"Extra-wide foil, greaseproof paper, cling film","free":""},
      {"id":"k-tubs","n":"Tubs or bags for the gravy and leftovers","free":""}
    ]]
  ]},
  { shop: "Already in or on order", sub: "Tick once you've checked.", groups: [
    ["To check", [
      {"id":"turkey","n":"Fresh turkey","uses":{"turkey":9},"u":"kg","note":"Being delivered on Christmas Eve. Check the order's confirmed"},
      {"id":"goosefat","n":"Goose fat","uses":{"roasties":150},"u":"g"},
      {"id":"honey","n":"Honey","uses":{"roots":6},"u":" tbsp"},
      {"id":"mustard","n":"Mustard","free":"4 tbsp wholegrain for the carrots, 1 tbsp for the pie, 2 tsp for the cauliflower"},
      {"id":"gammon","n":"Leftover gammon","uses":{"pie":400},"u":"g"}
    ]]
  ]}
];

// Pulls ingredient lines straight from a recipe, by position, so the amounts always match.
const I = (id, ...n) => { const all = RECIPES.find(r => r.id === id).ing.flatMap(g => g[1]); return n.map(i => all[i]); };

// Prep days. Each step: [when, what, recipe, "make" = only if making pigs, where, ingredients, how]
const PREP = [
  { id: "wkend", day: "Sat 19 to Sun 20 Dec", title: "Gravy", intro: "About 2½ hours, mostly hands-off.", steps: [
    ["Any time", "Do the shop", "shopping"],
    ["20 min", "Prep the gravy trays", "gravy", null, "Bottom oven", I("gravy", 0, 1, 2, 3, 4, 5, 6, 7, 8, 9), ["Oven on at 180°C / 160°C fan.", "Peel the onions. Roughly chop the onions, carrots, celery and bacon.", "Split between two sturdy, high-sided trays with the bay, sage, rosemary and star anise.", "Bash the wings with a rolling pin to crack the bones. Put 10 in each tray.", "Drizzle with olive oil, season and toss."]],
    ["1 hour", "Roast both trays", "gravy", null, "Bottom oven", null, ["Roast until the wings are golden and tender. Swap the shelves over after 30 minutes."]],
    ["15 min", "Mash and fry the trays", "gravy", null, "Hob", I("gravy", 10, 11), ["Put the trays over a low heat. Mash everything hard with a potato masher, scraping up the sticky bits. Frying it longer makes a darker gravy.", "If using sherry or port, add half to each tray and bubble for 2 to 3 minutes.", "Stir 4 tbsp of flour into each tray."]],
    ["30 min", "Add water and simmer", "gravy", null, "Hob", I("gravy", 12), ["Add 2 litres of boiling water to each tray, a bit at a time, stirring.", "Simmer for 30 minutes, stirring now and then, until thickened."]],
    ["Then", "Sieve, cool and freeze", "gravy", null, null, null, ["Push it through a coarse sieve with the back of a spoon, so you get all the flavour. Throw away what's left in the sieve.", "Season, cool, then freeze 500ml in its own tub for Boxing Day and the rest in another."]]
  ]},
  { id: "d21", day: "Mon 21 to Tue 22 Dec", title: "Fresh shop", steps: [
        ["Any time", "Clear as much fridge space as you can. Drinks can live outside."]
  ]},
  { id: "wed", day: "Wed 23 Dec", title: "Salmon, sauces and red cabbage", intro: "About 2½ hours from 13:00. Clear some freezer space for the red cabbage and pie béchamel first.", steps: [
    ["10:00", "Make the beetroot cure", "gravadlax", null, null, I("gravadlax", 1, 2, 3, 4, 5, 6, 7), ["Blitz the beetroot, orange zest, lemon zest and juniper in a food processor to a fairly smooth paste.", "Stir in the salt and sugar, then the gin.", "Keep the zested oranges and lemons in the fridge. You need an orange for the turkey and lemons for wedges."]],
    ["10:20", "Cover the salmon. This is the latest day you can start.", "gravadlax", null, null, I("gravadlax", 0), ["Lay the salmon skin-side down on a tray with a lip, as it will leak.", "Spread the paste over all the flesh.", "Wrap the tray in greaseproof paper, then cling film. Chill for 24 hours."]],
    ["13:00", "Prep the red cabbage", "cabbage", null, null, I("cabbage", 0, 1, 2, 3, 7), ["Pull off any tatty outer leaves, cut the cabbage into wedges, cut out the core and slice finely.", "Peel and finely slice the red onion. Peel, core and dice the apples.", "Chop the thyme leaves. Zest and juice the orange."]],
    ["13:20", "Soften the cabbage", "cabbage", null, "Instant Pot", ["The sliced cabbage and onion"].concat(I("cabbage", 8)), ["Press Sauté, set it to Normal (or Medium) and let the pot heat for 2 minutes. No lid.", "Melt the butter. Add the onion and about half the cabbage and stir for 3 minutes.", "Add the rest of the cabbage, a handful at a time as it wilts, stirring. After about 6 minutes it should have shrunk by a third.", "Press Cancel."]],
    ["13:30", "Add the rest and pressure cook", "cabbage", null, "Instant Pot", ["The apples, thyme, orange zest and juice"].concat(I("cabbage", 4, 5, 6, 9), "100ml water", "Salt and pepper"), ["Add everything else and season. Stir well and scrape the bottom of the pot clean, so nothing is stuck. This stops the Burn warning.", "Put the lid on and turn it to lock. Turn the steam valve to Sealing.", "Press Pressure Cook (Manual on older models). Set it to High and 5 minutes.", "It takes 10 to 15 minutes to come up to pressure, then the 5 minutes count down. It beeps when done."]],
    ["13:40", "Make the cauliflower cheese sauce", "cauli", null, "Hob", ["80g butter", "80g plain flour", "1 litre whole milk", "2 tsp mustard", "250g of the mature cheddar, grated", "Salt and pepper"], ["Melt the butter, stir in the flour and cook for 2 minutes.", "Whisk in the milk gradually, then simmer for 5 minutes until thick.", "Off the heat, stir in the mustard and cheddar. Season.", "Keep the last 100g of cheddar for the topping tomorrow.", "Cool, press cling film onto the surface so it doesn't form a skin, and chill."]],
    ["14:05", "Release the pressure", "cabbage", null, "Instant Pot", null, ["When it beeps, leave it alone for 10 minutes. This is natural release.", "Then turn the valve to Venting with a long spoon, keeping your hand and face away from the steam.", "Wait until the float valve drops down, then open the lid away from you."]],
    ["14:10", "Reduce, cool and freeze", "cabbage", null, "Instant Pot", null, ["Press Sauté, set it to More (or High), and bubble with the lid off for 5 to 10 minutes, stirring, until most of the liquid has gone.", "Press Cancel. Taste: add a pinch of sugar if it's too sharp, or a splash of vinegar if it's too sweet. Season.", "Spread in a wide dish to cool. Within two hours, pack into labelled tubs or bags and freeze."]],
    ["14:25", "Soften the leeks", "pie", null, "Hob", I("pie", 4, 5, 6), ["Wash the leeks well and slice them.", "Cook gently in the butter in your biggest pan for 10 minutes, until soft. Add the garlic for the last minute."]],
    ["14:40", "Make the pie béchamel", "pie", null, "Hob", I("pie", 7, 8, 9, 10, 11, 12), ["Stir the flour into the leeks and cook for 2 minutes.", "Add the wine, then gradually stir in the stock and milk.", "Simmer for 5 minutes until thick. Stir in the cream and mustard. Season lightly, as the gammon is salty.", "Spread out in a wide dish to cool. Within two hours, pack into labelled tubs and freeze."]],
    ["Evening", "Move the big tub of gravy from the freezer to the fridge. Leave the 500ml Boxing Day tub frozen.", "gravy"],
    ["Evening", "Clear a whole fridge shelf for the turkey, at the bottom"]
  ]},
  { id: "eve3", day: "Thu 24 Dec", title: "Christmas Eve prep", intro: "About seven hours with gaps. Cool things quickly on wide trays, and get each one in the fridge within two hours. Keep raw meat at the bottom.", steps: [
    ["On arrival", "Turkey straight into the fridge", "turkey", null, null, null, ["Put it in a tray on the bottom shelf.", "Check the weight and use-by date. If it isn't 9kg, the cooking time changes."]],
    ["10:00", "Rinse the salmon and put the herb cure on", "gravadlax", null, null, I("gravadlax", 8, 9, 10, 11), ["Unwrap the salmon. Rinse off the beetroot over a tray with about 150ml cold water, a little at a time, and pat dry.", "Mix the dill and tarragon with the lemon zest and juice.", "Lay the salmon skin-side down on a clean tray and pack the herbs over all the flesh.", "Wrap in greaseproof and cling film again. Chill for another 24 hours."]],
    ["10:20", "Peel and cut the veg", null, null, null, ["6kg potatoes", "1.5kg carrots", "1.2kg parsnips", "1.2kg Brussels sprouts"], ["Cut 3kg of potatoes into large, even chunks for roasting and 3kg into smaller chunks for mash. Keep in two separate pans, fully covered with cold water, so they don't go brown.", "Peel and quarter the carrots and parsnips lengthways. Cut out any woody parsnip cores. Cover with cold water and a squeeze of lemon until you roast them. Parsnips float, so put a plate on top.", "Trim and halve the sprouts. Keep these dry, not in water, so they brown in the pan tomorrow. Put them in a sealed bag or tub in the fridge."]],
    ["11:50", "Boil the roast potatoes", "roasties", null, "Hob", ["The 3kg of large potato chunks", "Salt"], ["Drain, cover with fresh cold salted water and bring to the boil.", "Once boiling, cook for 8 to 10 minutes, until the edges are soft but the middles are firm.", "Drain and steam dry for 5 minutes. Shake the colander to rough up the edges.", "Cool on a tray, then chill."]],
    ["12:25", "Boil the mash potatoes", "mash", null, "Hob", ["The 3kg of smaller potato chunks", "Salt"], ["Drain, cover with fresh cold salted water, bring to the boil and simmer for 15 to 20 minutes, until completely soft."]],
    ["13:00", "Make the mash", "mash", null, "Hob", I("mash", 1, 2, 3), ["Drain and steam dry for 5 minutes. Put the bottom oven on at 200°C / 180°C fan for the carrots.", "Heat 200ml of the milk. Mash the potatoes with the butter and hot milk and season well. Make it a bit loose, as it firms up overnight.", "Spread in a wide dish to cool, then cover and chill for Boxing Day."]],
    ["13:15", "Part-roast the carrots and parsnips", "roots", null, "Bottom oven", ["The quartered carrots and parsnips"].concat(I("roots", 2), "Salt and pepper"), ["Drain and pat really dry with a clean tea towel, or they'll steam instead of roast.", "Toss with the oil, salt and pepper on two trays.", "Roast at 200°C / 180°C fan for 20 minutes, until starting to soften. Cool.", "Box up 500g for the Boxing Day pie. Chill the rest."]],
    ["13:45", "Cook the cauliflower", "cauli", null, "Hob", I("cauli", 0), ["Cut into florets and steam or boil for 5 minutes, until just tender.", "Drain very well and leave to steam dry, or the sauce goes watery."]],
    ["13:55", "Warm the cheese sauce and assemble", "cauli", null, "Hob", ["The cheese sauce from yesterday", "A splash of milk", "100g mature cheddar, grated"], ["Warm the sauce gently with a splash of milk, whisking, until it's smooth and pourable.", "Mix with the cauliflower in a large ovenproof dish. Scatter over the cheddar.", "Cool, cover and chill."]],
    ["14:30", "Soften the stuffing onions", "stuffing", null, "Hob", I("stuffing", 1, 2, 4), ["Cook the onions gently in the butter for 10 minutes.", "Stir in the sage. Leave to cool completely while you make the pudding."]],
    ["14:45", "Line the pudding tin", "pudding", null, null, ["15g butter, for the tin"].concat(I("pudding", 1, 2)), ["Butter a 28cm loose-bottomed tart tin. Coat it with 2 tbsp of the demerara.", "Slice about half the panettone. Press it firmly over the base and up the sides to make a shell, with no gaps."]],
    ["15:00", "Make the custard and fill the pudding", "pudding", null, "Hob", ["125g unsalted butter"].concat(I("pudding", 3, 4, 5, 6, 7, 8, 9)), ["Split the vanilla pod. Simmer it gently with the cream, milk and butter for 5 minutes.", "Whisk the eggs and caster sugar for 2 minutes. Slowly whisk in the hot cream, then take out the pod.", "Pour a third of the custard into the shell and let it soak in.", "Tear up the rest of the panettone and dunk it in the custard. Layer it in the shell with bits of chocolate and blobs of marmalade.", "Pour over the rest of the custard and scatter with the last 2 tbsp of demerara.", "Cool, cover and chill, sitting on a tray in case it leaks."]],
    ["15:40", "Mix and roll the stuffing", "stuffing", null, null, ["The cooled sage and onion"].concat(I("stuffing", 0, 3, 5, 6)), ["Mix everything together with your hands. Go easy on the salt, as sausagemeat is already salty.", "Roll into 24 balls of about 50g. Space out on a lined tray, cover and chill."]],
    ["16:00", "Wrap the pigs in blankets", "pigs", "make", null, I("pigs", 0, 1), ["Stretch each rasher with the back of a knife, then cut it in half.", "Wrap half a rasher around each chipolata, with the join underneath.", "Cover and chill."]],
    ["16:30", "Make the Yorkshire batter", "yorkies", null, null, I("yorkies", 0, 1, 2, 3), ["Whisk the flour, salt and eggs until smooth and thick.", "Whisk in the milk a bit at a time. Pour into a jug, cover and chill overnight."]],
    ["16:45", "Get the turkey ready for the oven", "turkey", null, null, I("turkey", 1, 3, 4, 5, 6, 7, 8), ["Put the onions, carrots and celery in your biggest roasting tin.", "Take the giblets out of the turkey. Don't wash it.", "Put the orange, bay, thyme and rosemary in the cavity.", "Rub the butter over the breast and legs and season well. Sit it on the veg.", "Cover and put it back in the fridge. Wash your hands and everything it touched."]],
    ["17:00", "Set up for tomorrow", null, null, null, null, ["Get out the hostess dishes and serving dishes and label what goes in each.", "Check the gravy is thawing. A bit of ice in the middle is fine, as it melts in the pan tomorrow.", "Check 12 plates fit in the microwave in two stacks.", "Find the meat thermometer, wide foil, two 12-hole tins and two shallow trays."]],
    ["Bedtime", "Set an alarm for {alarm} to put the oven on. Leave the turkey in the fridge overnight, not out on the side."]
  ]}
];

// Each step: [minutes before (-) or after serving the main, what, recipe, "serve" to highlight, where, ingredients, how]
const XMAS = [
  [-450, "On at 180°C / 160°C fan", "turkey", null, "Bottom oven", null, ["Set the shelf low enough for the turkey.", "Take the turkey out of the fridge while the oven heats."]],
  [-420, "Turkey in. 5 hr 30 min from here, as it's going in cold.", "turkey", null, "Bottom oven", null, ["Cover loosely with a double layer of wide foil, tucked around the edges of the tin.", "Roast breast-side up."]],
  [-270, "Baste the turkey", "turkey", null, "Bottom oven", null, ["Lift the foil, spoon the juices from the tin over the breast and legs, and cover again. Be quick, so the oven stays hot.", "If the tin looks dry, add a mug of water."]],
  [-150, "Bacon on the turkey", "turkey", null, "Bottom oven", I("turkey", 2), ["Take the foil off and baste.", "Lay the bacon over the breast in a criss-cross. Back in, uncovered, for the last hour.", "Check the temperature now and then from here, as big birds can finish early. Put foil back on if the bacon gets too dark."]],
  [-140, "Plate the starters", "gravadlax", null, null, I("gravadlax", 12, 13, 14, 15, 16), ["Unwrap the salmon. There's no need to rinse it this time.", "Slice thinly at an angle, leaving the skin behind.", "Butter the bread and cut into triangles.", "Put the horseradish sauce in a small bowl. Loosen it with a spoonful of crème fraîche and a squeeze of lemon if you like.", "Share between 12 plates with the watercress and a lemon wedge. Cover and chill."]],
  [-120, "Take the edge off the cold dishes", null, null, null, null, ["Potatoes, carrots and parsnips out of the fridge.", "Leave the stuffing and pigs in blankets in, as they're raw meat."]],
  [-115, "On at 220°C / 200°C fan", null, null, "Top oven"],
  [-105, "On to warm up, with its dishes inside", null, null, "Hostess"],
  [-100, "Goose fat in to heat", "roasties", null, "Top oven", I("roasties", 1), ["Split the fat between two shallow trays, 75g in each. Heat for 15 minutes."]],
  [-90, "Turkey out", "turkey", null, "Bottom oven", null, ["Check the thickest part of the thigh and breast: 70°C for 2 minutes, clear juices, no pink meat. If it isn't there, give it another 10 minutes.", "Lift onto a board or platter. Cover with double foil and a clean tea towel, and rest.", "Keep the tin, veg and juices for the gravy.", "Turn this oven up to 220°C / 200°C fan and set three shelves."]],
  [-85, "Potatoes in, both shelves", "roasties", null, "Top oven", ["The boiled potatoes"].concat(I("roasties", 3)), ["Take the trays out one at a time. Add the potatoes carefully, as the fat will spit.", "Turn to coat, space them out and roast for about 75 minutes. Add any garlic and thyme when you turn them."]],
  [-80, "Carrots and stuffing in", "roots", null, "Bottom oven", ["The part-roasted carrots and parsnips"].concat(I("roots", 3, 4, 5), "24 stuffing balls"), ["Mix the honey, mustard and thyme. Toss with the carrots and parsnips on one large tray.", "Top shelf: carrots and parsnips. Middle: stuffing. Both need 35 minutes.", "Take the cauliflower cheese out of the fridge."]],
  [-70, "Finish the gravy", "gravy", null, "Hob", ["The big tub of gravy"].concat(I("gravy", 13)), ["Skim most of the fat off the turkey tin.", "Put the tin over a medium heat, pour in the gravy and bring to the boil, scraping up the sticky bits.", "Stir in the cranberry sauce. Simmer, taste and season, then push through a sieve."]],
  [-60, "Yorkshire batter out of the fridge. Whisk it.", "yorkies"],
  [-55, "Turn the potatoes and swap the trays over", "roasties", null, "Top oven"],
  [-50, "Cauliflower cheese in", "cauli", null, "Bottom oven", null, ["Bottom shelf, with foil on. It stays in for 45 minutes and comes out just before you serve."]],
  [-50, "Gravy in on Keep Warm, lid on", "gravy", null, "Instant Pot", null, ["Make sure it's boiling hot when it goes in.", "Add any juices from the resting turkey just before you serve."]],
  [-50, "Start the sprouts", "sprouts", null, "Hob", ["The trimmed sprouts"].concat(I("sprouts", 1), "20g of the butter"), ["Fry the bacon in a very large pan until crisp. Scoop it out and leave the fat.", "Add the sprouts, cut-side down, with the butter. Brown for 3 to 4 minutes, then take off the heat."]],
  [-45, "Carrots and stuffing in", "stuffing", null, "Hostess", null, ["Check the stuffing is 75°C in the middle. If not, give it a few more minutes.", "Move the carrots, parsnips and stuffing to hot hostess dishes, lids on."]],
  [-45, "Yorkshire tins in to heat", "yorkies", null, "Bottom oven", I("yorkies", 4), ["Put about ¾ tsp of oil in each hole of two 12-hole tins.", "Heat on the top and middle shelves for 10 minutes, until shimmering."]],
  [-35, "Yorkshires in, foil off the cauliflower cheese", "yorkies", null, "Bottom oven", null, ["Pour the batter into the hot tins quickly, about 3 tbsp in each hole.", "Take the foil off the cauliflower cheese so the top browns, and leave it on the bottom shelf.", "Bake the Yorkshires for 20 to 25 minutes. Don't open the door before 20."]],
  [-32, "Pigs in blankets in: 180°C for 15 min", "pigs", null, "Air fryer", null, ["Put 12 in each drawer, in a single layer.", "They can sit in the drawers until you serve. Shop-bought ones: use the time on the pack."]],
  [-30, "Sit down for the starter. Set a timer for 15 minutes.", "gravadlax", "serve"],
  [-15, "Clear the starters and carve the turkey", "turkey", null, null, null, ["One person carves, another does the rest of this list.", "Lift the bacon off first and serve it alongside.", "Take off the legs and slice the thigh meat. Slice the breast across the grain. Cover with foil."]],
  [-12, "Yorkshires out", "yorkies", null, "Bottom oven", null, ["They should be deep golden and firm. Put them on a wire rack, uncovered, so they stay crisp.", "Shut the door quickly. The cauliflower cheese stays in.", "Take the pudding out of the fridge.", "Check the pigs in blankets are 75°C in the middle. Give them a few more minutes if they need it."]],
  [-10, "Warm the dinner plates", null, null, "Microwave", ["12 dinner plates, no metallic trim"], ["Make two stacks of 6, with a splash of water between the plates.", "2 to 3 minutes a stack. Use oven gloves, as they'll be hot."]],
  [-10, "Finish the sprouts", "sprouts", null, "Hob", ["The bacon you fried earlier"].concat(I("sprouts", 2), "20g of the butter", "100ml water"), ["High heat. Add the water, cover and steam for 5 minutes, until just tender.", "Take the lid off. Crumble in the chestnuts, add the bacon and butter, and toss until hot."]],
  [-5, "Potatoes out", "roasties", null, "Top oven", ["Sea salt"], ["Lift out of the fat, sprinkle with salt and put straight into a warm dish. Not in the hostess, as they go soft.", "Turn the oven off."]],
  [-5, "Cauliflower cheese out, straight to the table", "cauli", null, "Bottom oven", null, ["It should be golden, bubbling and hot in the middle.", "Turn the oven down to 180°C / 160°C fan for the pudding."]],
  [0, "Serve the main", null, "serve", null, null, ["Turkey, roast potatoes, carrots and parsnips, cauliflower cheese, stuffing, pigs in blankets, sprouts, Yorkshires, gravy and cranberry sauce."]],
  [20, "Pudding in", "pudding", null, "Bottom oven", null, ["Middle shelf, on a tray, for 30 to 35 minutes, until set and golden."]],
  [30, "Put the leftovers away", "pie", null, null, null, ["Strip the meat off the turkey and get it in the fridge. Put 1.2kg aside for the pie.", "Keep a few handfuls of roast potatoes and sprouts for the pie too.", "Move the 500ml tub of gravy, the red cabbage and the pie béchamel from the freezer to the fridge."]],
  [55, "Pudding out", "pudding", null, "Bottom oven", null, ["Rest for 10 minutes before taking it out of the tin."]],
  [65, "Serve pudding", "pudding", "serve", null, I("pudding", 10)]
];

// Same layout, counted from serving on Boxing Day
const BOXING = [
  [-130, "Loosen the béchamel", "pie", null, null, ["The thawed leek béchamel", "A splash of milk"], ["Check it's fully thawed, with no ice in the middle.", "Beat it cold with a splash of milk until it's spreadable. Don't warm it, as a warm filling melts the pastry."]],
  [-120, "Fill the pies", "pie", null, null, I("pie", 0, 1, 2, 3), ["Fold the meat and veg into the cold sauce.", "Split between two 2.5 to 3 litre pie dishes.", "Use the 500g of carrots you boxed up on Christmas Eve, not the glazed ones from dinner, which have already been reheated."]],
  [-105, "Put the pastry on", "pie", null, null, I("pie", 13, 14), ["Brush the dish rims with egg. Lay a sheet over each dish, trim and crimp the edges.", "Cut two steam holes in each, brush with egg and chill for at least 15 minutes."]],
  [-85, "On at 200°C / 180°C fan", null, null, "Bottom oven"],
  [-65, "Pies in", "pie", null, "Bottom oven", null, ["Bake for 45 to 50 minutes. Swap the shelves over after 25 minutes."]],
  [-60, "On to warm up, with its dishes inside", null, null, "Hostess"],
  [-45, "Reheat the red cabbage", "cabbage", null, "Instant Pot", ["The thawed red cabbage", "A splash of water"], ["Check it's fully thawed.", "Press Sauté, set it to Normal (or Medium). Add the cabbage and water, no lid.", "Stir every couple of minutes for 10 to 15 minutes, until steaming hot all the way through. Press Cancel.", "Move to a hot hostess dish, lid on."]],
  [-40, "Reheat the mash", "mash", null, "Microwave", ["The mash", "The last 50ml of milk"], ["Do it in two batches. Add half the milk to each and stir every 2 minutes, until steaming all the way through.", "Move to a hot hostess dish, lid on."]],
  [-15, "Pies out", "pie", null, "Bottom oven", null, ["The pastry should be deep golden and the middle steaming hot (75°C). Rest until you serve."]],
  [-10, "Boil the leftover gravy", "gravy", null, "Hob", ["The 500ml tub of gravy"], ["Bring to a proper boil, then pour into a warm jug."]],
  [-10, "Warm the plates", null, null, "Microwave", ["Up to 17 plates, no metallic trim"], ["Stacks of 6, with a splash of water between the plates. 2 to 3 minutes a stack."]],
  [0, "Serve the pie, mash, red cabbage and gravy", null, "serve"]
];

// What's where on Christmas Day. Each bar: [from, to, label, colour]
const WHERE = { from: -110, to: 60, rows: [
  ["Top oven, shelf 1", [[-100, -85, "Fat", "c"], [-85, -5, "Roast potatoes", "a"]]],
  ["Top oven, shelf 2", [[-100, -85, "Fat", "c"], [-85, -5, "Roast potatoes", "a"]]],
  ["Bottom oven, shelf 1", [[-110, -90, "Turkey", "c"], [-80, -45, "Carrots", "b"], [-45, -35, "Oil", "c"], [-35, -12, "Yorkies", "a"]]],
  ["Bottom oven, shelf 2", [[-110, -90, "Turkey", "c"], [-80, -45, "Stuffing", "d"], [-45, -35, "Oil", "c"], [-35, -12, "Yorkies", "a"], [20, 55, "Pudding", "d"]]],
  ["Bottom oven, shelf 3", [[-110, -90, "Turkey", "c"], [-50, -5, "Cauliflower cheese", "d"]]],
  ["Hostess", [[-105, -45, "Warming up", "c"], [-45, 0, "Carrots, stuffing", "b"]]],
  ["Air fryer", [[-32, -17, "Pigs", "c"], [-17, 0, "Resting", "b"]]],
  ["Instant Pot", [[-50, 0, "Gravy on Keep Warm", "a"]]],
  ["Hob", [[-70, -50, "Gravy", "a"], [-50, -35, "Sprouts", "d"], [-10, 0, "Finish", "d"]]],
  ["Microwave", [[-10, 0, "Plates", "c"]]]
]};
