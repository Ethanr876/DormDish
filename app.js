"use strict";
/* DormDish v5. Data, diet model, chef and cook animations carried over from v4; screens rebuilt for the shelf-tag design. */
const PH = {"r":{"burrito-bowls":"photos/dd/burrito-bowls.webp","egg-fried-rice":"photos/dd/egg-fried-rice.webp","spaghetti-meat":"photos/dd/spaghetti-meat.webp","chickpea-stew":"photos/dd/chickpea-stew.webp","peanut-noodles":"photos/dd/peanut-noodles.webp","teriyaki-chicken":"photos/dd/teriyaki-chicken.webp","lentil-joes":"photos/dd/lentil-joes.webp","tuna-pasta":"photos/dd/tuna-pasta.webp","potato-hash":"photos/dd/potato-hash.webp","ramen-soup":"photos/dd/ramen-soup.webp","quesadillas":"photos/dd/quesadillas.webp","turkey-taco-skillet":"photos/dd/turkey-taco-skillet.webp","sausage-cabbage":"photos/dd/sausage-cabbage.webp","tofu-bowls":"photos/dd/tofu-bowls.webp","shakshuka":"photos/dd/shakshuka.webp","stovetop-mac":"photos/dd/stovetop-mac.webp","fajita-tacos":"photos/dd/fajita-tacos.webp"},"i":{"rice":"photos/ing/rice.webp","jasmine":"photos/ing/jasmine.webp","brownrice":"photos/ing/brownrice.webp","spag":"photos/ing/spag.webp","penne":"photos/ing/penne.webp","elbow":"photos/ing/elbow.webp","rotini":"photos/ing/rotini.webp","eggnood":"photos/ing/eggnood.webp","ramen":"photos/ing/ramen.webp","cous":"photos/ing/cous.webp","quinoa":"photos/ing/quinoa.webp","oats":"photos/ing/oats.webp","potato":"photos/ing/potato.webp","sweetp":"photos/ing/sweetp.webp","corntort":"photos/ing/corntort.webp","flourtort":"photos/ing/flourtort.webp","bread":"photos/ing/bread.webp","pita":"photos/ing/pita.webp","hashb":"photos/ing/hashb.webp","mashed":"photos/ing/mashed.webp","eggs":"photos/ing/eggs.webp","chbreast":"photos/ing/chbreast.webp","chthigh":"photos/ing/chthigh.webp","gbeef":"photos/ing/gbeef.webp","gturkey":"photos/ing/gturkey.webp","pork":"photos/ing/pork.webp","bacon":"photos/ing/bacon.webp","sausage":"photos/ing/sausage.webp","hotdog":"photos/ing/hotdog.webp","tuna":"photos/ing/tuna.webp","cchicken":"photos/ing/cchicken.webp","salmon":"photos/ing/salmon.webp","bbeans":"photos/ing/bbeans.webp","chick":"photos/ing/chick.webp","kidney":"photos/ing/kidney.webp","pinto":"photos/ing/pinto.webp","refried":"photos/ing/refried.webp","lentils":"photos/ing/lentils.webp","tofu":"photos/ing/tofu.webp","pb":"photos/ing/pb.webp","cheddar":"photos/ing/cheddar.webp","milk":"photos/ing/milk.webp","shrimp":"photos/ing/shrimp.webp","tilapia":"photos/ing/tilapia.webp","fbroc":"photos/ing/fbroc.webp","fmixed":"photos/ing/fmixed.webp","fspin":"photos/ing/fspin.webp","fpeas":"photos/ing/fpeas.webp","fcorn":"photos/ing/fcorn.webp","fstir":"photos/ing/fstir.webp","broccoli":"photos/ing/broccoli.webp","carrot":"photos/ing/carrot.webp","onion":"photos/ing/onion.webp","garlic":"photos/ing/garlic.webp","pepper":"photos/ing/pepper.webp","zucc":"photos/ing/zucc.webp","spinach":"photos/ing/spinach.webp","cabbage":"photos/ing/cabbage.webp","romaine":"photos/ing/romaine.webp","tomato":"photos/ing/tomato.webp","ctom":"photos/ing/ctom.webp","tsauce":"photos/ing/tsauce.webp","ccorn":"photos/ing/ccorn.webp","gbeans":"photos/ing/gbeans.webp","mush":"photos/ing/mush.webp","celery":"photos/ing/celery.webp","oil":"photos/ing/oil.webp","olive":"photos/ing/olive.webp","butter":"photos/ing/butter.webp","salt":"photos/ing/salt.webp","blackpep":"photos/ing/blackpep.webp","soy":"photos/ing/soy.webp","teri":"photos/ing/teri.webp","sriracha":"photos/ing/sriracha.webp","hotsauce":"photos/ing/hotsauce.webp","salsa":"photos/ing/salsa.webp","psauce":"photos/ing/psauce.webp","broth":"photos/ing/broth.webp","bouil":"photos/ing/bouil.webp","bbq":"photos/ing/bbq.webp","ketchup":"photos/ing/ketchup.webp","mayo":"photos/ing/mayo.webp","mustard":"photos/ing/mustard.webp","lemon":"photos/ing/lemon.webp","vinegar":"photos/ing/vinegar.webp","taco":"photos/ing/taco.webp","garpow":"photos/ing/garpow.webp","onpow":"photos/ing/onpow.webp","chili":"photos/ing/chili.webp","cumin":"photos/ing/cumin.webp","paprika":"photos/ing/paprika.webp","italian":"photos/ing/italian.webp","flakes":"photos/ing/flakes.webp","sugar":"photos/ing/sugar.webp"}};
/* =================================================================
   DATA — prices mirror data/prices.csv. src: bls = BLS Northeast avg,
   news = figure from a news article (unverified), est = DormDish estimate.
   serv = how many servings one package makes.
   ================================================================= */
const RAW = [
 ["rice","Long-grain white rice","base","🍚",2.49,"2 lb bag",20,"est"],
 ["jasmine","Jasmine rice","base","🍚",6.59,"5 lb bag",50,"news"],
 ["brownrice","Brown rice","base","🍚",2.29,"2 lb bag",20,"est"],
 ["spag","Spaghetti","base","🍝",0.98,"1 lb box",8,"news"],
 ["penne","Penne","base","🍝",0.98,"1 lb box",8,"news"],
 ["elbow","Elbow macaroni","base","🍝",0.99,"1 lb box",8,"est"],
 ["rotini","Rotini","base","🍝",0.99,"1 lb box",8,"est"],
 ["eggnood","Egg noodles","base","🍜",1.99,"12 oz bag",6,"est"],
 ["ramen","Ramen noodles","base","🍜",0.35,"3 oz pack",1,"est"],
 ["cous","Couscous","base","🥣",2.49,"10 oz box",5,"est"],
 ["quinoa","Quinoa","base","🥣",3.99,"12 oz bag",8,"est"],
 ["oats","Rolled oats","base","🥣",3.49,"42 oz canister",30,"est"],
 ["potato","White potatoes","base","🥔",1.00,"1 lb",2,"bls"],
 ["sweetp","Sweet potatoes","base","🍠",1.29,"1 lb",2,"est"],
 ["corntort","Corn tortillas","base","🌮",2.29,"30 ct",10,"est"],
 ["flourtort","Flour tortillas","base","🫓",2.49,"10 ct",5,"est"],
 ["bread","Sandwich bread","base","🍞",1.81,"1 lb loaf",8,"bls"],
 ["pita","Pita bread","base","🫓",2.29,"6 ct",3,"est"],
 ["hashb","Frozen hash browns","base","🥔",2.99,"30 oz bag",7,"est"],
 ["mashed","Instant mashed potatoes","base","🥔",1.79,"13 oz box",8,"est"],
 ["eggs","Large eggs","protein","🥚",1.85,"12 ct",6,"news","Egg"],
 ["chbreast","Chicken breast","protein","🍗",3.83,"1 lb",4,"bls","Chicken"],
 ["chthigh","Chicken thighs","protein","🍗",1.79,"1 lb",2,"est","Chicken Thigh"],
 ["gbeef","Ground beef","protein","🥩",6.99,"1 lb",4,"bls","Beef"],
 ["gturkey","Ground turkey","protein","🦃",4.49,"1 lb",4,"est","Turkey"],
 ["pork","Boneless pork chops","protein","🥩",4.15,"1 lb",3,"bls","Pork"],
 ["bacon","Bacon","protein","🥓",7.54,"1 lb",8,"bls","Bacon"],
 ["sausage","Breakfast sausage","protein","🌭",3.49,"12 oz",4,"est","Sausage"],
 ["hotdog","Hot dogs","protein","🌭",1.99,"8 ct",4,"est","Hot Dog"],
 ["tuna","Canned tuna","protein","🐟",1.19,"5 oz can",1,"est","Tuna"],
 ["cchicken","Canned chicken","protein","🥫",3.29,"10 oz can",3,"est","Chicken"],
 ["salmon","Canned salmon","protein","🐟",3.99,"14.75 oz can",3,"est","Salmon"],
 ["bbeans","Black beans","protein","🫘",0.89,"15 oz can",3,"est","Black Bean"],
 ["chick","Chickpeas","protein","🫘",0.99,"15 oz can",3,"est","Chickpea"],
 ["kidney","Kidney beans","protein","🫘",0.89,"15 oz can",3,"est","Bean"],
 ["pinto","Pinto beans","protein","🫘",0.89,"15 oz can",3,"est","Pinto Bean"],
 ["refried","Refried beans","protein","🫘",1.09,"16 oz can",4,"est","Bean"],
 ["lentils","Dry lentils","protein","🫘",1.69,"1 lb bag",9,"est","Lentil"],
 ["tofu","Firm tofu","protein","🍢",2.29,"14 oz block",3,"est","Tofu"],
 ["pb","Peanut butter","protein","🥜",2.49,"16 oz jar",15,"est","Peanut"],
 ["cheddar","Shredded cheddar","protein","🧀",2.29,"8 oz bag",8,"est","Cheesy"],
 ["milk","Milk","protein","🥛",3.79,"1 gallon",16,"est","Creamy"],
 ["shrimp","Frozen cooked shrimp","protein","🦐",5.99,"12 oz bag",3,"est","Shrimp"],
 ["tilapia","Frozen tilapia","protein","🐟",4.99,"1 lb bag",4,"est","Fish"],
 ["fbroc","Frozen broccoli","veg","🥦",1.49,"12 oz bag",4,"est"],
 ["fmixed","Frozen mixed veg","veg","🥕",1.29,"12 oz bag",4,"est"],
 ["fspin","Frozen spinach","veg","🥬",1.29,"10 oz bag",3,"est"],
 ["fpeas","Frozen peas","veg","🫛",1.29,"12 oz bag",4,"est"],
 ["fcorn","Frozen corn","veg","🌽",1.29,"12 oz bag",4,"est"],
 ["fstir","Frozen stir-fry blend","veg","🫑",1.89,"12 oz bag",3,"est"],
 ["broccoli","Fresh broccoli","veg","🥦",1.99,"1 lb",3,"est"],
 ["carrot","Carrots","veg","🥕",1.79,"2 lb bag",10,"est"],
 ["onion","Yellow onions","veg","🧅",2.99,"3 lb bag",12,"est"],
 ["garlic","Garlic","veg","🧄",0.59,"1 head",5,"est"],
 ["pepper","Bell pepper","veg","🫑",0.99,"each",2,"est"],
 ["zucc","Zucchini","veg","🥒",1.79,"1 lb",3,"est"],
 ["spinach","Bagged spinach","veg","🥬",2.49,"5 oz bag",3,"est"],
 ["cabbage","Green cabbage","veg","🥬",0.89,"1 lb",4,"est"],
 ["romaine","Romaine lettuce","veg","🥬",3.05,"1 lb",4,"bls"],
 ["tomato","Fresh tomatoes","veg","🍅",2.55,"1 lb",3,"bls"],
 ["ctom","Canned diced tomatoes","veg","🥫",0.95,"14.5 oz can",3,"est"],
 ["tsauce","Tomato sauce","veg","🥫",0.79,"15 oz can",3,"est"],
 ["ccorn","Canned corn","veg","🌽",0.89,"15 oz can",3,"est"],
 ["gbeans","Canned green beans","veg","🫛",0.89,"14.5 oz can",3,"est"],
 ["mush","Sliced mushrooms","veg","🍄",1.99,"8 oz pack",3,"est"],
 ["celery","Celery","veg","🥬",1.79,"1 bunch",6,"est"],
 ["oil","Vegetable oil","flavor","🫗",3.49,"48 oz",96,"est"],
 ["olive","Olive oil","flavor","🫒",5.99,"16.9 oz",33,"est"],
 ["butter","Butter","flavor","🧈",2.99,"1 lb",32,"news"],
 ["salt","Salt","flavor","🧂",0.99,"26 oz",300,"est"],
 ["blackpep","Black pepper","flavor","🧂",2.49,"2 oz",60,"est"],
 ["soy","Soy sauce","flavor","🍶",1.79,"10 oz",20,"est"],
 ["teri","Teriyaki sauce","flavor","🍶",2.29,"10 oz",10,"est"],
 ["sriracha","Sriracha","flavor","🌶️",3.49,"17 oz",50,"est"],
 ["hotsauce","Hot sauce","flavor","🔥",1.29,"5 oz",30,"est"],
 ["salsa","Salsa","flavor","🫙",2.29,"16 oz jar",8,"est"],
 ["psauce","Pasta sauce","flavor","🍅",1.65,"24 oz jar",5,"news"],
 ["broth","Chicken broth","flavor","🍲",1.85,"32 oz carton",4,"news"],
 ["bouil","Bouillon cubes","flavor","🧊",1.49,"24 ct",24,"est"],
 ["bbq","BBQ sauce","flavor","🍖",1.49,"18 oz",14,"est"],
 ["ketchup","Ketchup","flavor","🍅",1.99,"20 oz",20,"est"],
 ["mayo","Mayonnaise","flavor","🫙",2.99,"15 oz",30,"est"],
 ["mustard","Yellow mustard","flavor","💛",0.99,"8 oz",40,"est"],
 ["lemon","Lemon juice","flavor","🍋",1.29,"7.5 oz",15,"est"],
 ["vinegar","White vinegar","flavor","🫙",1.29,"32 oz",64,"est"],
 ["taco","Taco seasoning","flavor","🌮",0.79,"1 oz packet",4,"est"],
 ["garpow","Garlic powder","flavor","🧄",1.29,"3 oz",40,"est"],
 ["onpow","Onion powder","flavor","🧅",1.29,"2.5 oz",35,"est"],
 ["chili","Chili powder","flavor","🌶️",1.29,"2.5 oz",30,"est"],
 ["cumin","Ground cumin","flavor","🌰",1.29,"2 oz",30,"est"],
 ["paprika","Paprika","flavor","🌶️",1.29,"2 oz",30,"est"],
 ["italian","Italian seasoning","flavor","🌿",1.29,"0.75 oz",30,"est"],
 ["flakes","Red pepper flakes","flavor","🌶️",1.29,"1.5 oz",40,"est"],
 ["sugar","Sugar","flavor","🍬",2.49,"4 lb",200,"news"]
];
const ITEMS = RAW.map(([id,name,cat,emoji,price,unit,serv,src,short])=>({id,name,cat,emoji,price,unit,serv,src,short:short||name}));
const byId = Object.fromEntries(ITEMS.map(i=>[i.id,i]));
const per = i => i.price/i.serv;
const CATS = [["base","Base","🍚"],["protein","Protein","🍗"],["veg","Veg","🥦"],["flavor","Flavor","🧂"]];
const CATNAME = Object.fromEntries(CATS.map(c=>[c[0],c[1]]));
const STAPLES = new Set(["salt","blackpep","oil"]);
const EQUIV = {
  rice:["rice","jasmine","brownrice"], jasmine:["rice","jasmine","brownrice"], brownrice:["brownrice","rice","jasmine"],
  spag:["spag","penne","elbow","rotini"], penne:["spag","penne","elbow","rotini"], elbow:["spag","penne","elbow","rotini"], rotini:["spag","penne","elbow","rotini"],
  bbeans:["bbeans","pinto","kidney"], pinto:["pinto","bbeans","kidney"], kidney:["kidney","bbeans","pinto"],
  onion:["onion","onpow"], garlic:["garlic","garpow"], garpow:["garpow","garlic"], onpow:["onpow","onion"],
  sriracha:["sriracha","hotsauce"], hotsauce:["hotsauce","sriracha"],
  chbreast:["chbreast","chthigh"], chthigh:["chthigh","chbreast"],
  fspin:["fspin","spinach"], spinach:["spinach","fspin"], fbroc:["fbroc","broccoli"], broccoli:["broccoli","fbroc"],
  fmixed:["fmixed","fpeas","fstir","fcorn"], fstir:["fstir","fmixed"], fpeas:["fpeas","fmixed"], fcorn:["fcorn","ccorn","fmixed"], ccorn:["ccorn","fcorn"],
  bouil:["bouil","broth"], broth:["broth","bouil"], corntort:["corntort","flourtort"], flourtort:["flourtort","corntort"], ctom:["ctom","tsauce"], tsauce:["tsauce","ctom"],
  olive:["olive","oil"], tomato:["tomato","ctom"]
};

/* recipe: [id, amount text, fraction of the package used] */
const TYPES = [["all","✨","All"],["mains","","Meat mains"],["veggie","","Veggie"],["seafood","","Seafood"],["bowls","","Rice & bowls"],["pasta","","Pasta & noodles"],["soups","","Soups & stews"],["handheld","","Tacos & handhelds"],["breakfast","","Breakfast"],["skillet","","Skillets"]];
const LOCAL_RECIPES = [
 {id:"burrito-bowls",name:"Black Bean Burrito Bowls",type:"bowls",e:["🍚","🫘","🌽"],c:["#FFB86B","#FF6B3D"],serves:4,min:30,veg:1,onepan:1,
  blurb:"Meal-prep hero: four lunches out of one skillet and a pot of rice.",
  ing:[["rice","1 cup dry",.22],["bbeans","2 cans, drained",2],["fcorn","1½ cups",.6],["onion","1, diced",.17],["taco","1 packet",1],["salsa","1 cup",.5],["cheddar","1 cup",.5],["oil","1 tbsp",.01]],
  steps:[["Start the rice","Rinse 1 cup rice, add 2 cups water and a pinch of salt. Boil, cover, and simmer on low. Don't peek.",18],["Soften the onion","While the rice cooks, heat oil in a skillet over medium and cook the onion until soft.",5],["Build the filling","Add the beans, corn, taco seasoning and ½ cup water. Simmer, stirring, until it thickens.",6],["Bowl it up","Fluff the rice. Layer rice, bean mix, salsa and cheese into 4 bowls or containers.",0],["Pack the rest","Eat one now. The rest keep 4 days in the fridge; microwave 2 minutes.",0]]},
 {id:"egg-fried-rice",name:"Crispy Egg Fried Rice",type:"bowls",e:["🍳","🍚","🫛"],c:["#FFE08A","#FFA94D"],serves:3,min:25,veg:1,onepan:1,
  blurb:"Leftover rice + eggs + frozen veg. The best 80¢ you'll spend all week.",
  ing:[["rice","1 cup dry",.22],["eggs","4",.33],["fmixed","1½ cups",.6],["soy","3 tbsp",.15],["garlic","2 cloves",.2],["oil","2 tbsp",.02]],
  steps:[["Cook (or grab leftover) rice","Cold leftover rice fries best. Cooking fresh? Make it, then spread it on a plate for 10 minutes to dry out.",18],["Scramble the eggs","Heat 1 tbsp oil in a big pan over medium-high. Scramble the eggs until just set, then slide them onto a plate.",2],["Fry the veg & garlic","Add the rest of the oil, the minced garlic and the frozen veg straight from the bag. Cook until hot.",4],["Crisp the rice","Add the rice, press it flat and leave it alone so the bottom crisps. Stir and repeat once.",4],["Sauce & serve","Stir in the soy sauce and the eggs. Taste, add more soy if it needs it.",0]]},
 {id:"spaghetti-meat",name:"Weeknight Spaghetti & Meat Sauce",type:"pasta",e:["🍝","🍅","🥩"],c:["#FF8A65","#D84315"],serves:4,min:30,
  blurb:"Half a pound of beef goes a long way when the sauce does the heavy lifting.",
  ing:[["spag","1 lb",1],["gbeef","½ lb",.5],["psauce","1 jar (24 oz)",1],["onion","1, diced",.17],["garlic","3 cloves",.3],["italian","1 tsp",.05]],
  steps:[["Boil the water","Fill a big pot with water, salt it well, and bring it to a boil.",0],["Brown the beef","In a skillet, cook the beef and onion over medium-high, breaking it up, until no pink is left.",8,"160°F"],["Garlic & sauce","Stir in the garlic for 30 seconds, then the pasta sauce and Italian seasoning. Simmer while the pasta cooks.",10],["Cook the pasta","Cook the spaghetti until just tender. Save a mug of pasta water, then drain.",10],["Toss together","Toss the pasta in the sauce with a splash of pasta water until glossy.",0]]},
 {id:"chickpea-stew",name:"Smoky Chickpea & Spinach Stew",type:"soups",e:["🫘","🥬","🍅"],c:["#C5E17A","#5E9C33"],serves:4,min:25,veg:1,onepan:1,
  blurb:"Cozy, smoky and filling, from cans you can keep under your bed.",
  ing:[["chick","2 cans, drained",2],["ctom","1 can",1],["fspin","1 bag",1],["onion","1, diced",.17],["garlic","3 cloves",.3],["cumin","1 tsp",.06],["paprika","1 tsp",.06],["bouil","1 cube",.04],["rice","1 cup dry, to serve",.22]],
  steps:[["Start the rice","1 cup rice + 2 cups water. Boil, cover, simmer on low.",18],["Toast the spices","In a pot, soften the onion in a little oil, then add garlic, cumin and paprika for 30 seconds.",6],["Simmer the stew","Add chickpeas, tomatoes, the bouillon cube and 1 cup water. Simmer, mashing a few chickpeas to thicken it.",10],["Wilt the spinach","Stir in the frozen spinach and cook until it's hot all the way through.",3],["Serve","Spoon over rice. Hot sauce on top if you've got it.",0]]},
 {id:"peanut-noodles",name:"Peanut Ramen Noodles",type:"noodles",e:["🍜","🥜","🥦"],c:["#FFD180","#C77C2E"],serves:3,min:15,veg:1,
  blurb:"Ditch the flavor packet. Peanut butter + soy makes ramen taste like takeout.",
  ing:[["ramen","3 packs (skip the packets)",3],["pb","3 tbsp",.1],["soy","2 tbsp",.1],["sriracha","1–2 tsp",.02],["fbroc","1 bag",1],["garlic","1 clove",.1]],
  steps:[["Whisk the sauce","In a mug, stir peanut butter, soy sauce, sriracha, minced garlic and 3 tbsp hot water until smooth.",0],["Boil noodles + broccoli","Boil the noodles and frozen broccoli together in one pot.",3],["Drain & toss","Drain, keeping a splash of water. Toss everything with the sauce until glossy.",0],["Hot or cold","Good either way. Cold leftovers make a great lunch.",0]]},
 {id:"teriyaki-chicken",name:"Teriyaki Chicken Stir-Fry",type:"bowls",e:["🍗","🫑","🍚"],c:["#FFAB76","#B7472A"],serves:4,min:25,onepan:1,
  blurb:"Sticky, sweet and done before the delivery app would even show up.",
  ing:[["chbreast","1 lb, cubed",1],["fstir","1 bag",1],["teri","½ cup",.4],["rice","1½ cups dry",.33],["garlic","2 cloves",.2],["oil","1 tbsp",.01]],
  steps:[["Start the rice","1½ cups rice + 3 cups water. Boil, cover, simmer on low.",18],["Sear the chicken","Heat oil in a big pan over medium-high. Cook the chicken, turning, until no pink is left in the thickest piece.",7,"165°F inside"],["Add the veg","Add garlic and the frozen stir-fry veg. Cook until hot and a little charred.",5],["Glaze","Pour in the teriyaki and toss for a minute until sticky.",1],["Serve","Pile over rice. Packs into 4 lunches.",0]]},
 {id:"lentil-joes",name:"Lentil Sloppy Joes",type:"handheld",e:["🫘","🍞","🫑"],c:["#E6A57E","#8D4B2B"],serves:4,min:35,veg:1,onepan:1,
  blurb:"All the messy, saucy joy of a sloppy joe for about a dollar.",
  ing:[["lentils","1 cup dry",.45],["tsauce","1 can",1],["onion","1, diced",.17],["pepper","1, diced",1],["chili","1 tsp",.05],["bbq","2 tbsp",.11],["bread","8 slices",.5]],
  steps:[["Simmer the lentils","Rinse the lentils, cover with 3 cups water and simmer until soft. Drain any extra water.",20],["Cook onion & pepper","Meanwhile, soften the onion and pepper in a little oil.",6],["Make it sloppy","Add the lentils, tomato sauce, BBQ sauce and chili powder. Simmer until thick.",5],["Toast & pile","Toast the bread and spoon the filling on top. Napkins required.",0]]},
 {id:"tuna-pasta",name:"Lemony Tuna & Pea Pasta",type:"pasta",e:["🍝","🐟","🍋"],c:["#B3E5FC","#4FA3D1"],serves:4,min:15,
  blurb:"Pantry-only dinner that tastes way fancier than two cans of tuna.",
  ing:[["penne","1 lb",1],["tuna","2 cans",2],["fpeas","1½ cups",.6],["butter","2 tbsp",.06],["lemon","2 tbsp",.13],["garpow","½ tsp",.03]],
  steps:[["Boil the pasta","Cook the penne in salted water. Toss in the frozen peas for the last 2 minutes.",10],["Save water & drain","Scoop out a mug of pasta water, then drain.",0],["Toss it all","Back in the pot: butter, garlic powder, drained tuna, lemon juice and a splash of pasta water. Toss until creamy.",2],["Season","Lots of black pepper. Taste and add salt or more lemon.",0]]},
 {id:"potato-hash",name:"Cheesy Potato & Egg Hash",type:"skillet",e:["🥔","🍳","🧀"],c:["#FFE0A3","#E0A43A"],serves:2,min:30,veg:1,onepan:1,
  blurb:"Breakfast for dinner, crispy edges, melty cheese. No notes.",
  ing:[["potato","1 lb, cubed",1],["eggs","4",.33],["onion","1, diced",.17],["pepper","½, diced",.5],["cheddar","½ cup",.25],["paprika","½ tsp",.03],["oil","2 tbsp",.02]],
  steps:[["Crisp the potatoes","Cut the potatoes small. Fry in oil over medium, covered for the first 5 minutes, until a fork slides in and the edges are golden.",14],["Add onion & pepper","Stir in the onion, pepper, paprika and a pinch of salt. Cook until soft.",5],["Crack in eggs","Make 4 little wells, crack an egg into each, cover and cook until the whites are set.",5],["Cheese it","Scatter the cheese on top and cover for 1 more minute.",1]]},
 {id:"ramen-soup",name:"Chicken & Egg Ramen Soup",type:"noodles",e:["🍜","🥚","🥬"],c:["#FFE9C7","#E58E3B"],serves:2,min:15,onepan:1,
  blurb:"Upgraded instant ramen with a jammy egg. Sick-day approved.",
  ing:[["ramen","2 packs",2],["bouil","2 cubes",.08],["eggs","2",.17],["cchicken","½ can",.5],["fspin","½ bag",.5],["soy","1 tbsp",.05]],
  steps:[["Make the broth","Bring 4 cups water and 2 bouillon cubes to a boil.",4],["Soft-boil the eggs","Lower in the eggs and cook 6½ minutes, then move them to cold water.",7],["Noodles & greens","Add the noodles, spinach and chicken. Cook until the noodles are soft.",3],["Finish","Stir in the soy sauce. Peel and halve the eggs on top.",0]]},
 {id:"quesadillas",name:"Bean & Cheese Quesadillas",type:"handheld",e:["🫓","🧀","🫘"],c:["#FFD54F","#F57C00"],serves:4,min:15,veg:1,
  blurb:"Crispy, melty, dunkable. Ready in the time it takes to find your keys.",
  ing:[["flourtort","8 tortillas",.8],["refried","1 can",1],["cheddar","1½ cups",.75],["salsa","½ cup",.25],["cumin","½ tsp",.03]],
  steps:[["Season the beans","Stir the cumin into the refried beans. Microwave 1 minute so they spread easily.",1],["Fill","Spread beans on half of each tortilla, add cheese, fold in half.",0],["Toast","Cook in a dry pan over medium until golden and melty, flipping once.",3],["Slice & dip","Cut into wedges and dunk in salsa.",0]]},
 {id:"turkey-taco-skillet",name:"Turkey Taco Rice Skillet",type:"skillet",e:["🦃","🍚","🌮"],c:["#FFAB91","#C62828"],serves:4,min:30,onepan:1,
  blurb:"Rice cooks right in the sauce. One pan to wash. You're welcome.",
  ing:[["gturkey","1 lb",1],["rice","1 cup dry",.22],["bbeans","1 can",1],["ctom","1 can",1],["taco","1 packet",1],["bouil","1 cube",.04],["cheddar","½ cup",.25]],
  steps:[["Brown the turkey","Cook the turkey in a big skillet with a lid, breaking it up, until no pink is left.",7,"165°F"],["Add everything","Stir in the uncooked rice, beans, tomatoes, taco seasoning, bouillon and 2 cups water.",0],["Simmer covered","Bring to a boil, cover, turn to low and let the rice cook in the sauce.",20],["Cheese & rest","Sprinkle the cheese, cover 2 minutes off the heat. Done.",2]]},
 {id:"sausage-cabbage",name:"Sausage, Cabbage & Potato Skillet",type:"skillet",e:["🌭","🥬","🥔"],c:["#D7CCC8","#8D6E63"],serves:4,min:30,onepan:1,
  blurb:"Cabbage is the cheapest veg in the store and this is how to make it delicious.",
  ing:[["sausage","12 oz",1],["cabbage","½ head, sliced",1.5],["potato","1 lb",1],["onion","1, sliced",.17],["paprika","1 tsp",.06]],
  steps:[["Brown the sausage","Slice or crumble it and brown in a big pan. Scoop it out, leave the fat.",6,"160°F"],["Cook the potatoes","Add cubed potatoes, cover and cook in the fat, stirring sometimes.",10],["Add cabbage & onion","Add the cabbage, onion, paprika and a pinch of salt. Cook until soft and a bit browned.",8],["Back in","Return the sausage, toss and taste.",0]]},
 {id:"tofu-bowls",name:"Crispy Sriracha Tofu Bowls",type:"bowls",e:["🍢","🥦","🍚"],c:["#C8E6C9","#2E7D32"],serves:3,min:30,veg:1,
  blurb:"Press it, crisp it, sauce it. Tofu skeptics have been converted.",
  ing:[["tofu","1 block",1],["rice","1 cup dry",.22],["fbroc","1 bag",1],["soy","3 tbsp",.15],["sriracha","1 tbsp",.03],["garlic","2 cloves",.2],["oil","2 tbsp",.02]],
  steps:[["Start the rice","1 cup rice + 2 cups water. Boil, cover, simmer on low.",18],["Press the tofu","Wrap the block in paper towels and press under a heavy pan for 10 minutes. Cube it.",0],["Crisp the tofu","Fry in oil over medium-high, turning, until golden on most sides.",9],["Broccoli & sauce","Add the broccoli and garlic until hot. Stir soy and sriracha together and toss.",4],["Bowl it","Rice, tofu, broccoli. Extra sriracha for the brave.",0]]},
 {id:"shakshuka",name:"Eggs in Spicy Tomato Sauce",type:"skillet",e:["🍳","🍅","🫑"],c:["#FFCCBC","#E64A19"],serves:2,min:25,veg:1,onepan:1,
  blurb:"Shakshuka-style eggs poached in a smoky tomato sauce. Bread required.",
  ing:[["eggs","4",.33],["ctom","1 can",1],["onion","1, diced",.17],["pepper","1, diced",1],["garlic","2 cloves",.2],["cumin","½ tsp",.03],["paprika","1 tsp",.06],["bread","4 slices",.25]],
  steps:[["Soften the veg","Cook the onion and pepper in a little oil until soft.",6],["Spice it","Add the garlic, cumin and paprika for 30 seconds.",1],["Simmer the tomatoes","Pour in the tomatoes and simmer until slightly thick.",6],["Poach the eggs","Make 4 wells, crack in the eggs, cover and cook until the whites set.",6],["Dunk","Toast the bread and dip it in.",0]]},
 {id:"stovetop-mac",name:"5-Ingredient Stovetop Mac",type:"pasta",e:["🧀","🍝","🥦"],c:["#FFF59D","#F9A825"],serves:4,min:15,veg:1,onepan:1,
  blurb:"Creamier than the blue box, sneaks in a bag of broccoli.",
  ing:[["elbow","1 lb",1],["cheddar","2 cups",1],["milk","1½ cups",.1],["butter","2 tbsp",.06],["fbroc","1 bag",1]],
  steps:[["Pasta + broccoli","Boil the macaroni in salted water; add the frozen broccoli for the last 3 minutes. Drain.",8],["Make it creamy","Back in the pot over low: butter and milk until steaming.",1],["Melt the cheese","Off the heat, stir in the cheese a handful at a time until smooth.",0],["Season","Pepper and a pinch of salt. Hot sauce is a great move.",0]]},
 {id:"fajita-tacos",name:"Chicken Fajita Tacos",type:"handheld",e:["🌮","🍗","🫑"],c:["#FFCC80","#EF6C00"],serves:4,min:25,
  blurb:"Taco Tuesday on any day, with charred peppers and sizzling chicken.",
  ing:[["chbreast","1 lb, sliced",1],["pepper","2, sliced",2],["onion","1, sliced",.17],["corntort","12 tortillas",.4],["chili","1 tsp",.05],["cumin","1 tsp",.06],["salsa","¼ cup",.125],["oil","1 tbsp",.01]],
  steps:[["Season the chicken","Toss the sliced chicken with chili powder, cumin and a big pinch of salt.",0],["Sear","Cook in a hot oiled pan until browned and no pink is left.",6,"165°F inside"],["Char the veg","Add the peppers and onion; cook until soft with some black edges.",5],["Warm tortillas","30 seconds per side in a dry pan.",1],["Load up","Fill, top with salsa, eat over the pan.",0]]}
];

/* Starter packs are built backward from three DormDish recipes each, so every pack unlocks real dinners. */
const PACKS = [
 {id:"dorm",name:"Dorm starter",d:"Ramen, rice, eggs, peanut butter, frozen veg",items:["ramen","rice","eggs","pb","soy","sriracha","garlic","fmixed","fbroc","fspin","bouil","cchicken"]},
 {id:"taco",name:"Taco night",d:"Tortillas, beans, cheese, salsa, chicken",items:["flourtort","refried","bbeans","cheddar","salsa","taco","cumin","chili","rice","fcorn","onion","pepper","chbreast"]},
 {id:"pasta",name:"Pasta lover",d:"Pasta, sauce, tuna, cheese, frozen veg",items:["spag","elbow","psauce","gbeef","onion","garlic","italian","tuna","fpeas","butter","lemon","cheddar","milk","fbroc"]},
 {id:"stir",name:"Stir-fry kit",d:"Rice, frozen veg, soy, teriyaki, tofu",items:["rice","fstir","fbroc","fmixed","soy","teri","sriracha","garlic","eggs","tofu","chbreast"]},
 {id:"veg",name:"Veggie budget",d:"Chickpeas, lentils, canned tomatoes, eggs",items:["chick","lentils","ctom","tsauce","fspin","onion","pepper","garlic","cumin","paprika","chili","bbq","bread","eggs","rice","bouil"]}
];
const COMMON = ["rice","spag","ramen","eggs","bbeans","pb","cheddar","onion","garlic","fbroc","fmixed","ctom","soy","psauce","salsa","taco","potato","bread","flourtort","chbreast","butter","hotsauce"];
/* ================ helpers ================ */
const $ = (s,el=document)=>el.querySelector(s);
const $$ = (s,el=document)=>[...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt = n => "$"+(Math.round(n*100)/100).toFixed(2);
const list = a => a.length<2 ? a.join("") : a.slice(0,-1).join(", ")+" and "+a[a.length-1];
function rankItems(q){
  const sc=i=>{ const n=i.name.toLowerCase(); if(n===q) return 0; if(n.startsWith(q)) return 1; if(new RegExp("\\b"+q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).test(n)) return 2+(n.endsWith(q)?0:.5); return 4; };
  return ITEMS.filter(i=>i.name.toLowerCase().includes(q)).sort((a,b)=>sc(a)-sc(b)||(STAPLES.has(a.id)-STAPLES.has(b.id))||(COMMON.includes(b.id)-COMMON.includes(a.id))||a.name.length-b.name.length);
}
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const LS = {
  get(k,d){ try{ const v=localStorage.getItem("dormdish_"+k); return v==null?d:JSON.parse(v); }catch(e){ return d; } },
  set(k,v){ try{ localStorage.setItem("dormdish_"+k,JSON.stringify(v)); }catch(e){} }
};
const buzz = ms => { try{ navigator.vibrate && navigator.vibrate(ms); }catch(e){} };

/* ================ dietary model ================ */
const TAGS = {
  meat:["chbreast","chthigh","gbeef","gturkey","pork","bacon","sausage","hotdog","cchicken","broth","bouil"],
  pork:["pork","bacon","sausage","hotdog"],
  fish:["tuna","salmon","tilapia"], shellfish:["shrimp"],
  dairy:["cheddar","milk","butter"], egg:["eggs","mayo","eggnood"],
  gluten:["spag","penne","elbow","rotini","eggnood","ramen","cous","flourtort","bread","pita","soy","teri","oats"],
  peanut:["pb"], soy:["tofu","soy","teri"],
  starch:["rice","jasmine","brownrice","spag","penne","elbow","rotini","eggnood","ramen","cous","quinoa","oats","potato","sweetp","corntort","flourtort","bread","pita","hashb","mashed","sugar"]
};
const TAGLABEL = {meat:"meat",pork:"pork",fish:"fish",shellfish:"shellfish",dairy:"dairy",egg:"egg",gluten:"gluten",peanut:"peanuts",soy:"soy",starch:"carbs"};
const tagOf = {}; Object.entries(TAGS).forEach(([t,ids])=>ids.forEach(id=>(tagOf[id]=tagOf[id]||[]).push(t)));
const DIETS = [
  {id:"vegetarian",label:"Vegetarian",d:"No meat or fish",block:["meat","fish","shellfish"]},
  {id:"vegan",label:"Vegan",d:"No meat, fish, dairy or eggs",block:["meat","fish","shellfish","dairy","egg"]},
  {id:"pescatarian",label:"Pescatarian",d:"Fish is OK, no meat",block:["meat"]},
  {id:"nopork",label:"No pork",d:"Skips pork, bacon & sausage",block:["pork"]},
  {id:"glutenfree",label:"Gluten-free",d:"No wheat pasta, bread or soy sauce",block:["gluten"]},
  {id:"dairyfree",label:"Dairy-free",d:"No milk, cheese or butter",block:["dairy"]},
  {id:"eggfree",label:"Egg-free",d:"No eggs or mayo",block:["egg"]},
  {id:"peanut",label:"Peanut allergy",d:"No peanuts or peanut butter",block:["peanut"]},
  {id:"soyfree",label:"Soy-free",d:"No tofu or soy sauce",block:["soy"]},
  {id:"shellfish",label:"Shellfish allergy",d:"No shrimp",block:["shellfish"]},
  {id:"lowcarb",label:"Low-carb",d:"Skips rice, pasta, bread & potatoes",block:["starch"]}
];
const SWAP = {
  chbreast:{to:"chick"}, chthigh:{to:"chick"}, cchicken:{to:"chick"}, gbeef:{to:"lentils"}, gturkey:{to:"bbeans"}, sausage:{to:"bbeans"}, hotdog:{to:"tofu"}, pork:{to:"tofu"},
  bacon:{text:"smoked paprika for the smoky flavor"}, tuna:{to:"chick"}, salmon:{to:"chick"}, tilapia:{to:"tofu"}, shrimp:{to:"tofu"},
  broth:{text:"veggie broth"}, bouil:{text:"a veggie bouillon cube"},
  cheddar:{text:"dairy-free cheese, or skip it"}, milk:{text:"oat milk"}, butter:{to:"oil"},
  eggs:{to:"tofu",text:"crumbled tofu, or skip the egg"}, mayo:{text:"vegan mayo"}, eggnood:{to:"rice"},
  spag:{text:"gluten-free pasta"}, penne:{text:"gluten-free pasta"}, elbow:{text:"gluten-free pasta"}, rotini:{text:"gluten-free pasta"},
  ramen:{text:"rice noodles"}, cous:{to:"quinoa"}, flourtort:{to:"corntort"}, bread:{text:"gluten-free bread or corn tortillas"}, pita:{to:"corntort"},
  soy:{text:"coconut aminos"}, teri:{text:"coconut aminos + a pinch of sugar"}, oats:{text:"certified gluten-free oats"},
  pb:{text:"sunflower seed butter"}, tofu:{to:"chick"}
};
const STARCH_SWAP = {rice:"cauliflower rice",jasmine:"cauliflower rice",brownrice:"cauliflower rice",quinoa:"cauliflower rice",cous:"cauliflower rice",spag:"zucchini noodles",penne:"zucchini noodles",elbow:"zucchini noodles",rotini:"zucchini noodles",eggnood:"zucchini noodles",ramen:"zucchini noodles",corntort:"lettuce wraps",flourtort:"lettuce wraps",bread:"lettuce wraps",pita:"lettuce wraps",potato:"roasted cauliflower",sweetp:"roasted cauliflower",hashb:"roasted cauliflower",mashed:"mashed cauliflower",oats:"chia pudding",sugar:"leave it out"};


/* ================ unified recipe model ================ */
const ACT_RX=[["drain",/\bdrain|strain|colander|rinse|sieve/i],["chop",/\bchop|dice|slice|mince|\bcut\b|finely|julienne|grate|peel|halve|quarter|shred/i],["whisk",/whisk|\bbeat\b|blend|food processor|blitz|pur[eé]e|mash/i],["knead",/knead|roll out|dough|shape into|form into|roll into|patties|\bstuff/i],["bake",/oven|bake|roast|grill|broil|preheat/i],["boil",/\bboil|simmer|poach|blanch|steam/i],["flip",/\bflip|turn over|both sides|each side|per side/i],["fry",/\bfry|saut[eé]|sear|brown|stir.fry|wok|skillet|crisp|heat (the )?oil|sizzle|\bcook in/i],["season",/season|sprinkle|scatter|drizzle|garnish|swap/i],["stir",/\bstir|mix|combine|toss|fold|\badd\b|pour|coat|spread|fill/i],["wait",/marinate|\brest|chill|leave to|set aside|\bcool|soak|press/i],["plate",/\bserve|plate|top with|divide|pile|bowl it|load up|enjoy|dunk|pack|eat /i]];
function detectAction(t){ let best="stir",pos=1e9; ACT_RX.forEach(([a,rx])=>{ const m=t.search(rx); if(m>-1&&m<pos){ best=a; pos=m; } }); return best; }
function normLocal(r){
  const ing=r.ing.map(([id,amt,u])=>({n:byId[id].name,m:amt,id,c:byId[id].price*u,t:tagOf[id]||[],o:STAPLES.has(id)?1:0}));
  return {id:r.id,name:r.name,type:r.type==="noodles"?"pasta":r.type,photo:PH.r[r.id],fb:"",serves:r.serves,min:r.min,blurb:r.blurb,oven:false,src:"dd",area:"",veg:!!r.veg,onepan:!!r.onepan,ing,
    steps:r.steps.map(([t,x,min,temp])=>({t,x,min:min||0,temp:temp||null,a:detectAction(t+" "+x)})),cost:ing.reduce((s,i)=>s+i.c,0)};
}
const DEFAULT_TARGET=2.5;
const VERB={slice:"chop",chop:"chop",dice:"chop",cut:"chop",mince:"chop",peel:"chop",grate:"chop",trim:"chop",heat:"fry",fry:"fry",saute:"fry",brown:"fry",sear:"fry",boil:"boil",simmer:"boil",bring:"boil",bake:"bake",roast:"bake",preheat:"bake",grill:"bake",place:"stir",add:"stir",stir:"stir",mix:"stir",combine:"stir",pour:"stir",whisk:"whisk",beat:"whisk",blend:"whisk",puree:"whisk",mash:"whisk",drain:"drain",rinse:"drain",strain:"drain",wash:"drain",season:"season",sprinkle:"season",drizzle:"season",serve:"plate",garnish:"plate",top:"plate",flip:"flip",turn:"flip",knead:"knead",roll:"knead",shape:"knead",form:"knead",marinate:"wait",leave:"wait",let:"wait",rest:"wait",set:"wait",refrigerate:"wait",chill:"wait",soak:"wait",transfer:"stir",put:"stir",toss:"stir",fold:"stir",spread:"stir",cover:"boil",reduce:"boil"};
function fixTemps(x){ if(/\d\s*°?\s*F\b/.test(x)) return x; return x.replace(/(\d{2,3})\s*(?:°|º|degrees)?\s*C\b(?![a-z])/g,(m,c)=>{ c=+c; if(c<90||c>260) return m; const f=Math.round((c*9/5+32)/5)*5; return `${f}°F (${c}°C)`; }); }
function stepInfo(x){
  const first=(x.split(/(?<=[.!?])\s+/)[0]||x).trim();
  const lead=first.replace(/^(then|now|next|meanwhile|finally|also|in (a|the) [^,]+,|once [^,]+,|when [^,]+,|after [^,]+,|using [^,]+,)\s*/i,"");
  const v=(lead.split(/\s+/)[0]||"").toLowerCase().replace(/[^a-z]/g,"");
  let a=VERB[v]||null; const conf=!!a;
  const clause=lead.split(/[,;:]| and | until | for about | for /)[0].replace(/[.!?]$/,"").trim(), w=clause.split(/\s+/);
  const t=(conf&&w.length>=2&&w.length<=6)?clause.charAt(0).toUpperCase()+clause.slice(1):null;
  if(!a) a=detectAction(first);
  if((a==="stir"||a==="fry")&&/\bbowl\b/i.test(first)&&!/\bpan\b|skillet|\bpot\b|\bheat/i.test(first)) a="whisk";
  return {t,a};
}
function cleanIng(i){
  let m=String(i.m||"").replace(/\s+/g," ").trim(); const prep=[];
  m=m.replace(/\b(finely |roughly |thinly |coarsely )?(chopped|diced|sliced|minced|grated|crushed|shredded|peeled|beaten|melted|softened|cubed|halved|cut into [a-z ]+)\b/gi,x=>{ prep.push(x.toLowerCase()); return ""; })
     .replace(/\b(tbs|tbls|tblsp|tbsp|tablespoons?)\b\.?/gi,"tbsp").replace(/\b(tsp|teaspoons?)\b\.?/gi,"tsp").replace(/\s+/g," ").trim();
  const n=String(i.n||"").trim(); return Object.assign({},i,{m,n:n.charAt(0).toUpperCase()+n.slice(1).toLowerCase(),p:prep.join(", ")});
}
function normMdb(r){
  const steps=r.steps.map((s,k)=>{ const x=fixTemps(s.x), inf=stepInfo(x); return Object.assign({},s,{x,t:inf.t||`Step ${k+1}`,g:!inf.t,a:inf.a}); });
  const area=r.area&&r.area!=="Unknown"?r.area:"";
  return {id:r.id,name:r.name,type:r.type,photo:"photos/"+r.id+".webp",fb:r.thumb?r.thumb+"/preview":"",serves:r.serves,min:r.min,
    blurb:`${area?`A ${area} ${r.cat.toLowerCase()} dish`:`A ${r.cat.toLowerCase()} dish`} with ${r.ing.length} ingredients, about ${r.min} minutes start to finish.`,oven:r.oven,src:"mdb",area,
    veg:!r.ing.some(i=>i.t.some(t=>t==="meat"||t==="fish"||t==="shellfish")),onepan:false,ing:r.ing.map(cleanIng),steps,cost:r.cost};
}
function normMdbOld(r){
  return {id:r.id,name:r.name,type:r.type,photo:"photos/"+r.id+".webp",fb:r.thumb?r.thumb+"/preview":"",serves:r.serves,min:r.min,
    blurb:(s=>s.charAt(0).toUpperCase()+s.slice(1))(`${r.area&&r.area!=="Unknown"?r.area+" ":""}${r.cat.toLowerCase()} dish with ${r.ing.length} ingredients${r.oven?". Needs an oven":""}.`),oven:r.oven,src:"mdb",area:r.area==="Unknown"?"":r.area,
    veg:!r.ing.some(i=>i.t.some(t=>t==="meat"||t==="fish"||t==="shellfish")),onepan:false,ing:r.ing,steps:r.steps,cost:r.cost};
}
const MDB = window.MDB||[];
const RECIPES=[...LOCAL_RECIPES.map(normLocal),...MDB.map(normMdb)];
const rById=Object.fromEntries(RECIPES.map(r=>[r.id,r]));
const typeLabel = k => (TYPES.find(x=>x[0]===k)||[,,"Dinner"])[2];

/* ================ state ================ */
const state = {
  tab:"home",
  pantry:new Set((LS.get("pantry",[])||[]).filter(id=>byId[id])),
  mix:(LS.get("mix",[])||[]).filter(id=>byId[id]),
  budget:Object.assign({weekly:"",nights:5,perPlate:""},LS.get("budget",{})),
  sound:LS.get("sound",false),
  list:(LS.get("list",[])||[]).filter(l=>l&&l.key), left:LS.get("left",{})||{}, plan:LS.get("plan",null), split:1, skip:0, kitOnly:true, fopen:{},
  favs:new Set(LS.get("favs",[])),
  profiles:LS.get("profiles",null)||[{id:"p1",name:"",diets:[],avoid:[],kit:{microwave:true,burner:true,oven:false,blender:false}}],
  active:LS.get("active","p1"),
  q:"", cat:"all", rq:"", rtype:"all", rfilter:"all", rsort:"match", showAll:false, maxTime:0, rlimit:36, rkey:"",
  ideas:null, thinking:false
};
const prof = () => state.profiles.find(p=>p.id===state.active) || state.profiles[0];
let _ver=0;
function save(){ _ver++; LS.set("pantry",[...state.pantry]); LS.set("mix",state.mix); LS.set("budget",state.budget); LS.set("sound",state.sound); LS.set("favs",[...state.favs]); LS.set("profiles",state.profiles); LS.set("active",state.active); LS.set("list",state.list); LS.set("left",state.left); LS.set("plan",state.plan); }
function target(){
  const w=parseFloat(state.budget.weekly), m=parseFloat(state.budget.perPlate);
  const fw=w>0?w/state.budget.nights:null, fm=m>0?m:null;
  if(fw!=null&&fm!=null) return {v:Math.min(fw,fm),why:fw<fm?"week":"meal"};
  if(fw!=null) return {v:fw,why:"week"}; if(fm!=null) return {v:fm,why:"meal"};
  return {v:DEFAULT_TARGET,why:"default"};
}
const hasItem = id => STAPLES.has(id) || (EQUIV[id]||[id]).some(x=>state.pantry.has(x));
const rCost = r => r.cost;
const rPer = r => rCost(r)/r.serves;
const _mm=new Map(); let _mmV=-1;
function match(r){
  if(_mmV!==_ver){ _mm.clear(); _mmV=_ver; } if(_mm.has(r.id)) return _mm.get(r.id);
  const need=r.ing.filter(i=>!i.o), missing=need.filter(i=>!(i.id&&hasItem(i.id)));
  const out={need:need.length, have:need.length-missing.length, missing, ready:state.pantry.size>0&&missing.length===0}; _mm.set(r.id,out); return out;
}
function blockedTags(){ const s=new Set(); prof().diets.forEach(d=>{ const D=DIETS.find(x=>x.id===d); if(D) D.block.forEach(b=>s.add(b)); }); return s; }
function conflicts(id){ const b=blockedTags(), out=(tagOf[id]||[]).filter(t=>b.has(t)).map(t=>TAGLABEL[t]); if(prof().avoid.includes(id)) out.push("on your avoid list"); return out; }
const dietOK = id => !conflicts(id).length;
function swapFor(id){
  const b=blockedTags();
  if((tagOf[id]||[]).includes("starch") && b.has("starch")) return {label:STARCH_SWAP[id]||"extra veg"};
  const s=SWAP[id]; if(!s) return null;
  if(s.to && dietOK(s.to)) return {to:s.to,label:byId[s.to].name.toLowerCase()};
  if(s.text) return {label:s.text};
  return null;
}
const GEN_SWAP={meat:"beans, chickpeas or tofu",pork:"chicken or beans",fish:"chickpeas or tofu",shellfish:"chickpeas or tofu",dairy:"a dairy-free alternative",egg:"leave it out, or use a flax egg",gluten:"a gluten-free version",peanut:"sunflower seeds or seed butter",soy:"coconut aminos",starch:"cauliflower rice or extra veg"};
const _dc=new Map(); let _dcV=-1;
function dietCheck(r){
  if(_dcV!==_ver){ _dc.clear(); _dcV=_ver; } if(_dc.has(r.id)) return _dc.get(r.id);
  const b=blockedTags(), avoid=prof().avoid, conf=[];
  r.ing.forEach((i,idx)=>{
    const tags=(i.t||[]).filter(t=>b.has(t)); if(i.id&&avoid.includes(i.id)) tags.push("avoid"); if(!tags.length) return;
    const why=tags.map(t=>t==="avoid"?"on your avoid list":TAGLABEL[t]); let swap=null;
    if(r.src==="dd" && i.id) swap=swapFor(i.id);
    else {
      const words=i.n.toLowerCase().split(/\s+/).filter(w=>w.length>3), key=words[words.length-1]||i.n.toLowerCase();
      const animal=tags.some(t=>t==="meat"||t==="pork"||t==="fish"||t==="shellfish") && !/stock|broth|bouillon|sauce|gelatin/i.test(i.n);
      const primary=r.name.toLowerCase().includes(key) || (animal && idx<4) || (tags.includes("starch") && idx<2 && !i.o);
      if(!primary){ if(/stock|broth|bouillon/i.test(i.n)) swap={label:"veggie stock"}; else if(i.o) swap={label:"leave it out"}; else swap={label:tags[0]==="avoid"?"leave it out":(GEN_SWAP[tags.find(t=>t!=="avoid")]||"leave it out")}; }
    }
    conf.push({i,why,swap});
  });
  const hard=conf.filter(c=>!c.swap), out={conf, ok:!conf.length, swaps:conf.length&&!hard.length, blocked:hard.length>0};
  _dc.set(r.id,out); return out;
}
const hasDiet = () => prof().diets.length>0 || prof().avoid.length>0;
const dietName = () => prof().diets.length ? prof().diets.map(d=>DIETS.find(x=>x.id===d).label).join(", ") : (prof().avoid.length?"Avoiding "+prof().avoid.length+" items":"Any diet");
const visibleRecipes = () => RECIPES.filter(r=>state.showAll || !dietCheck(r).blocked);
/* ================ sound (Web Audio, no files needed) ================ */
const Sfx = (()=>{
  let ctx=null, master=null;
  function ensure(){
    if(!ctx){ const AC=window.AudioContext||window.webkitAudioContext; if(!AC) return null; ctx=new AC(); master=ctx.createGain(); master.gain.value=.6; master.connect(ctx.destination); }
    if(ctx.state==="suspended") ctx.resume();
    return ctx;
  }
  function tone(f1,f2,dur,type="sine",vol=.3,delay=0){
    if(!state.sound) return; const c=ensure(); if(!c) return;
    const t=c.currentTime+delay+.005, o=c.createOscillator(), g=c.createGain();
    o.type=type; o.frequency.setValueAtTime(f1,t); if(f2) o.frequency.exponentialRampToValueAtTime(f2,t+dur);
    g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+.012); g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t+dur+.05);
  }
  function noise(dur,freq,vol,delay=0,q=.8,crackle=false){
    if(!state.sound) return; const c=ensure(); if(!c) return;
    const n=Math.floor(c.sampleRate*dur), buf=c.createBuffer(1,n,c.sampleRate), d=buf.getChannelData(0);
    for(let i=0;i<n;i++) d[i]=(Math.random()*2-1)*(crackle&&Math.random()<.015?1:.35);
    const s=c.createBufferSource(); s.buffer=buf;
    const f=c.createBiquadFilter(); f.type="bandpass"; f.frequency.value=freq; f.Q.value=q;
    const g=c.createGain(), t=c.currentTime+delay+.005;
    g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+.05); g.gain.setValueAtTime(vol,t+dur*.7); g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t+dur+.05);
  }
  return {
    unlock(){ if(state.sound) ensure(); },
    tap(){ tone(560,420,.06,"sine",.12); },
    tab(){ tone(740,980,.07,"triangle",.1); },
    pop(){ tone(320,980,.1,"sine",.32); tone(1500,2100,.05,"triangle",.06,.03); },
    unpop(){ tone(760,240,.12,"sine",.22); },
    pantry(){ tone(523,0,.12,"triangle",.16); tone(784,0,.16,"triangle",.16,.07); },
    whoosh(){ noise(.3,900,.14,0,.5); },
    sizzle(d=1.6){ noise(d,5200,.12,0,1.1,true); noise(d,2400,.05,.05,.9); },
    chime(){ [523.25,659.25,783.99,1046.5].forEach((f,i)=>tone(f,0,.4,"sine",.2,i*.08)); },
    ding(){ [0,.55,1.1].forEach(dl=>{ tone(1318.5,0,.7,"sine",.28,dl); tone(2637,0,.4,"sine",.06,dl); }); },
    done(){ [392,523.25,659.25,783.99,1046.5,1318.5].forEach((f,i)=>tone(f,0,.55,"triangle",.15,i*.09)); },
    page(){ noise(.12,2600,.08,0,.7); tone(880,0,.05,"sine",.05); }
  };
})();
document.addEventListener("pointerdown",()=>Sfx.unlock(),{once:true,capture:true});
document.addEventListener("keydown",()=>Sfx.unlock(),{once:true,capture:true});

let toastT;
function toast(msg){ const t=$("#toast"), host=$("#cook").open?$("#cook"):$("#sheet").open?$("#sheet"):document.body; if(t.parentNode!==host) host.appendChild(t); t.textContent=msg; t.classList.add("on"); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove("on"),1900); }
function confetti(){
  if(reduceMotion) return;
  const cv=$("#confetti"), cx=cv.getContext("2d"), dpr=window.devicePixelRatio||1;
  cv.width=innerWidth*dpr; cv.height=innerHeight*dpr; cx.scale(dpr,dpr);
  const cols=["#FFD60A","#14161A","#C8102E","#0E6E37","#2A62B8","#FFFFFF"];
  const P=Array.from({length:140},()=>({x:innerWidth/2+(Math.random()-.5)*120,y:innerHeight*.45,vx:(Math.random()-.5)*14,vy:-Math.random()*16-6,s:Math.random()*8+5,r:Math.random()*6,vr:(Math.random()-.5)*.4,c:cols[Math.random()*cols.length|0],sh:Math.random()<.5}));
  const t0=performance.now();
  (function frame(now){
    const t=now-t0; cx.clearRect(0,0,innerWidth,innerHeight);
    P.forEach(p=>{ p.vy+=.45; p.vx*=.99; p.x+=p.vx; p.y+=p.vy; p.r+=p.vr; cx.save(); cx.translate(p.x,p.y); cx.rotate(p.r); cx.globalAlpha=Math.max(0,1-t/2600); cx.fillStyle=p.c; if(p.sh) cx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2); else {cx.beginPath(); cx.arc(0,0,p.s/2.4,0,7); cx.fill();} cx.restore(); });
    if(t<2600) requestAnimationFrame(frame); else cx.clearRect(0,0,innerWidth,innerHeight);
  })(t0);
}
/* ================ kitchen equipment ================ */
const KIT=[["microwave","Microwave","Heat, steam, melt"],["burner","Stovetop burner","Pot or pan on a burner or hot plate"],["oven","Oven","Bake, roast, broil"],["blender","Blender","Blend or purée"]];
const KITNAME=Object.fromEntries(KIT.map(k=>[k[0],k[1].toLowerCase().replace("stovetop ","")]));
const DEFAULT_KIT={microwave:true,burner:true,oven:false,blender:false};
const kit=()=>Object.assign({},DEFAULT_KIT,prof().kit||{});
function needsOf(r){
  if(r._needs) return r._needs;
  const t=r.steps.map(s=>s.t+" "+s.x).join(" ").toLowerCase();
  return r._needs={oven:!!r.oven||/\boven\b|\bbake|\broast|\bbroil|preheat/.test(t),blender:/\bblend|food processor|blitz|liquidi[sz]e|pur[eé]e/.test(t),burner:/boil|simmer|\bfry|fried|saut|\bpan\b|skillet|\bpot\b|stove|\bheat|wok|\bsear|\bbrown|poach|\bcook/.test(t),microwave:/microwave/.test(t)};
}
function kitMissing(r){ const k=kit(), n=needsOf(r); return ["oven","blender","burner"].filter(e=>n[e]&&!k[e]); }
const kitOK = r => !kitMissing(r).length;
const usable = r => !dietCheck(r).blocked && kitOK(r);
function kitSummary(){ const k=kit(), on=KIT.filter(x=>k[x[0]]).map(x=>KITNAME[x[0]]); return on.length?list(on):"no equipment set"; }

/* ================ use-it-up (opened / leftover food) ================ */
const USE_DAYS={veg:4,protein:3,base:5,flavor:30};
const today0=()=>{ const d=new Date(); d.setHours(0,0,0,0); return d; };
const isoDay=d=>d.toISOString().slice(0,10);
function daysLeft(id){ const s=state.left[id]; if(!s) return null; return Math.round((new Date(s+"T00:00:00")-today0())/864e5); }
const DOW=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
function useByLabel(id){ const d=daysLeft(id); if(d==null) return ""; if(d<0) return "past use-by"; if(d===0) return "use today"; if(d===1) return "use by tomorrow"; return "use by "+DOW[new Date(state.left[id]+"T00:00:00").getDay()]; }
function soonIds(){ return Object.keys(state.left).filter(id=>state.pantry.has(id)&&daysLeft(id)!=null&&daysLeft(id)<=3).sort((a,b)=>daysLeft(a)-daysLeft(b)); }
function usesUp(r){ const soon=soonIds(); if(!soon.length) return []; return soon.filter(sid=>r.ing.some(i=>i.id&&(i.id===sid||(EQUIV[i.id]||[]).includes(sid)))); }

/* ================ costs, matching extras ================ */
const missCost = r => match(r).missing.reduce((s,i)=>s+(i.id&&byId[i.id]?byId[i.id].price:i.c),0);
const shortName = i => (i.id&&byId[i.id]?byId[i.id].short||byId[i.id].name:i.n).toLowerCase();
function pickScore(r){
  const m=match(r), t=target().v, p=rPer(r), d=dietCheck(r);
  let s=0; if(m.ready) s+=100; s-=missCost(r)*(state.pantry.size?6:1.5); if(r.src==="dd") s+=35; if(r.min<=30) s+=5; if(r.min>45) s-=40;
  if(d.ok) s+=3; if(p>t) s-=25; s-=p*5; s+=usesUp(r).length*30; return s;
}
function readyWith(extra){ return RECIPES.filter(r=>usable(r)&&r.ing.filter(i=>!i.o).every(i=>i.id&&(STAPLES.has(i.id)||(EQUIV[i.id]||[i.id]).some(x=>state.pantry.has(x)||extra.has(x))))).length; }

/* ================ shopping list ================ */
const AISLE_OF={broccoli:"Produce",carrot:"Produce",onion:"Produce",garlic:"Produce",pepper:"Produce",zucc:"Produce",spinach:"Produce",cabbage:"Produce",romaine:"Produce",tomato:"Produce",mush:"Produce",celery:"Produce",potato:"Produce",sweetp:"Produce",
  fbroc:"Frozen",fmixed:"Frozen",fspin:"Frozen",fpeas:"Frozen",fcorn:"Frozen",fstir:"Frozen",hashb:"Frozen",shrimp:"Frozen",tilapia:"Frozen",
  chbreast:"Meat",chthigh:"Meat",gbeef:"Meat",gturkey:"Meat",pork:"Meat",bacon:"Meat",sausage:"Meat",hotdog:"Meat",
  eggs:"Dairy & eggs",cheddar:"Dairy & eggs",milk:"Dairy & eggs",butter:"Dairy & eggs",tofu:"Dairy & eggs",
  bread:"Bakery & tortillas",pita:"Bakery & tortillas",corntort:"Bakery & tortillas",flourtort:"Bakery & tortillas"};
const AISLES=["Produce","Meat","Dairy & eggs","Frozen","Bakery & tortillas","Canned & dry","Sauces & spices","Other"];
const aisleOf = it => it.id ? (AISLE_OF[it.id] || (byId[it.id].cat==="flavor"?"Sauces & spices":"Canned & dry")) : "Other";
function listKey(i){ return i.id||("c:"+i.n.toLowerCase()); }
function listAdd(i, forName){
  const key=listKey(i); let x=state.list.find(l=>l.key===key);
  if(x){ if(forName&&!x.for.includes(forName)) x.for.push(forName); x.done=false; return false; }
  const it=i.id?byId[i.id]:null;
  state.list.push({key,id:i.id||null,name:it?it.name:i.n,price:it?it.price:Math.max(.25,+(i.c||0).toFixed(2)),unit:it?it.unit:"estimate",q:1,for:forName?[forName]:[],done:false});
  return true;
}
const listTotal = (onlyDone=false) => state.list.filter(l=>!onlyDone||l.done).reduce((s,l)=>s+l.price*l.q,0);
function addMissing(r, el){
  const m=match(r); let n=0;
  m.missing.forEach(i=>{ if(i.id&&STAPLES.has(i.id)) return; if(listAdd(i,r.name)) n++; });
  save(); Sfx.pop(); buzz(8);
  flyPhoto(el, r.photo, listTarget());
  toast(n?`Added ${n} item${n>1?"s":""} for ${r.name} · list total ${fmt(listTotal())}`:`Everything for ${r.name} is already on your list`);
  refresh();
}
function listText(){
  const by={}; state.list.forEach(l=>{ const a=aisleOf(l); (by[a]=by[a]||[]).push(l); });
  return `DormDish shopping list (about ${fmt(listTotal())})\n`+AISLES.filter(a=>by[a]).map(a=>`\n${a.toUpperCase()}\n`+by[a].map(l=>`${l.done?"[x]":"[ ]"} ${l.q>1?l.q+" × ":""}${l.name} (${l.unit}) ${fmt(l.price*l.q)}`).join("\n")).join("\n");
}
async function shareText(title, text, url){
  try{ if(navigator.share){ await navigator.share(url?{title,text,url}:{title,text}); return; } }catch(e){ if(e&&e.name==="AbortError") return; }
  try{ await navigator.clipboard.writeText(url?text+"\n"+url:text); toast("Copied. Paste it in a text or group chat."); }catch(e){ toast("Couldn't share from this browser"); }
}

/* ================ weekly plan ================ */
function planNeed(rs){
  const need={}, other=[];
  rs.forEach(r=>r.ing.forEach(i=>{ if(i.o) return;
    if(i.id&&byId[i.id]){ if(hasItem(i.id)) return; const key=(EQUIV[i.id]||[i.id]).find(x=>need[x]!=null)||i.id; need[key]=(need[key]||0)+i.c/byId[i.id].price; }
    else other.push({i,r}); }));
  return {need,other};
}
function planCost(rs){ const {need,other}=planNeed(rs); return Object.entries(need).reduce((s,[id,f])=>s+Math.max(1,Math.ceil(f-.02))*byId[id].price,0)+other.reduce((s,o)=>s+o.i.c,0); }
function planPool(){ let p=RECIPES.filter(r=>usable(r)&&r.min<=45); if(p.length<10) p=RECIPES.filter(usable); return p; }
function planPick(chosen, pool, seed){
  const base=planCost(chosen), types=chosen.map(r=>r.type); let best=null, bs=Infinity;
  pool.forEach((r,k)=>{ if(chosen.includes(r)) return;
    const marg=planCost([...chosen,r])-base, rep=types.filter(t=>t===r.type).length;
    const jit=((Math.sin((k+1)*(seed+1)*12.9898)*43758.5453)%1+1)%1*.9;
    const sc=marg/Math.max(1,r.serves/2)+rep*1.2+(r.src==="dd"?-.5:0)+jit;
    if(sc<bs){ bs=sc; best=r; } });
  return best;
}
function buildPlan(n, seed){ const pool=planPool(), chosen=[]; for(let k=0;k<n;k++){ const r=planPick(chosen,pool,seed+k); if(!r) break; chosen.push(r); } return chosen.map(r=>r.id); }
function planRecipes(){ return state.plan?state.plan.ids.map(id=>rById[id]).filter(Boolean):[]; }
function sharedMap(rs){
  const m={}; rs.forEach((r,k)=>r.ing.forEach(i=>{ if(!i.id||STAPLES.has(i.id)||i.o) return; const key=(EQUIV[i.id]||[i.id])[0]; (m[key]=m[key]||new Set()).add(k); }));
  return Object.fromEntries(Object.entries(m).filter(([,s])=>s.size>1).map(([k,s])=>[k,[...s]]));
}
function planDays(n){ const d=today0(); return Array.from({length:n},(_,k)=>{ const x=new Date(d); x.setDate(d.getDate()+k); return k===0?"Tonight":DOW[x.getDay()]; }); }

/* ================ motion (GSAP + Lenis) ================ */
const G = window.gsap || null;
let lenis=null;
if(G && window.Lenis){
  try{ lenis=new Lenis({autoRaf:false,anchors:true}); gsap.ticker.add(t=>lenis.raf(t*1000)); gsap.ticker.lagSmoothing(0); }catch(e){ lenis=null; }
}
const lockScroll = on => { if(lenis){ on?lenis.stop():lenis.start(); } document.documentElement.style.overflow = on ? "hidden" : ""; };
function bump(el){ if(!el) return; if(G&&!reduceMotion) gsap.fromTo(el,{scale:1},{scale:1.18,duration:.16,yoyo:true,repeat:1,ease:"power2.out"}); }
function flyPhoto(fromEl, src, toEl){
  if(!toEl || !toEl.offsetParent) return;
  if(!G || reduceMotion || !fromEl || !src || !fromEl.getBoundingClientRect){ bump(toEl); return; }
  const a=fromEl.getBoundingClientRect(), b=toEl.getBoundingClientRect(); if(!a.width) { bump(toEl); return; }
  const img=document.createElement("img"); img.className="flyer"; img.src=src; img.alt="";
  const sx=a.left+a.width/2-28, sy=a.top+a.height/2-28; img.style.left=sx+"px"; img.style.top=sy+"px";
  ($("dialog[open]")||document.body).appendChild(img);
  const dx=b.left+b.width/2-28-sx, dy=b.top+b.height/2-28-sy;
  gsap.timeline({onComplete:()=>{ img.remove(); bump(toEl); }})
    .fromTo(img,{scale:.5,autoAlpha:0},{scale:1,autoAlpha:1,duration:.18,ease:"power2.out"})
    .to(img,{x:dx,duration:.55,ease:"power2.inOut"},"<")
    .to(img,{y:dy,duration:.55,ease:"power3.in"},"<")
    .to(img,{scale:.3,duration:.55,ease:"power2.in"},"<");
}
function countTo(el,to){ if(!el) return; if(!G||reduceMotion){ el.textContent=fmt(to); return; }
  const o={v:parseFloat(String(el.textContent).replace(/[^0-9.]/g,""))||0}; gsap.to(o,{v:to,duration:.6,ease:"power2.out",onUpdate:()=>{ el.textContent=fmt(o.v); }}); }
function animateView(v){ if(!G||reduceMotion) return; gsap.fromTo(v,{autoAlpha:0,y:8},{autoAlpha:1,y:0,duration:.22,ease:"power2.out",clearProps:"opacity,visibility,transform"}); }
const visibleOf = sel => $$(sel).find(e=>e.offsetParent);
const listTarget = () => visibleOf('.pnav [data-tab="list"],.tabbar [data-tab="list"]');
const pantryTarget = () => visibleOf('.pnav [data-tab="pantry"],.tabbar [data-tab="pantry"]');
const mixTarget = () => visibleOf('.pnav [data-tab="mix"],.tabbar [data-tab="pantry"]');

/* ================ actions ================ */
const readyCount = () => RECIPES.filter(r=>match(r).ready && usable(r)).length;
function toggleMix(id, el){
  const i=state.mix.indexOf(id);
  if(i>-1){ state.mix.splice(i,1); Sfx.unpop(); }
  else { state.mix.push(id); Sfx.pop(); buzz(8); if(state.tab!=="mix") flyPhoto(el,PH.i[id],mixTarget()); toast(`${byId[id].name} added to your Mix${dietOK(id)?"":" (not in your diet)"}`); }
  state.ideas=null; save(); refresh();
}
function togglePantry(id, el){
  if(state.pantry.has(id)){ state.pantry.delete(id); delete state.left[id]; Sfx.unpop(); }
  else { const before=readyCount(); state.pantry.add(id); Sfx.pantry(); buzz(8); if(state.tab!=="pantry") flyPhoto(el,PH.i[id],pantryTarget()); celebrateIfNew(before); }
  save(); refresh();
}
function celebrateIfNew(before){ const after=readyCount(); if(after>before) setTimeout(()=>{ Sfx.chime(); toast(`${after-before} more recipe${after-before>1?"s":""} you can cook right now`); },250); }
function addPack(p){ const before=readyCount(); let n=0; p.items.forEach(id=>{ if(!state.pantry.has(id)){ state.pantry.add(id); n++; } }); save(); Sfx.pantry();
  const after=readyCount(); toast(n?`Added ${n} items from ${p.name}. ${after} recipe${after===1?"":"s"} ready to cook.`:`You already have everything in ${p.name}`); refresh(); if(after>before) Sfx.chime(); }
function toggleDiet(d){
  const p=prof(), i=p.diets.indexOf(d); if(i>-1) p.diets.splice(i,1); else p.diets.push(d);
  save(); Sfx.tap(); state.ideas=null; badges(); redrawSheet(); render(state.tab,true);
  const n=RECIPES.filter(r=>!dietCheck(r).blocked).length; toast(`${n} of ${RECIPES.length} recipes work for ${p.name||"you"}`);
}
function toggleKit(k){ const p=prof(); p.kit=Object.assign({},DEFAULT_KIT,p.kit||{}); p.kit[k]=!p.kit[k]; save(); Sfx.tap(); badges(); redrawSheet(); render(state.tab,true);
  const n=RECIPES.filter(kitOK).length; toast(`${n} recipes work with your ${kitSummary()}`); }

/* ================ tabs ================ */
const TABS=["home","recipes","pantry","mix","search","list","plan"];
const VIEWS={home:"Tonight",recipes:"Recipes",pantry:"Pantry",mix:"Mix ideas",search:"Prices",list:"Shopping list",plan:"Week plan"};
function go(tab, opts={}){
  const changed=tab!==state.tab; state.tab=tab;
  $$(".pnav [data-tab],.tabbar [data-tab]").forEach(b=>{ const on=b.dataset.tab===tab||(tab==="mix"||tab==="search")&&b.closest(".tabbar")&&b.dataset.tab==="pantry"; if(on) b.setAttribute("aria-current","page"); else b.removeAttribute("aria-current"); });
  $$(".view").forEach(v=>v.classList.remove("on"));
  const v=$("#v-"+tab); render(tab); v.classList.add("on");
  document.title = tab==="home" ? "DormDish Cheap Dinners" : VIEWS[tab]+" · DormDish";
  if(changed){ Sfx.tab(); if(lenis) lenis.scrollTo(0,{immediate:true}); else window.scrollTo(0,0); if(!opts.keepFocus){ const h=v.querySelector("h1"); if(h&&opts.user){ h.setAttribute("tabindex","-1"); h.focus({preventScroll:true}); } } }
  if(changed || opts.force) animateView(v);
}
function focusKey(el){ if(!el||!el.dataset) return null; const d=el.dataset; if(!d.act&&!el.id) return null; return {id:el.id,act:d.act,i:d.id,d:d.d,t:d.t,f:d.f,k:d.k,p:d.p,tab:d.tab}; }
function refocus(key, root){ if(!key) return; let el=key.id?document.getElementById(key.id):null;
  if(!el){ const sel=`[data-act="${key.act}"]`+["i:id","d:d","t:t","f:f","k:k","p:p","tab:tab"].map(x=>{ const [a,b]=x.split(":"); return key[a]!=null?`[data-${b}="${CSS.escape(key[a])}"]`:""; }).join(""); el=(root||document).querySelector(sel); }
  if(el&&el!==document.activeElement) el.focus({preventScroll:true}); }
function refresh(){ const ae=document.activeElement, v=$("#v-"+state.tab), key=v&&v.contains(ae)?focusKey(ae):null; render(state.tab,true); badges(); if(key) refocus(key,v); }
function render(tab,soft){ ({home:renderHome,recipes:renderRecipes,pantry:renderPantry,mix:renderMix,search:renderSearch,list:renderList,plan:renderPlan})[tab](soft); }
function badges(){
  const rc=readyCount();
  $$('[data-cnt="ready"]').forEach(e=>{ e.textContent=rc||""; e.setAttribute("aria-label",rc?`${rc} ready to cook`:""); });
  $$('[data-cnt="mix"]').forEach(e=>e.textContent=state.mix.length||"");
  $$('[data-cnt="pantry"]').forEach(e=>e.textContent=state.pantry.size||"");
  const open=state.list.filter(l=>!l.done).length; $$('[data-cnt="list"]').forEach(e=>{ e.textContent=open||""; e.setAttribute("aria-label",open?`${open} to buy`:""); });
  $("#budgetPill").textContent=fmt(target().v);
  const p=prof(); $("#avInit").textContent=(p.name||"?").trim().charAt(0).toUpperCase()||"?";
  $("#avName").textContent=p.name||"Set up profile"; $("#avDiet").textContent=dietName()+" · "+(kit().oven?"oven":"no oven");
  const sb=$("#soundBtn"); sb.setAttribute("aria-pressed",String(state.sound));
  sb.innerHTML=state.sound?'<svg class="i" viewBox="0 0 24 24"><path d="M4 9.5v5h4l5 4v-13l-5 4z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/></svg>':'<svg class="i" viewBox="0 0 24 24"><path d="M4 9.5v5h4l5 4v-13l-5 4z"/><path d="m17 9.5 5 5M22 9.5l-5 5"/></svg>';
}

/* ================ shared UI ================ */
const ICON = {
  clock:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  heart:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  check:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="width:14px;height:14px"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  cart:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 5h2l2.2 10.5h10.6L20.5 8H7"/><circle cx="9.5" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/></svg>',
  plus:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  search:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
  swap:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
  share:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 8l4-4 4 4"/><path d="M5 12v7h14v-7"/></svg>',
  play:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10-6.5z"/></svg>',
  x:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  flame:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21c-4 0-6.5-2.6-6.5-6 0-4 3.5-5.5 4-10 3 2 4 4 4 6 1-1 1.5-2 1.5-3 2 1.5 3.5 4 3.5 7 0 3.4-2.5 6-6.5 6z"/></svg>',
  spark:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></svg>',
  people:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3 19c.6-3.4 3-5 6-5s5.4 1.6 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14c2.6.2 4.4 1.8 5 4.5"/></svg>',
  calendar:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>'
};
const difficulty = r => (r.steps.length>=7 || r.ing.length>=11 || r.min>=50) ? "Medium" : "Easy";
function tagHTML(p,o={}){
  const c=Math.round(p*100), d=Math.floor(c/100), ct=String(c%100).padStart(2,"0"), unit=o.unit||"per plate";
  const amt=d===0?`<span class="dol">${c}</span><span class="cts" style="text-decoration:none">¢</span>`:`<span class="cur">$</span><span class="dol">${d}</span><span class="cts">${ct}</span>`;
  return `<span class="tag ${o.size||""}${o.over?" over":""}" role="img" aria-label="${fmt(p)} ${unit}${o.sub?", "+o.sub:""}${o.over?", over your budget":""}"${o.id?` id="${o.id}"`:""}><span class="amt">${amt}</span><span class="u">${o.over&&!o.noOver?"over budget":unit}</span>${o.sub?`<span class="s">${o.sub}</span>`:""}</span>`;
}
function kitChips(r){ const n=needsOf(r), out=[]; if(n.oven) out.push("Oven"); if(n.blender) out.push("Blender"); if(n.burner) out.push("Burner"); else if(n.microwave) out.push("Microwave"); return out; }
function cardHTML(r){
  const m=match(r), p=rPer(r), t=target().v, d=dietCheck(r), km=kitMissing(r), fav=state.favs.has(r.id), ready=m.ready&&!d.blocked&&!km.length, st=[];
  if(ready) st.push(`<span class="state now">${ICON.check}In your kitchen</span>`);
  else if(state.pantry.size && m.have>0 && m.missing.length && m.missing.length<=2) st.push(`<span class="state need">Need ${m.missing.length}: ${esc(m.missing.map(shortName).join(", "))}</span>`);
  const uu=usesUp(r); if(uu.length) st.push(`<span class="state use">Uses up ${esc(uu.map(id=>byId[id].short.toLowerCase()).join(", "))}</span>`);
  if(km.length) st.push(`<span class="state no">Needs ${km.map(k=>KITNAME[k]).join(" + ")}</span>`);
  if(hasDiet()) st.push(d.ok?`<span class="state fit">Fits your diet</span>`:d.swaps?`<span class="state swap">${d.conf.length} diet swap${d.conf.length>1?"s":""}</span>`:`<span class="state no">Not for your diet</span>`);
  return `<article class="rcard${ready?" ready":""}${d.blocked||km.length?" blocked":""}">
    <div class="ph"><img src="${r.photo}" ${r.fb?`data-fb="${r.fb}"`:""} alt="" loading="lazy"></div>
    <button class="fav" data-act="fav" data-id="${r.id}" aria-pressed="${fav}" aria-label="Save ${esc(r.name)}">${ICON.heart}</button>
    <div class="shelf">${tagHTML(p,{size:"sm",over:p>t,sub:`${fmt(r.cost)} total · ${r.serves} plates`})}</div>
    <div class="rb"><h3><button class="rlink" data-act="recipe" data-id="${r.id}">${esc(r.name)}</button></h3>
      <div class="meta"><span>${ICON.clock}${r.min} min</span><span>${esc(typeLabel(r.type))}</span>${kitChips(r).map(k=>`<span>${k}</span>`).join("")}</div>
      ${st.length?`<div class="states">${st.join("")}</div>`:""}</div></article>`;
}
function ipillHTML(i){ const on=state.mix.includes(i.id); return `<button class="ipill" data-act="mix" data-id="${i.id}" aria-pressed="${on}"><img src="${PH.i[i.id]}" alt=""><span><b>${esc(i.name)}</b><small>${fmt(per(i))} a serving${on?" · in Mix":""}</small></span></button>`; }
function budgetPicks(){ const t=target().v, share={base:.2,protein:.45,veg:.25,flavor:.08}, out=[];
  CATS.forEach(([c])=>ITEMS.filter(i=>i.cat===c&&!STAPLES.has(i.id)&&dietOK(i.id)&&per(i)<=t*share[c]).sort((a,b)=>per(a)-per(b)).slice(0,c==="flavor"?2:4).forEach(i=>out.push(i))); return out; }
const bestValue = i => ITEMS.filter(x=>x.cat===i.cat&&!STAPLES.has(x.id)).sort((a,b)=>per(a)-per(b)).slice(0,5).some(x=>x.id===i.id);
function srcTag(i){ const L={bls:["BLS","U.S. Bureau of Labor Statistics average"],news:["News","Price from a news report"],est:["EST","DormDish estimate"]}[i.src]||["EST","DormDish estimate"]; return `<span class="src ${i.src}" title="${L[1]}"><span aria-hidden="true">${L[0]}</span><span class="sr">${L[1]}</span></span>`; }
function secH(title,sub,link,id){ return `<div class="sec-h"><div><h2${id?` id="${id}"`:""}>${title}</h2>${sub?`<p>${sub}</p>`:""}</div>${link||""}</div>`; }
function subnav(){ return `<nav class="subnav chips" aria-label="Pantry tools">${[["pantry","My pantry"],["mix","Mix ideas"],["search","Prices"]].map(([k,l])=>`<button class="fc" data-act="tab" data-tab="${k}" aria-pressed="${state.tab===k}">${l}</button>`).join("")}</nav>`; }
function footerHTML(){ return `<footer class="srcs"><span class="src bls">BLS</span> U.S. Bureau of Labor Statistics Northeast average retail price (Aug 2026; bread Aug 2025). <span class="src news">News</span> price from a 2025–26 news report, not verified. <span class="src">EST</span> DormDish estimate pending a shelf check. Cost per plate = package price × share used ÷ servings; the shopping list prices whole packages. Photos: TheMealDB (themealdb.com); dish photos may show a similar dish. Diet labels are a guide, so always check packages for allergens.</footer>`; }
function packsHTML(){ return PACKS.map(p=>{ const extra=new Set(p.items), all=p.items.every(id=>state.pantry.has(id)), n=readyWith(extra);
  return `<button class="pack" data-act="pack" data-p="${p.id}" aria-pressed="${all}"><span class="pics">${p.items.slice(0,4).map(id=>`<img src="${PH.i[id]}" alt="">`).join("")}</span><span><b>${p.name}</b><small>${esc(p.d)}</small></span><span class="unlock">${all?`${ICON.check} In your pantry`:`<span class="tag mini" role="img" aria-label="${n} recipes"><span class="amt"><span class="dol">${n}</span></span><span class="u">recipes</span></span> ready to cook after adding`}</span></button>`; }).join(""); }

/* ================ TONIGHT ================ */
function tonightPicks(){ const pool=RECIPES.filter(usable); let c=pool.filter(r=>r.min<=45); if(!c.length) c=pool; return c.sort((a,b)=>pickScore(b)-pickScore(a)); }
function renderHome(){
  const picks=tonightPicks(), v=$("#v-home"), t=target().v, p0=prof();
  if(!picks.length){ v.innerHTML=`<div class="vh"><div><h1 id="h-home">Tonight</h1></div></div><div class="empty"><b>No recipes fit your diet and kitchen yet.</b>Try adding equipment or loosening a restriction. <button class="btn primary small" data-act="profile">Edit diet and kitchen</button></div>`; return; }
  const r=picks[state.skip%Math.min(picks.length,12)], alts=picks.filter(x=>x!==r).slice(0,6);
  const m=match(r), p=rPer(r), miss=m.missing, mc=missCost(r), d=dietCheck(r), uu=usesUp(r), why=[];
  if(m.ready) why.push(`<span class="state now">${ICON.check}You have everything</span>`); else if(state.pantry.size) why.push(`<span class="state need">You have ${m.have} of ${m.need}</span>`);
  if(uu.length) why.push(`<span class="state use">Uses up your ${esc(uu.map(id=>byId[id].short.toLowerCase()).join(", "))}</span>`);
  if(r.src==="dd") why.push(`<span class="state fit">Written for dorm kitchens</span>`);
  if(hasDiet()) why.push(d.ok?`<span class="state fit">Fits ${esc(p0.name||"your")}${p0.name?"'s":""} diet</span>`:`<span class="state swap">${d.conf.length} diet swap${d.conf.length>1?"s":""}</span>`);
  const soon=soonIds(), nReady=readyCount(), plan=planRecipes();
  v.innerHTML=`<div class="vh"><div><h1 id="h-home">Tonight</h1><p>The best cheap dinner for your ${esc(kitSummary())}, ${hasDiet()?esc(dietName().toLowerCase())+", ":""}under ${fmt(t)} a plate. <button class="link inl" data-act="profile">Change kitchen or diet</button></p></div></div>
    <article class="tonight" aria-labelledby="tn-name">
      <div class="tph"><img src="${r.photo}" ${r.fb?`data-fb="${r.fb}"`:""} alt="">${tagHTML(p,{size:"lg",over:p>t,sub:`${fmt(r.cost)} total · ${r.serves} plates`})}</div>
      <div class="tb">
        ${why.length?`<div class="why">${why.join("")}</div>`:""}
        <h2 id="tn-name">${esc(r.name)}</h2>
        <p class="blurb">${esc(r.blurb)}</p>
        <div class="meta"><span>${ICON.clock}${r.min} min</span><span>${difficulty(r)}</span>${kitChips(r).map(k=>`<span>${k}</span>`).join("")}<span>${r.ing.length} ingredients</span></div>
        ${!m.ready&&miss.length&&state.pantry.size?`<div class="missing"><b>Still need:</b>${miss.slice(0,6).map(i=>`<span class="mi">${i.id&&PH.i[i.id]?`<img src="${PH.i[i.id]}" alt="">`:""}${esc(shortName(i))}</span>`).join("")}${miss.length>6?`<span class="note">+${miss.length-6} more</span>`:""}</div>`:""}
        <div class="acts">
          ${m.ready?`<button class="btn go" data-act="cook-recipe" data-id="${r.id}">${ICON.play}Cook it now</button>`
            :`<button class="btn primary" data-act="add-missing" data-id="${r.id}">${ICON.cart}${state.pantry.size?`Add ${miss.length} missing to list · ${fmt(mc)}`:`Add ingredients to list · ${fmt(mc)}`}</button><button class="btn ghost" data-act="cook-recipe" data-id="${r.id}">${ICON.play}Cook mode</button>`}
          <button class="btn ghost" data-act="recipe" data-id="${r.id}">Full recipe</button>
          <button class="btn ghost" data-act="next-pick">${ICON.swap}Show another</button>
        </div>
      </div>
    </article>
    ${soon.length?`<div class="strip use sec"><div><h2>Use it up</h2><p>${soon.map(id=>`${esc(byId[id].name)} (${useByLabel(id)})`).join(", ")}. Recipes that use ${soon.length>1?"them":"it"} are ranked first.</p></div><button class="btn ghost small" data-act="tab" data-tab="pantry">Open pantry</button></div>`:""}
    <section class="sec alts" aria-labelledby="h-alts">${secH("Or one of these",`Next cheapest that work for your kitchen${hasDiet()?" and diet":""}.`,`<button class="link" data-act="tab" data-tab="recipes">All recipes</button>`,"h-alts")}<div class="row">${alts.map(cardHTML).join("")}</div></section>
    ${!state.pantry.size?`<section class="sec" aria-labelledby="h-packs">${secH("What's in your kitchen?","Tap a starter pack. Each one guarantees dinners you can cook right away.",`<button class="link" data-act="tab" data-tab="pantry">Add items one by one</button>`,"h-packs")}<div class="packs">${packsHTML()}</div></section>`
      :`<div class="strip sec"><div><h2>${nReady} recipe${nReady===1?"":"s"} ready with what you have</h2><p>${state.pantry.size} items in your pantry. Add more, or mix them into new ideas.</p></div><button class="btn ghost small" data-act="recipes-filter" data-f="now">See them</button><button class="btn ghost small" data-act="tab" data-tab="mix">${ICON.spark}Mix ideas</button></div>`}
    <div class="strip sec"><div><h2>${plan.length?`This week: ${plan.length} dinners for ${fmt(planCost(plan))}`:"Plan the week on a budget"}</h2><p>${plan.length?`Next up: ${esc(plan[0].name)}. Ingredients are shared across nights so you buy less.`:`Tell DormDish your weekly budget and it picks dinners that share ingredients.`}</p></div><button class="btn ${plan.length?"ghost":"primary"} small" data-act="tab" data-tab="plan">${ICON.calendar}${plan.length?"Open plan":"Make a plan"}</button></div>
    ${state.list.length?`<div class="strip sec"><div><h2>Shopping list: ${tagHTML(listTotal(),{size:"mini",unit:"total"})}</h2><p>${state.list.filter(l=>!l.done).length} items still to buy.</p></div><button class="btn ghost small" data-act="tab" data-tab="list">${ICON.cart}Open list</button></div>`:""}
    ${footerHTML()}`;
}

/* ================ RECIPES ================ */
function filteredRecipes(){
  const t=target().v, q=state.rq.trim().toLowerCase();
  let rs=RECIPES.filter(r=>{
    if(!state.showAll && dietCheck(r).blocked) return false;
    if(state.kitOnly && !state.showAll && !kitOK(r)) return false;
    if(state.rtype!=="all" && r.type!==state.rtype) return false;
    if(state.maxTime && r.min>state.maxTime) return false;
    if(q && !(r.name.toLowerCase().includes(q) || r.ing.some(i=>i.n.toLowerCase().includes(q)))) return false;
    const m=match(r), p=rPer(r);
    switch(state.rfilter){ case "now": return m.ready; case "almost": return !m.ready&&m.have>0&&m.missing.length<=2; case "budget": return p<=t; case "fav": return state.favs.has(r.id); case "quick": return r.min<=20; }
    return true;
  });
  const score=r=>pickScore(r);
  rs.sort(state.rsort==="cheap"?(a,b)=>rPer(a)-rPer(b):state.rsort==="fast"?(a,b)=>a.min-b.min:(a,b)=>score(b)-score(a));
  return rs;
}
function filtersHTML(){
  const base=RECIPES.filter(r=>(state.showAll||!dietCheck(r).blocked)&&(state.showAll||!state.kitOnly||kitOK(r)));
  const counts=Object.fromEntries(TYPES.map(([k])=>[k,base.filter(r=>k==="all"||r.type===k).length]));
  const hidD=RECIPES.filter(r=>dietCheck(r).blocked).length, hidK=RECIPES.filter(r=>!kitOK(r)).length, o=k=>state.fopen[k]?" open":"";
  const act=(state.rtype!=="all")+(!!state.maxTime)+(!state.kitOnly)+(state.showAll);
  return `<details class="fmob"${state.fopen.mob?" open":""} data-f="mob"><summary>Filters${act?` (${act} on)`:""}</summary></details><aside class="filters" aria-label="Recipe filters">
    <details data-f="type"${o("type")}><summary>Meal type${state.rtype!=="all"?`: ${esc(typeLabel(state.rtype))}`:""}</summary><div class="fb">${TYPES.map(([k,,l])=>`<button class="srow radio" data-act="rtype" data-t="${k}" aria-pressed="${state.rtype===k}">${l}<span class="n"><span class="sr">, </span>${counts[k]}<span class="sr"> recipes</span></span></button>`).join("")}</div></details>
    <details data-f="time"${o("time")}><summary>Time${state.maxTime?`: ${state.maxTime} min`:""}</summary><div class="fb">${[[0,"Any time"],[15,"15 min or less"],[20,"20 min or less"],[30,"30 min or less"],[45,"45 min or less"]].map(([v,l])=>`<button class="srow radio" data-act="rtime" data-d="${v}" aria-pressed="${state.maxTime===v}">${l}</button>`).join("")}</div></details>
    <details data-f="kit"${o("kit")}><summary>Kitchen</summary><div class="fb"><button class="srow" data-act="kit-only" aria-pressed="${state.kitOnly}"><span class="tick">${state.kitOnly?"✓":""}</span>Only what my kitchen can make</button><p class="note" style="padding:4px 8px">You have: ${esc(kitSummary())}. ${hidK} recipes need more.</p><button class="link" data-act="profile" style="margin-left:4px">Edit my kitchen</button></div></details>
    <details data-f="diet"${o("diet")}><summary>Diet${hasDiet()?`: ${esc(dietName())}`:""}</summary><div class="fb"><p class="note" style="padding:4px 8px">${hasDiet()?`${hidD} recipes don't fit and are hidden.`:"No restrictions set."}</p>${hidD?`<button class="srow" data-act="show-all" aria-pressed="${state.showAll}"><span class="tick">${state.showAll?"✓":""}</span>Show them anyway</button>`:""}<button class="link" data-act="profile" style="margin-left:4px">Edit diet</button></div></details>
  </aside>`;
}
function renderRecipes(){
  const key=[state.rq,state.rtype,state.rfilter,state.rsort,state.showAll,state.maxTime,state.kitOnly,_ver].join("|"); if(key!==state.rkey){ state.rkey=key; state.rlimit=36; }
  const t=target().v, rs=filteredRecipes(), v=$("#v-recipes");
  const F=[["all","All"],["now","In your kitchen"],["almost","Missing 1–2"],["budget",`Under ${fmt(t)}`],["quick","20 min or less"],["fav","Saved"]];
  const hidD=state.showAll?0:RECIPES.filter(r=>dietCheck(r).blocked).length, hidK=state.showAll||!state.kitOnly?0:RECIPES.filter(r=>!kitOK(r)&&!dietCheck(r).blocked).length;
  const note=(hidD||hidK)?`<div class="notice">${[hidK?`${hidK} need equipment you don't have`:"",hidD?`${hidD} don't fit your diet`:""].filter(Boolean).join(" · ")} (hidden). <button class="link" data-act="show-all">Show everything</button></div>`:state.showAll?`<div class="notice">Showing every recipe, including ones that don't fit your diet or kitchen. <button class="link" data-act="show-all">Hide them</button></div>`:"";
  const grid=`<div class="grid" id="rgrid">${rs.length?rs.slice(0,state.rlimit).map(cardHTML).join("")+(rs.length>state.rlimit?`<div class="more" style="grid-column:1/-1"><button class="btn ghost" data-act="more">Show ${Math.min(36,rs.length-state.rlimit)} more (${rs.length-state.rlimit} left)</button></div>`:""):`<div class="empty" style="grid-column:1/-1"><b>No recipes match.</b>Try another filter${hidD||hidK?", or show everything":""}.</div>`}</div>`;
  const chips=F.map(([k,l])=>`<button class="fc" data-act="rfilter" data-f="${k}" aria-pressed="${state.rfilter===k}">${l}</button>`).join("");
  if(v.dataset.built && $("#rgrid")){
    $("#rfilters").innerHTML=filtersHTML(); $("#rchips").innerHTML=chips; $("#rnote").innerHTML=note;
    $("#rcount").textContent=`${rs.length} recipe${rs.length===1?"":"s"}`; $("#rgrid").outerHTML=grid;
    const o=$("#bslide"), out=$("#bslideOut"); if(o&&document.activeElement!==o) o.value=Math.min(6,t); if(out) out.textContent=fmt(t);
    return;
  }
  v.dataset.built="1";
  v.innerHTML=`<div class="vh"><div><h1 id="h-recipes">Recipes</h1><p>${RECIPES.length} cheap dinners with measurements and the cost of every ingredient. Green means you can make it now.</p></div></div>
    <div class="lib"><div id="rfilters" class="filters-wrap">${filtersHTML()}</div><div>
      <div class="toolbar"><label class="sbox">${ICON.search}<span class="sr">Search recipes</span><input id="rq" type="search" placeholder="Search recipes or ingredients" value="${esc(state.rq)}"></label>
        <label><span class="sr">Sort by</span><select id="rsort" class="sel"><option value="match">Best for tonight</option><option value="cheap">Cheapest per plate</option><option value="fast">Fastest</option></select></label></div>
      <div class="toolbar"><div class="slider"><label for="bslide">Max per plate</label><input id="bslide" type="range" min="0.5" max="6" step="0.25" value="${Math.min(6,t)}" aria-describedby="bslideHelp"><output id="bslideOut" for="bslide">${fmt(t)}</output><span id="bslideHelp" class="sr">Prices over this turn red and sort lower</span></div></div>
      <div class="chips scroll" id="rchips" role="group" aria-label="Quick filters">${chips}</div>
      <div id="rnote" style="margin-top:10px">${note}</div>
      <p class="count" id="rcount" role="status">${rs.length} recipe${rs.length===1?"":"s"}</p>
      ${grid}${footerHTML()}</div></div>`;
  $("#rsort").value=state.rsort;
  $("#rq").addEventListener("input",e=>{ state.rq=e.target.value; renderRecipes(); });
  $("#rsort").addEventListener("change",e=>{ state.rsort=e.target.value; Sfx.tap(); renderRecipes(); });
  let raf=0; $("#bslide").addEventListener("input",e=>{ const val=+e.target.value; cancelAnimationFrame(raf); raf=requestAnimationFrame(()=>{ state.budget.perPlate=String(val); if(+state.budget.weekly>0 && +state.budget.weekly/state.budget.nights<val) state.budget.weekly=""; save(); badges(); renderRecipes(); }); });
  v.addEventListener("toggle",e=>{ const d=e.target; if(d.tagName==="DETAILS"&&d.dataset.f) state.fopen[d.dataset.f]=d.open; },true);
}

/* ================ PANTRY ================ */
function renderPantry(){
  const v=$("#v-pantry");
  if(!v.dataset.built){
    v.dataset.built="1";
    v.innerHTML=`<div class="vh"><div><h1 id="h-pantry">Pantry</h1><p>Add what you already have. Recipes you can make turn green, and opened food you mark gets used first.</p></div><div id="readyBox"></div></div>
      ${subnav()}
      <div class="addbox" id="pbox"><label class="sbox">${ICON.plus}<span class="sr">Add to pantry</span><input id="pq" type="search" placeholder="What's in your cabinet? Try “rice”" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="psug" aria-autocomplete="list"></label><div class="suggest" id="psug" role="listbox" aria-label="Matching groceries" data-lenis-prevent></div></div>
      <div id="pmain"></div>`;
    setupSuggest($("#pq"),$("#psug"),id=>{ if(!state.pantry.has(id)) togglePantry(id,$("#pq")); },id=>state.pantry.has(id));
  }
  $("#v-pantry .subnav").outerHTML=subnav();
  const ready=RECIPES.filter(r=>match(r).ready&&usable(r));
  $("#readyBox").innerHTML=state.pantry.size?`<button class="btn go" data-act="recipes-filter" data-f="now">${ready.length} recipe${ready.length===1?"":"s"} ready to cook</button>`:"";
  const groups=CATS.map(([c,l])=>[c,l,[...state.pantry].filter(id=>byId[id]&&byId[id].cat===c)]).filter(g=>g[2].length);
  const shelves=groups.length?`<div class="shelves">${groups.map(([c,l,ids])=>`<div class="shelf"><h3><span class="sw ${c}" aria-hidden="true"></span>${l} <small>${ids.length}</small></h3><div class="items">${ids.map(id=>{ const i=byId[id], lb=useByLabel(id);
      return `<div class="item">${dietOK(id)?"":`<span class="warn">Has ${esc(conflicts(id)[0])}</span>`}<button class="x" data-act="pantry" data-id="${id}" aria-label="Remove ${esc(i.name)}">${ICON.x}</button><img src="${PH.i[id]}" alt=""><b>${esc(i.name)}</b><button class="use" data-act="leftover" data-id="${id}" aria-pressed="${!!lb}" aria-label="${lb?`${esc(i.name)}: ${lb}. Tap to clear`:`Mark ${esc(i.name)} as opened`}">${lb?esc(lb.charAt(0).toUpperCase()+lb.slice(1)):"Opened?"}</button></div>`; }).join("")}</div></div>`).join("")}</div>`:"";
  const almost=RECIPES.filter(r=>{ const m=match(r); return usable(r)&&!m.ready&&m.have>0&&m.missing.length===1; }).sort((a,b)=>missCost(a)-missCost(b)).slice(0,12);
  $("#pmain").innerHTML=(state.pantry.size?"":`<section class="sec" aria-labelledby="h-pk">${secH("Start with a pack","Each pack is built from real recipes, so you can cook right after adding it.","","h-pk")}<div class="packs">${packsHTML()}</div></section>`)
    +(shelves?`<section class="sec" aria-labelledby="h-sh">${secH("Your shelves",`${state.pantry.size} items. Tap “Opened?” on food you need to use soon.`,`<button class="link" data-act="pantry-clear">Clear pantry</button>`,"h-sh")}${shelves}</section>`:"")
    +(ready.length?`<section class="sec" aria-labelledby="h-rn">${secH("Ready to cook","Everything is already in your pantry.",`<button class="link" data-act="recipes-filter" data-f="now">See all ${ready.length}</button>`,"h-rn")}<div class="row">${ready.sort((a,b)=>pickScore(b)-pickScore(a)).slice(0,10).map(cardHTML).join("")}</div></section>`:"")
    +(almost.length?`<section class="sec" aria-labelledby="h-oa">${secH("One item away","Grab one thing and these are ready.","","h-oa")}<div class="lrows">${almost.map(r=>{ const mi=match(r).missing[0];
      return `<div class="lrow">${mi.id&&PH.i[mi.id]?`<img src="${PH.i[mi.id]}" alt="">`:`<img src="${r.photo}" alt="">`}<div class="info"><b>Buy ${esc(shortName(mi))}</b><small>for <button class="link" style="min-height:auto;padding:0" data-act="recipe" data-id="${r.id}">${esc(r.name)}</button> · ${fmt(rPer(r))} a plate</small></div><div class="price">${fmt(missCost(r))}<small>package</small></div><div class="acts"><button class="tog" data-act="add-missing" data-id="${r.id}">${ICON.cart}<span>Add to list</span></button></div></div>`; }).join("")}</div></section>`:"")
    +(state.pantry.size?`<section class="sec" aria-labelledby="h-pk2">${secH("Starter packs","Stock a whole shelf in one tap.","","h-pk2")}<div class="packs">${packsHTML()}</div></section>`:"")
    +`<section class="sec" aria-labelledby="h-qa">${secH("Quick add","Common cheap stuff people forget they have.","","h-qa")}<div class="qrow">${COMMON.map(id=>`<button class="qadd" data-act="pantry" data-id="${id}" aria-pressed="${state.pantry.has(id)}"><img src="${PH.i[id]}" alt="">${esc(byId[id].name)}</button>`).join("")}</div></section>
      <p class="note" style="margin-top:20px">Salt, pepper and oil are assumed. Your pantry, list and diet are saved on this device only.</p>`;
}
function setupSuggest(q, box, pick, isOn){
  let hl=0,res=[];
  const show=()=>{ const s=q.value.trim().toLowerCase();
    if(!s){ box.classList.remove("on"); q.setAttribute("aria-expanded","false"); q.removeAttribute("aria-activedescendant"); return; }
    res=rankItems(s).slice(0,7); hl=0;
    box.innerHTML=res.length?res.map((i,n)=>`<button role="option" id="${box.id}-${n}" class="${n===0?"hl":""}" aria-selected="${n===0}" data-id="${i.id}" tabindex="-1"><img src="${PH.i[i.id]}" alt="">${esc(i.name)}${isOn(i.id)?" ✓":""}${dietOK(i.id)?"":` <span class="w">${esc(conflicts(i.id)[0])}</span>`}<small>${fmt(per(i))}/serving</small></button>`).join(""):`<div style="padding:12px;color:var(--ink-2)">No match. Try “rice” or “beans”.</div>`;
    box.classList.add("on"); q.setAttribute("aria-expanded","true"); if(res.length) q.setAttribute("aria-activedescendant",box.id+"-0"); };
  q.addEventListener("input",show);
  q.addEventListener("keydown",e=>{ const bs=$$("button",box);
    if(e.key==="ArrowDown"||e.key==="ArrowUp"){ e.preventDefault(); if(!bs.length) return; hl=(hl+(e.key==="ArrowDown"?1:-1)+bs.length)%bs.length; bs.forEach((b,n)=>{ b.classList.toggle("hl",n===hl); b.setAttribute("aria-selected",n===hl); }); q.setAttribute("aria-activedescendant",bs[hl].id); }
    else if(e.key==="Enter"&&res[hl]){ e.preventDefault(); pick(res[hl].id); q.value=""; show(); }
    else if(e.key==="Escape"&&q.value){ e.stopPropagation(); e.preventDefault(); q.value=""; show(); } });
  box.addEventListener("click",e=>{ const b=e.target.closest("button[data-id]"); if(!b) return; e.stopPropagation(); pick(b.dataset.id); q.value=""; show(); q.focus(); });
  document.addEventListener("click",e=>{ if(!box.parentNode.contains(e.target)) box.classList.remove("on"); });
}

/* ================ PRICES ================ */
function renderSearch(){
  const v=$("#v-search");
  if(!v.dataset.built){
    v.dataset.built="1";
    v.innerHTML=`<div class="vh"><div><h1 id="h-search">Prices</h1><p>Average grocery prices broken down to one serving, with where each price came from.</p></div></div>
      ${subnav()}
      <div class="toolbar"><label class="sbox">${ICON.search}<span class="sr">Search groceries</span><input id="sq" type="search" placeholder="Try “eggs”, “beans”, “sriracha”" autocomplete="off"></label></div>
      <div class="chips scroll" id="scats" role="group" aria-label="Categories"></div><div id="spicks"></div><p class="count" id="scount" role="status"></p><div class="lrows" id="srows"></div>${footerHTML()}`;
    $("#sq").addEventListener("input",e=>{ state.q=e.target.value; updateSearch(); });
  }
  $("#v-search .subnav").outerHTML=subnav();
  updateSearch();
}
function updateSearch(){
  const q=state.q.trim().toLowerCase(), t=target().v;
  $("#scats").innerHTML=[["all","All"],...CATS.map(c=>[c[0],c[1]]),["value","Best value"],["safe","Fits my diet"]].map(([k,l])=>`<button class="fc" data-act="scat" data-d="${k}" aria-pressed="${state.cat===k}">${CATNAME[k]?`<span class="sw ${k}" aria-hidden="true"></span>`:""}${l}</button>`).join("");
  $("#spicks").innerHTML=!q&&state.cat==="all"?`<section class="sec" style="margin-top:14px" aria-labelledby="h-bp">${secH(`Cheapest way to fill a ${fmt(t)} plate`,"Tap to add to your Mix.","","h-bp")}<div class="picks">${budgetPicks().map(ipillHTML).join("")}</div></section>`:"";
  let res=q?rankItems(q):[...ITEMS].sort((a,b)=>((a.cat==="flavor")-(b.cat==="flavor"))||per(a)-per(b));
  if(state.cat==="value") res=res.filter(bestValue); else if(state.cat==="safe") res=res.filter(i=>dietOK(i.id)); else if(state.cat!=="all") res=res.filter(i=>i.cat===state.cat);
  $("#scount").textContent=q?`${res.length} match${res.length===1?"":"es"} for “${state.q.trim()}”`:`${res.length} items, cheapest per serving first (spices last)`;
  const hl=s=>{ if(!q) return esc(s); const i=s.toLowerCase().indexOf(q); return i<0?esc(s):esc(s.slice(0,i))+"<mark>"+esc(s.slice(i,i+q.length))+"</mark>"+esc(s.slice(i+q.length)); };
  $("#srows").innerHTML=res.length?res.map(i=>{ const inP=state.pantry.has(i.id), inL=state.list.some(l=>l.id===i.id), c=conflicts(i.id);
    return `<div class="lrow"><img src="${PH.i[i.id]}" alt="" loading="lazy"><div class="info"><b>${hl(i.name)}</b><small><span class="sw ${i.cat}" aria-hidden="true"></span>${CATNAME[i.cat]} · ${esc(i.unit)} ${fmt(i.price)} ${srcTag(i)}${bestValue(i)?' <span class="bv">Best value</span>':""}${c.length?` <span class="warn">Has ${esc(c[0])}</span>`:""}</small></div>
      <div class="price">${fmt(per(i))}<small>a serving</small></div><div class="acts"><button class="tog" data-act="list-add" data-id="${i.id}" aria-pressed="${inL}">${inL?"On list":"+ List"}</button><button class="tog" data-act="pantry" data-id="${i.id}" aria-pressed="${inP}">${inP?"Have it":"+ Pantry"}</button><button class="tog" data-act="mix" data-id="${i.id}" aria-pressed="${state.mix.includes(i.id)}">${state.mix.includes(i.id)?"In Mix":"+ Mix"}</button></div></div>`; }).join("")
    :`<div class="empty"><b>Nothing called “${esc(state.q)}” yet.</b>Try a simpler word like “beans”.</div>`;
}

/* ================ MIX ================ */
let aiSample, ideaCtl=null, lastAdded=null;
function renderMix(){
  const v=$("#v-mix");
  if(!v.dataset.built){
    v.dataset.built="1";
    v.innerHTML=`<div class="vh"><div><h1 id="h-mix">Mix ideas</h1><p>Put any ingredients in the basket, in any order, and get dinner ideas that fit your budget and diet.</p></div></div>
      ${subnav()}
      <div class="mix-top">
        <section class="basket" aria-labelledby="h-basket"><div class="basket-h"><h2 id="h-basket">Your basket</h2><button class="link" data-act="clear-mix" id="clearMix">Clear</button></div><div class="bitems" id="boardItems"></div></section>
        <div class="mix-side">
          <div class="addbox" id="mbox"><label class="sbox">${ICON.plus}<span class="sr">Add an ingredient</span><input id="mq" type="search" placeholder="Add an ingredient" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="msug" aria-autocomplete="list"></label><div class="suggest" id="msug" role="listbox" aria-label="Matching groceries" data-lenis-prevent></div></div>
          <div class="meter-card"><span class="note">One serving of everything in the basket</span><span id="mixTag"></span><div class="meter" aria-hidden="true"><i id="mixMeter"></i></div><span class="note" id="mixMsg" role="status"></span></div>
          <button class="btn primary" data-act="ideas" id="ideaBtn">${ICON.spark}Get meal ideas</button><span class="engine" id="engine"></span>
        </div>
      </div>
      <div id="fromPantry"></div><div id="ideaOut" aria-live="polite"></div><div id="libOut"></div>`;
    setupSuggest($("#mq"),$("#msug"),id=>{ if(!state.mix.includes(id)) toggleMix(id,$("#mq")); },id=>state.mix.includes(id));
  }
  $("#v-mix .subnav").outerHTML=subnav();
  updateMix();
}
function updateMix(){
  const its=state.mix.map(id=>byId[id]), t=target().v, cost=its.reduce((s,i)=>s+per(i),0);
  $("#boardItems").innerHTML=its.length?its.map(i=>`<span class="bitem" data-id="${i.id}"><img src="${PH.i[i.id]}" alt="">${esc(i.name)}${dietOK(i.id)?"":` <span class="warn">${esc(conflicts(i.id)[0])}</span>`}<button class="x" data-act="mix" data-id="${i.id}" aria-label="Remove ${esc(i.name)}">${ICON.x}</button></span>`).join("")
    :`<p class="bempty">Your basket is empty. Search for an ingredient${state.pantry.size?", or tap something from your pantry below":""}.</p>`;
  if(lastAdded && G && !reduceMotion){ const el=$(`.bitem[data-id="${lastAdded}"]`); if(el) gsap.from(el,{y:-30,autoAlpha:0,duration:.35,ease:"power3.out"}); }
  lastAdded=null;
  $("#clearMix").hidden=!its.length;
  $("#mixTag").innerHTML=tagHTML(cost,{over:cost>t,unit:"per serving",noOver:true});
  const ratio=Math.min(1,cost/t), m=$("#mixMeter"); m.className=cost>t?"bad":ratio>.85?"warn":"";
  if(G&&!reduceMotion) gsap.to(m,{scaleX:its.length?Math.max(.03,ratio):0,duration:.4,ease:"power2.out"}); else m.style.transform=`scaleX(${its.length?ratio:0})`;
  $("#mixMsg").textContent=!its.length?`Your target is ${fmt(t)} a serving.`:cost>t?`${fmt(cost-t)} over your ${fmt(t)} target. Swap the priciest item.`:`${fmt(t-cost)} under your ${fmt(t)} target.`;
  const avail=[...state.pantry].filter(id=>!state.mix.includes(id)&&!STAPLES.has(id));
  const quick=(avail.length?avail:COMMON.filter(id=>!state.mix.includes(id)&&dietOK(id)).slice(0,14));
  $("#fromPantry").innerHTML=quick.length?`<section class="sec" aria-labelledby="h-fp">${secH(avail.length?"From your pantry":"Quick add",avail.length?"Tap to put it in the basket.":"Common cheap stuff.",avail.length?`<button class="link" data-act="mix-all-pantry">Add all ${avail.length}</button>`:"","h-fp")}<div class="qrow">${quick.map(id=>`<button class="qadd" data-act="mix" data-id="${id}"><img src="${PH.i[id]}" alt="">${esc(byId[id].name)}</button>`).join("")}</div></section>`:"";
  $("#ideaBtn").disabled=!its.length||state.thinking;
  $("#engine").textContent=aiSample?"Ideas come from Claude AI.":"Ideas come from DormDish's built-in chef. AI ideas work when this page is opened inside Claude.";
  renderIdeas();
  const libs=its.length?RECIPES.filter(usable).map(r=>{ const ids=r.ing.map(x=>x.id).filter(Boolean); return {r,hit:state.mix.filter(id=>ids.some(x=>(EQUIV[x]||[x]).includes(id))).length}; }).filter(x=>x.hit>=Math.min(2,its.length)).sort((a,b)=>b.hit-a.hit||pickScore(b.r)-pickScore(a.r)).slice(0,6):[];
  $("#libOut").innerHTML=libs.length?`<section class="sec" aria-labelledby="h-lib">${secH("Tested recipes with these","From the recipe library.","","h-lib")}<div class="grid">${libs.map(x=>cardHTML(x.r)).join("")}</div></section>`:"";
}
function ideaReady(d){ return d.extras.every(x=>x.id?(hasItem(x.id)||state.mix.includes(x.id)):false); }
function renderIdeas(){
  const out=$("#ideaOut");
  if(state.thinking){ out.innerHTML=`<p class="thinking">${aiSample?"Claude is coming up with ideas…":"The chef is thinking…"} ${aiSample?`<button class="link" data-act="stop-ai">Stop</button>`:""}</p><div class="ideas"><div class="skel"></div><div class="skel"></div><div class="skel"></div></div>`; return; }
  if(!state.ideas){ out.innerHTML=""; return; }
  const t=target().v;
  out.innerHTML=`<section class="sec" aria-labelledby="h-ideas">${secH("Tonight you could make…",esc(state.ideas.note)||"Built around what's in your basket.",`<button class="link" data-act="ideas">New ideas</button>`,"h-ideas")}
   <div class="ideas">${state.ideas.list.map((d,i)=>{ const rd=ideaReady(d), pics=[...d.uses,...d.extras.map(x=>x.id).filter(Boolean)].filter(id=>PH.i[id]).slice(0,4);
    return `<article class="idea${rd?" ready":""}"><div class="pics">${pics.map(id=>`<img src="${PH.i[id]}" alt="">`).join("")}</div><span class="srcb">${d.src==="ai"?"Claude AI":"Built-in chef"}</span>
      ${rd?`<span class="state now" style="align-self:flex-start">${ICON.check}You have everything</span>`:""}
      <h3>${esc(d.name)}</h3><p>${esc(d.blurb)}</p>
      <div class="uses">${d.uses.map(id=>`<span>${esc(byId[id].name)}</span>`).join("")}${d.extras.map(x=>`<span class="x">+ ${esc(x.name)}${x.cost?` ~${fmt(x.cost)}`:""}</span>`).join("")}</div>
      <div class="foot">${tagHTML(d.per,{size:"mini",over:d.per>t,unit:"per plate"})}<span class="note">${d.minutes} min</span><button class="btn primary small" data-act="cook-idea" data-i="${i}">${ICON.play}Cook it</button></div></article>`; }).join("")}</div></section>`;
}

/* ================ SHOPPING LIST ================ */
function renderList(){
  const v=$("#v-list");
  if(!v.dataset.built){
    v.dataset.built="1";
    v.innerHTML=`<div class="vh"><div><h1 id="h-list">Shopping list</h1><p>Priced by the package you'll actually buy. Check things off as you shop; they stay crossed out until you clear them.</p></div></div>
      <div class="list-layout"><div><div class="addbox" id="lbox"><label class="sbox">${ICON.plus}<span class="sr">Add to list</span><input id="lq" type="search" placeholder="Add anything, like “eggs”" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="lsug" aria-autocomplete="list"></label><div class="suggest" id="lsug" role="listbox" aria-label="Matching groceries" data-lenis-prevent></div></div><div id="lmain"></div></div><aside class="total" id="ltotal" aria-label="List total"></aside></div>`;
    setupSuggest($("#lq"),$("#lsug"),id=>{ listAdd({id,n:byId[id].name}); save(); Sfx.pop(); refresh(); },id=>state.list.some(l=>l.id===id));
  }
  const by={}; state.list.forEach((l,k)=>{ const a=aisleOf(l); (by[a]=by[a]||[]).push([l,k]); });
  $("#lmain").innerHTML=state.list.length?AISLES.filter(a=>by[a]).map(a=>`<section class="aisle" aria-label="${a}"><h3>${a} <span class="note">${by[a].length}</span></h3><div class="lrows ls">${by[a].map(([l,k])=>`<div class="lrow${l.done?" done":""}">
      <button class="check" data-act="list-toggle" data-k="${k}" aria-pressed="${l.done}" aria-label="${l.done?"Got":"Need"} ${esc(l.name)}"><span>✓</span></button>
      ${l.id&&PH.i[l.id]?`<img src="${PH.i[l.id]}" alt="">`:""}
      <div class="info"><b>${esc(l.name)}</b><small>${esc(l.unit)}${l.id?" "+srcTag(byId[l.id]):""}${l.for.length?` · for ${esc(l.for.slice(0,2).join(", "))}${l.for.length>2?` +${l.for.length-2}`:""}`:""}</small></div>
      <div class="qty"><button data-act="list-qty" data-k="${k}" data-d="-1" aria-label="One less ${esc(l.name)}">−</button><output aria-label="Quantity">${l.q}</output><button data-act="list-qty" data-k="${k}" data-d="1" aria-label="One more ${esc(l.name)}">+</button></div>
      <div class="price">${fmt(l.price*l.q)}</div></div>`).join("")}</div></section>`).join("")
    :`<div class="empty" style="margin-top:16px"><b>Your list is empty.</b>Add the missing items from any recipe, or let the week plan build a list for you.<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px"><button class="btn primary small" data-act="tab" data-tab="home">Pick tonight's dinner</button><button class="btn ghost small" data-act="tab" data-tab="plan">Plan the week</button></div></div>`;
  const tot=listTotal(), got=listTotal(true), wk=+state.budget.weekly||0, n=state.list.length, done=state.list.filter(l=>l.done).length;
  $("#ltotal").innerHTML=`${tagHTML(tot,{size:"lg",unit:"estimated total",sub:`${n} item${n===1?"":"s"} · ${fmt(got)} in cart`,over:wk>0&&tot>wk,noOver:true})}
    ${wk?`<p class="bud">Weekly budget <b>${fmt(wk)}</b>: ${tot>wk?`<b style="color:var(--sale-ink)">${fmt(tot-wk)} over</b>`:`${fmt(wk-tot)} left`}</p><div class="bar" aria-hidden="true"><i class="${tot>wk?"over":""}" style="transform:scaleX(${Math.min(1,tot/wk)})"></i></div>`:`<p class="bud">Set a weekly budget to see how this compares. <button class="link" data-act="budget">Set budget</button></p>`}
    <div class="acts">${n?`<button class="btn primary" data-act="list-share">${ICON.share}Share list</button>${done?`<button class="btn go" data-act="list-got">${ICON.check}Put ${done} checked item${done>1?"s":""} in my pantry</button>`:""}<button class="btn ghost" data-act="list-clear">Clear list</button>`:""}</div>
    <p class="note">Prices are averages, so your store may differ. Package prices assume you buy the whole package.</p>`;
}

/* ================ WEEK PLAN ================ */
function renderPlan(){
  const v=$("#v-plan"), wk=+state.budget.weekly||25, n=state.budget.nights||5, rs=planRecipes();
  const cost=rs.length?planCost(rs):0, sh=sharedMap(rs), days=planDays(rs.length), servings=rs.reduce((s,r)=>s+r.serves,0);
  const shareOf=k=>Object.entries(sh).filter(([,ks])=>ks.includes(k)).map(([id])=>id);
  v.innerHTML=`<div class="vh"><div><h1 id="h-plan">Week plan</h1><p>Set a budget and DormDish picks dinners that share ingredients, so one bag of rice or one onion covers several nights.</p></div></div>
    <form class="plan-form" id="planForm"><div class="f"><span id="pw-l">Budget for the week</span><div class="money"><span aria-hidden="true">$</span><input id="pw" inputmode="decimal" value="${esc(state.budget.weekly||"25")}" aria-labelledby="pw-l" autocomplete="off"></div></div>
      <div class="f"><span id="pn-l">Dinners to cook</span><div class="stepper" role="group" aria-labelledby="pn-l"><button type="button" data-act="plan-nights" data-d="-1" aria-label="One fewer dinner">−</button><output id="pn">${n}</output><button type="button" data-act="plan-nights" data-d="1" aria-label="One more dinner">+</button></div></div>
      <button class="btn primary" type="submit">${ICON.calendar}${rs.length?"Make a new plan":"Make my plan"}</button>
      <p class="note" style="flex-basis:100%">Uses your pantry, diet and kitchen (${esc(kitSummary())}). Recipes under 45 minutes only.</p></form>
    ${rs.length?`<div class="plan-sum">
        ${tagHTML(cost,{size:"lg",unit:"groceries",sub:`budget ${fmt(wk)}${cost>wk?` · ${fmt(cost-wk)} over`:` · ${fmt(wk-cost)} left`}`,over:cost>wk,noOver:true})}
        <div class="stat"><b>${rs.length}</b>dinners</div><div class="stat"><b>${servings}</b>servings with leftovers</div><div class="stat"><b>${fmt(cost/servings)}</b>per serving</div><div class="stat"><b>${Object.keys(sh).length}</b>shared ingredients</div>
        <button class="btn go" data-act="plan-to-list">${ICON.cart}Add groceries to list</button></div>
      <div class="line" role="list">${rs.map((r,k)=>{ const s=shareOf(k).filter(id=>sh[id].some(j=>j<k));
        return `<div class="stop${s.length?" shared":""}" role="listitem"><img src="${r.photo}" ${r.fb?`data-fb="${r.fb}"`:""} alt=""><div><span class="dn">${days[k]}</span><h3><button class="plink" data-act="recipe" data-id="${r.id}">${esc(r.name)}</button></h3>
          <div class="meta"><span>${ICON.clock}${r.min} min</span><span>${fmt(rPer(r))} a plate</span><span>${r.serves} servings</span></div>
          ${s.length?`<div class="share">${s.slice(0,4).map(id=>`<span>Reuses ${esc((byId[id].short||byId[id].name).toLowerCase())}</span>`).join("")}</div>`:""}</div>
          <div class="acts"><button class="btn ghost small" data-act="plan-swap" data-k="${k}">${ICON.swap}Swap</button><button class="btn ghost small" data-act="cook-recipe" data-id="${r.id}">${ICON.play}Cook</button></div></div>`; }).join("")}</div>
      ${Object.keys(sh).length?`<section class="sec" aria-labelledby="h-shr">${secH("Bought once, used more than once","","","h-shr")}<div class="shared-list">${Object.entries(sh).map(([id,ks])=>`<span>${PH.i[id]?`<img src="${PH.i[id]}" alt="">`:""}${esc(byId[id].name)}: ${ks.map(k=>days[k]).join(", ")}</span>`).join("")}</div></section>`:""}`
    :`<div class="empty" style="margin-top:18px"><b>No plan yet.</b>Pick a budget and how many dinners, then tap “Make my plan”.</div>`}
    ${footerHTML()}`;
  $("#planForm").addEventListener("submit",e=>{ e.preventDefault(); makePlan(); });
  $("#pw").addEventListener("change",e=>{ const val=e.target.value.replace(/[^0-9.]/g,""); state.budget.weekly=val; save(); badges(); });
}
function makePlan(){
  const val=($("#pw")||{}).value; if(val!=null){ state.budget.weekly=String(val).replace(/[^0-9.]/g,"")||"25"; }
  const n=state.budget.nights||5, wk=+state.budget.weekly||25; let best=null;
  for(let s=0;s<4;s++){ const ids=buildPlan(n,(state.planSeed||0)*7+s), c=planCost(ids.map(id=>rById[id])); if(!best||((c<=wk)&&(best.c>wk||Math.random()<.5))||(best.c>wk&&c<best.c)) best={ids,c}; }
  state.planSeed=(state.planSeed||0)+1;
  state.plan={ids:best.ids,made:isoDay(today0())}; save(); Sfx.chime(); renderPlan(); badges();
  toast(`${best.ids.length} dinners for ${fmt(best.c)}${best.c>wk?`, ${fmt(best.c-wk)} over budget`:""}`);
  const h=$(".plan-sum"); if(h) h.scrollIntoView({behavior:reduceMotion?"auto":"smooth",block:"start"});
}
function swapPlan(k){
  const rs=planRecipes(), others=rs.filter((_,j)=>j!==k), pool=planPool().filter(r=>!rs.includes(r));
  const r=planPick(others,pool,Date.now()%997); if(!r) return;
  state.plan.ids[k]=r.id; save(); Sfx.tap(); renderPlan(); toast(`Swapped in ${r.name}`);
}
function planToList(){
  const rs=planRecipes(), {need,other}=planNeed(rs); let n=0;
  Object.entries(need).forEach(([id,f])=>{ const q=Math.max(1,Math.ceil(f-.02)), names=rs.filter(r=>r.ing.some(i=>i.id&&(i.id===id||(EQUIV[i.id]||[]).includes(id)))).map(r=>r.name);
    const key=id; let x=state.list.find(l=>l.key===key); if(x){ x.q=Math.max(x.q,q); names.forEach(nm=>{ if(!x.for.includes(nm)) x.for.push(nm); }); } else { listAdd({id,n:byId[id].name},names[0]); x=state.list.find(l=>l.key===key); x.q=q; x.for=names; n++; } });
  other.forEach(({i,r})=>{ if(listAdd(i,r.name)) n++; });
  save(); Sfx.pop(); flyPhoto($(".plan-sum .tag"),rs[0]&&rs[0].photo,listTarget()); badges(); toast(`Added ${n} items. List total ${fmt(listTotal())}`);
}

/* ================ SHEETS (native <dialog>: focus trap, Esc, backdrop) ================ */
let sheetOpenFn=null, sheetReturn=null, noReturn=false;
function openSheet(draw){
  const d=$("#sheet"), was=d.open; sheetOpenFn=draw;
  if(!was) sheetReturn=document.activeElement;
  draw(); d.scrollTop=0;
  if(!was){ try{ d.showModal(); }catch(e){ d.setAttribute("open",""); } lockScroll(true); Sfx.whoosh(); }
  const h=$("#sheetTitle"); if(h){ h.setAttribute("tabindex","-1"); h.focus({preventScroll:true}); }
}
function redrawSheet(){ if(!sheetOpenFn||!$("#sheet").open) return; const ae=document.activeElement, key=$("#sheet").contains(ae)?focusKey(ae):null, top=$("#sheet").scrollTop; sheetOpenFn(); $("#sheet").scrollTop=top; if(key) refocus(key,$("#sheet")); }
function closeSheet(){ const d=$("#sheet"); if(d.open) d.close(); }
$("#sheet").addEventListener("close",()=>{ lockScroll($("#cook").open); sheetOpenFn=null; if(noReturn){ noReturn=false; return; } refresh(); const r=sheetReturn; sheetReturn=null; if(r&&document.contains(r)) r.focus({preventScroll:true}); });
$("#sheet").addEventListener("click",e=>{ if(e.target===e.currentTarget){ const b=e.currentTarget.getBoundingClientRect(); if(e.clientY<b.top||e.clientY>b.bottom||e.clientX<b.left||e.clientX>b.right) closeSheet(); } });

let sheetServes=4;
function openRecipe(id){
  const r=rById[id]; if(!r) return; sheetServes=r.serves;
  openSheet(()=>{
    const m=match(r), f=sheetServes/r.serves, c=rCost(r), p=c/r.serves, t=target().v, d=dietCheck(r), km=kitMissing(r), who=prof().name||"you", sp=state.split;
    const confOf=new Map(d.conf.map(x=>[x.i,x])), maxMin=Math.max(1,...r.steps.map(s=>s.min||0)), total=c*f;
    $("#sheetBody").innerHTML=`
      <div class="hphoto"><img src="${r.photo}" ${r.fb?`data-fb="${r.fb}"`:""} alt="">${tagHTML(p,{size:"lg",over:p>t,sub:`${fmt(c)} total · ${r.serves} plates`})}</div><div class="hphoto-sp"></div>
      <h2 id="sheetTitle">${esc(r.name)}</h2>
      <div class="facts"><span>${ICON.clock}${r.min} min</span><span>${difficulty(r)}</span>${kitChips(r).map(k=>`<span>${k}</span>`).join("")}${r.area?`<span>${esc(r.area)}</span>`:""}<span>${p>t?`<b style="color:var(--sale-ink)">Over your ${fmt(t)} plate</b>`:`Under your ${fmt(t)} plate`}</span></div>
      <p style="color:var(--ink-2);margin-top:10px">${esc(r.blurb)}</p>
      ${km.length?`<div class="status kitno"><span class="grow">Needs ${km.map(k=>KITNAME[k]).join(" and ")}, which isn't in your kitchen.</span><button class="link" data-act="profile">Edit kitchen</button></div>`:""}
      ${hasDiet()?(d.ok?`<div class="status dietok">Fits ${esc(who)}${who==="you"?"r":"'s"} diet as written.</div>`
        :d.swaps?`<div class="status diet"><span>Works for ${esc(who)} with ${d.conf.length} swap${d.conf.length>1?"s":""}: ${d.conf.map(x=>`${esc(x.i.n.toLowerCase())} → <b>${esc(x.swap.label)}</b>`).join(", ")}.</span></div>`
        :`<div class="status dietno">Not a fit for ${esc(who)}: ${d.conf.filter(x=>!x.swap).map(x=>`${esc(x.i.n.toLowerCase())} (${esc(x.why.join(", "))})`).join(", ")}.</div>`):""}
      ${m.ready?`<div class="status now">${ICON.check} You have everything for this.</div>`
        :`<div class="status miss"><span class="grow">${state.pantry.size?`You have ${m.have} of ${m.need}. Missing ${esc(list(m.missing.slice(0,8).map(shortName)))}${m.missing.length>8?"…":""}.`:"Tick the boxes for ingredients you already have."}</span><button class="btn primary small" data-act="add-missing" data-id="${r.id}">${ICON.cart}Add ${m.missing.length} to list · ${fmt(missCost(r))}</button></div>`}
      <div class="split" role="group" aria-labelledby="splitL"><span id="splitL" style="font-weight:700">${ICON.people} Splitting with roommates?</span>
        <div class="stepper"><button data-act="split" data-d="-1" aria-label="Fewer people">−</button><output aria-label="People">${sp}</output><button data-act="split" data-d="1" aria-label="More people">+</button></div>
        <span class="each">${sp>1?`${fmt(total)} ÷ ${sp} = <b>${fmt(total/sp)}</b> each`:`<b>${fmt(total)}</b> for ${sheetServes} servings`}</span>
        <button class="btn ghost small" data-act="share-recipe" data-id="${r.id}">${ICON.share}Share</button></div>
      <div class="serves-row"><h3>Ingredients</h3><div class="stepper" role="group" aria-label="Servings"><button data-act="sheet-serves" data-d="-1" aria-label="Fewer servings">−</button><output>${sheetServes}</output><button data-act="sheet-serves" data-d="1" aria-label="More servings">+</button></div><span class="note">servings · about ${fmt(total)} total</span></div>
      <ul class="ings">${r.ing.map(i=>{ const h=!!(i.id&&hasItem(i.id)), cf=confOf.get(i);
        return `<li class="${h?"has":""}${i.o?" staple":""}">${i.id&&!STAPLES.has(i.id)?`<button class="ck" data-act="pantry-in-sheet" data-id="${i.id}" aria-pressed="${h}" aria-label="I have ${esc(i.n)}"><span>✓</span></button>`:`<span class="ck" aria-hidden="true"></span>`}${ingImg(i)}<span class="n"><b>${esc(scaleMeasure(i.m,f))}</b> ${esc(i.n)}${i.p?`, ${esc(i.p)}`:""}${i.o?`<small>${STAPLES.has(i.id)?"Pantry staple, assumed":"Optional"}</small>`:""}${cf?`<span class="swp">${cf.swap?`Swap: ${esc(cf.swap.label)}`:`Has ${esc(cf.why.join(", "))}`}</span>`:""}</span><span class="c">${fmt(i.c*f)}</span></li>`; }).join("")}</ul>
      <h3>Steps</h3>
      <ol class="steps">${r.steps.map(s=>`<li>${s.g?"":`<b>${esc(s.t)}</b>`}<p>${esc(s.x)}</p>${s.min?`<span class="note">${s.min} min</span><span class="dur" style="width:${Math.max(6,Math.round(s.min/maxMin*100))}%" aria-hidden="true"></span>`:""}${s.temp?`<span class="temp">Safe temp: ${esc(s.temp)}</span>`:""}</li>`).join("")}</ol>
      ${r.src==="mdb"?`<p class="src-note">Recipe and photo adapted from TheMealDB. Costs are DormDish estimates from average grocery prices.</p>`:""}
      <div class="sheet-actions"><button class="btn ghost" data-act="recipe-to-mix" data-id="${r.id}">${ICON.plus}Add to Mix</button><button class="btn ${m.ready?"go":"primary"}" data-act="cook-recipe" data-id="${r.id}">${ICON.play}Start cook mode</button></div>`;
  });
}
function openProfile(){
  const draw=()=>{
    const p=prof(), k=kit(), fits=RECIPES.filter(usable).length;
    $("#sheetBody").innerHTML=`<h2 id="sheetTitle" style="margin-top:8px">Who's cooking?</h2>
      <p style="color:var(--ink-2);margin:0 0 14px">Each roommate can have their own diet and kitchen on this device. DormDish hides recipes that don't fit and suggests swaps when it can.</p>
      <div class="who" role="group" aria-label="Profiles">${state.profiles.map(x=>`<button data-act="switch-profile" data-p="${x.id}" aria-pressed="${x.id===p.id}"><span class="av" aria-hidden="true">${esc((x.name||"?").charAt(0).toUpperCase())}</span>${esc(x.name||"Unnamed")}</button>`).join("")}<button data-act="add-profile"><span class="av" style="background:var(--panel);color:var(--ink)" aria-hidden="true">+</span>Add roommate</button></div>
      <label class="field"><b>Name</b><input id="pname" type="text" value="${esc(p.name)}" placeholder="Your first name" autocomplete="given-name" maxlength="24"></label>
      <h3>Kitchen</h3><p class="note" style="margin:-4px 0 10px">What can you cook with? Recipes that need anything else are hidden.</p>
      <div class="kitgrid">${KIT.map(([id,l,dsc])=>`<button class="dcard" data-act="kit" data-k="${id}" aria-pressed="${!!k[id]}"><span class="tick" aria-hidden="true">${k[id]?"✓":""}</span><b>${l}</b><small>${dsc}</small></button>`).join("")}</div>
      <h3>Dietary needs</h3>
      <div class="dgrid">${DIETS.map(d=>`<button class="dcard" data-act="diet" data-d="${d.id}" aria-pressed="${p.diets.includes(d.id)}"><span class="tick" aria-hidden="true">${p.diets.includes(d.id)?"✓":""}</span><b>${d.label}</b><small>${d.d}</small></button>`).join("")}</div>
      <h3>Foods you avoid</h3>
      <p class="note" style="margin:-4px 0 8px">Dislikes or allergies not listed above. These never show up in ideas.</p>
      <div class="addbox" id="abox"><label class="sbox">${ICON.search}<span class="sr">Add a food to avoid</span><input id="aq" type="search" placeholder="e.g. mushrooms" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="asug" aria-autocomplete="list"></label><div class="suggest" id="asug" role="listbox" aria-label="Matching groceries"></div></div>
      <div class="avoid">${p.avoid.map(id=>`<span><img src="${PH.i[id]}" alt="">${esc(byId[id].name)}<button data-act="unavoid" data-id="${id}" aria-label="Stop avoiding ${esc(byId[id].name)}">${ICON.x}</button></span>`).join("")}</div>
      <div class="status dietok" style="margin-top:18px" role="status">${fits} of ${RECIPES.length} recipes work for ${esc(p.name||"you")}.</div>
      <p class="note" style="margin-top:8px">Diet labels are a guide. Always check packages for allergens, especially for serious allergies.</p>
      <div class="sheet-actions">${state.profiles.length>1?`<button class="btn ghost" data-act="del-profile">Remove ${esc(p.name||"this profile")}</button>`:""}<button class="btn primary" data-act="close-sheet">Done</button></div>`;
    $("#pname").addEventListener("input",e=>{ prof().name=e.target.value.trim(); save(); badges(); });
    setupSuggest($("#aq"),$("#asug"),id=>{ const pr=prof(); if(!pr.avoid.includes(id)){ pr.avoid.push(id); save(); Sfx.tap(); redrawSheet(); badges(); setTimeout(()=>{ const a=$("#aq"); if(a) a.focus(); },0); } },id=>prof().avoid.includes(id));
  };
  openSheet(draw);
}
function openBudget(){
  const b=state.budget;
  const drawT=()=>{ const t=target(); const why=t.why==="default"?`No budget set, so DormDish aims for ${fmt(DEFAULT_TARGET)} a plate.`:t.why==="week"?`${fmt(+b.weekly)} ÷ ${b.nights} dinners.`:"Your per-plate limit."; $("#tcard").innerHTML=`<small>Your target per plate</small>${tagHTML(t.v,{size:"lg"})}<small>${why}</small>`; };
  openSheet(()=>{
    $("#sheetBody").innerHTML=`<h2 id="sheetTitle" style="margin-top:8px">What can you spend?</h2>
      <p style="color:var(--ink-2);margin:0 0 6px">Both are optional. DormDish uses whichever is tighter.</p>
      <div class="field"><b id="bq-l">Quick pick per plate</b><div class="chips" role="group" aria-labelledby="bq-l">${[1.5,2,2.5,3,4].map(v=>`<button class="fc" data-act="quick-budget" data-d="${v}" aria-pressed="${parseFloat(b.perPlate)===v&&!(+b.weekly)}">${fmt(v)}</button>`).join("")}</div></div>
      <div class="field"><b id="bw-l">Food budget per week</b><small>Money for dinners this week</small><div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center"><div class="money"><span aria-hidden="true">$</span><input id="bw" inputmode="decimal" placeholder="25" value="${esc(b.weekly)}" autocomplete="off" aria-labelledby="bw-l"></div>
        <div class="stepper" role="group" aria-label="Dinners per week"><button type="button" data-n="-1" aria-label="Fewer dinners">−</button><output id="bn">${b.nights}</output><button type="button" data-n="1" aria-label="More dinners">+</button></div><span class="note">dinners</span></div></div>
      <div class="field"><b id="bp-l">Max per plate</b><small>Most you'll spend on one serving</small><div class="money" style="width:fit-content"><span aria-hidden="true">$</span><input id="bp" inputmode="decimal" placeholder="${DEFAULT_TARGET.toFixed(2)}" value="${esc(b.perPlate)}" autocomplete="off" aria-labelledby="bp-l"></div></div>
      <div class="target-card" id="tcard" role="status"></div>
      <div class="sheet-actions"><button class="btn ghost" data-act="budget-clear">Clear</button><button class="btn primary" data-act="close-sheet">Save</button></div>`;
    const clean=el=>{ const v=el.value.replace(/[^0-9.]/g,"").replace(/(\..*)\./g,"$1"); if(v!==el.value) el.value=v; return v; };
    const upd=()=>{ save(); drawT(); badges(); };
    $("#bw").addEventListener("input",e=>{ b.weekly=clean(e.target); upd(); });
    $("#bp").addEventListener("input",e=>{ b.perPlate=clean(e.target); upd(); });
    $$("#sheetBody [data-n]").forEach(btn=>btn.addEventListener("click",e=>{ e.preventDefault(); b.nights=Math.max(1,Math.min(14,b.nights+ +btn.dataset.n)); $("#bn").textContent=b.nights; Sfx.tap(); upd(); }));
    drawT();
  });
}

/* ---- built-in chef ---- */
const STYLES = [
 {k:"stirfry",t:p=>`${p} Stir-Fry Bowl`,e:"🥢",bases:["rice","jasmine","brownrice","ramen","eggnood","quinoa"],flav:["soy","teri","sriracha","garlic","garpow","fstir","fbroc"],need:"soy",defBase:"rice",blurb:"Hot pan, quick sear, glossy sauce over rice. Takeout energy, dorm budget.",finish:"Toss everything in the sauce for the last minute so it glazes, then pile it over the base."},
 {k:"friedrice",t:p=>`${p} Fried Rice`,e:"🍳",bases:["rice","jasmine","brownrice"],flav:["soy","sriracha","eggs","fpeas","fmixed","garlic","onion"],need:"soy",defBase:"rice",blurb:"Crispy rice, a little egg, whatever veg you have. The ultimate fridge clean-out.",finish:"Push everything aside, scramble an egg in the gap if you have one, then stir in the rice and soy and let it crisp 2 minutes."},
 {k:"tacos",t:p=>`${p} Tacos`,e:"🌮",bases:["corntort","flourtort"],flav:["taco","salsa","chili","cumin","hotsauce","cheddar","onion","pepper"],need:"taco",defBase:"corntort",blurb:"Season it, sear it, stuff it into warm tortillas. Every night can be taco night.",finish:"Spoon the filling into warm tortillas and top with salsa or cheese."},
 {k:"bowl",t:p=>`${p} Burrito Bowl`,e:"🥙",bases:["rice","jasmine","brownrice"],flav:["taco","salsa","chili","cumin","bbeans","fcorn","ccorn","cheddar","pinto"],need:"salsa",defBase:"rice",blurb:"Rice on the bottom, everything saucy on top. Meal-preps like a dream.",finish:"Layer the base, then the skillet mix, then salsa and cheese on top."},
 {k:"pasta",t:p=>`${p} Pasta`,e:"🍝",bases:["spag","penne","elbow","rotini","eggnood"],flav:["psauce","ctom","tsauce","italian","garlic","butter","cheddar","fspin","flakes"],need:"psauce",defBase:"spag",blurb:"A big pot of pasta tossed with a quick pan sauce. Cheap, cozy, done.",finish:"Toss the drained pasta in the pan with a splash of pasta water until glossy."},
 {k:"hash",t:p=>`${p} Skillet Hash`,e:"🥔",bases:["potato","sweetp","hashb"],flav:["eggs","onion","pepper","paprika","cheddar","hotsauce","ketchup"],need:"onion",defBase:"potato",blurb:"Crispy potatoes with everything folded in. Breakfast-for-dinner approved.",finish:"Fold everything into the crispy potatoes and top with a fried egg if you have one."},
 {k:"soup",t:p=>`${p} Noodle Soup`,e:"🍜",bases:["ramen","eggnood"],flav:["broth","bouil","soy","eggs","fspin","sriracha","garlic"],need:"bouil",defBase:"ramen",blurb:"Brothy, slurpy, warming. Upgrades instant noodles into an actual meal.",finish:"Simmer everything in about 2 cups of broth per serving and add the noodles for the last 3 minutes."},
 {k:"quesadilla",t:p=>`${p} Quesadillas`,e:"🫓",bases:["flourtort"],flav:["cheddar","salsa","refried","taco","bbeans","pepper"],need:"cheddar",defBase:"flourtort",blurb:"Melty, crispy, dunkable. Fill a tortilla with what you've got and toast it.",finish:"Spread the filling on half a tortilla with cheese, fold, and toast 2–3 minutes per side."},
 {k:"toast",t:p=>`${p} Loaded Toast`,e:"🍞",bases:["bread","pita"],flav:["eggs","cheddar","hotsauce","tomato","pb","spinach","mayo"],need:"eggs",defBase:"bread",blurb:"Thick toast piled high. Fast, filling, and weirdly fancy.",finish:"Toast the bread and pile everything on top. Finish with hot sauce."}
];
const BASE_STEP = {
 rice:["Start the rice","Rinse ¼ cup dry rice per serving, add twice as much water and a pinch of salt. Boil, cover, simmer on low. Don't peek.",18],
 brownrice:["Start the brown rice","¼ cup per serving and 2½ times the water. Boil, cover, simmer on low.",40],
 pasta:["Boil the pasta","Cook 2 oz per serving in well-salted boiling water until just tender. Save a mug of the water, then drain.",10],
 ramen:["Cook the noodles","Boil 3 minutes and drain. Skip the flavor packet or use half; it's mostly salt.",3],
 cous:["Make the couscous","Pour boiling water (same amount as the couscous) over it, cover 5 minutes, fluff with a fork.",5],
 quinoa:["Cook the quinoa","Rinse it, add twice the water, simmer covered.",15],
 oats:["Cook savory oats","Simmer ½ cup oats per serving in water or broth until creamy.",5],
 potato:["Crisp the potatoes","Cut into small cubes and fry in oil over medium, covered at first, until golden and a fork slides in.",14],
 hashb:["Crisp the hash browns","Spread thin in a hot oiled pan. Leave them alone 5 minutes, flip in sections, cook 5 more.",10],
 mashed:["Make the mash","Stir the flakes into hot water or milk with a little butter.",3],
 tort:["Warm the tortillas","At the very end, 30 seconds per side in a dry pan.",1,true],
 bread:["Toast the bread","Toast it right before serving so it stays crisp.",2,true]
};
const BASEKEY = {rice:"rice",jasmine:"rice",brownrice:"brownrice",spag:"pasta",penne:"pasta",elbow:"pasta",rotini:"pasta",eggnood:"pasta",ramen:"ramen",cous:"cous",quinoa:"quinoa",oats:"oats",potato:"potato",sweetp:"potato",hashb:"hashb",mashed:"mashed",corntort:"tort",flourtort:"tort",bread:"bread",pita:"bread"};
const PROT_STEP = {
 eggs:["Cook the eggs","Scramble over medium-low, or fry them whole. Done when no runny white is left.",3],
 chbreast:["Cook the chicken","Cut into bite-size pieces and cook in a hot oiled pan, turning, until no pink is left in the thickest piece.",7,"165°F inside"],
 chthigh:["Cook the chicken thighs","Sear skin-side down until crisp, flip, cover and cook on medium-low.",25,"165°F inside"],
 gbeef:["Brown the beef","Break it up and cook until no pink is left. Pour extra fat into a can, never down the sink.",8,"160°F"],
 gturkey:["Brown the turkey","Break it up with a little oil and cook until no pink is left.",8,"165°F"],
 pork:["Cook the pork","Sear 4–5 minutes per side, rest 3 minutes, then slice.",10,"145°F + 3 min rest"],
 bacon:["Crisp the bacon","Start in a cold pan over medium. Chop it, and keep a spoonful of the fat for cooking.",8],
 sausage:["Brown the sausage","Slice or crumble it and cook through.",7,"160°F"],
 hotdog:["Brown the hot dogs","Slice into coins and brown them.",4],
 shrimp:["Warm the shrimp","They're already cooked: thaw under cold water and toss in for the last 2 minutes.",2],
 tilapia:["Cook the fish","Season and pan-fry 3–4 minutes per side until it flakes.",8,"145°F"],
 tofu:["Crisp the tofu","Press out the water, cube it, and fry in oil, turning, until golden.",9],
 lentils:["Simmer the lentils","Rinse, cover with 3 times the water, simmer until soft, then drain.",20]
};
const GENERIC_FLAV = ["oil","olive","butter","salt","blackpep","garpow","onpow","flakes","hotsauce"];
function buildSteps(ids, style){
  const it=ids.map(id=>byId[id]).filter(Boolean), cat=c=>it.filter(i=>i.cat===c), has=id=>it.some(i=>i.id===id), S=[];
  const nm=a=>list(a.map(i=>i.name.toLowerCase()));
  const raw=it.some(i=>["chbreast","chthigh","gbeef","gturkey","pork","sausage","tilapia","bacon"].includes(i.id));
  const chop=it.filter(i=>["onion","pepper","carrot","zucc","mush","cabbage","celery","garlic","broccoli","potato","sweetp","tomato","chbreast","tofu","romaine"].includes(i.id));
  S.push({title:"Prep first",text:chop.length?`Chop before the heat goes on: ${nm(chop)}. Cooking moves fast once it starts.`:"Open cans, measure everything and grab a spatula. Cooking moves fast once it starts.",temp:raw?"Wash hands & board after raw meat":null});
  const bases=cat("base").filter(b=>BASEKEY[b.id]);
  bases.filter(b=>!BASE_STEP[BASEKEY[b.id]][3]).forEach(b=>{const [t,x,m]=BASE_STEP[BASEKEY[b.id]]; S.push({title:t,text:x,min:m});});
  const fat=it.find(i=>["oil","olive","butter"].includes(i.id));
  S.push({title:"Heat the pan",text:`Heat ${fat?"1 tbsp of "+fat.name.toLowerCase():"a little oil"} per serving over medium until it shimmers.`});
  const arom=cat("veg").filter(v=>["onion","pepper","carrot","celery","cabbage","zucc","mush","broccoli"].includes(v.id));
  if(arom.length) S.push({title:"Soften the veg",text:`Cook the ${nm(arom)} with a pinch of salt until soft and a little browned.`,min:6});
  const spices=cat("flavor").filter(f=>["garpow","onpow","chili","cumin","paprika","italian","flakes","taco"].includes(f.id));
  const cooked=cat("protein").filter(p=>PROT_STEP[p.id]);
  cooked.forEach(p=>{const s=PROT_STEP[p.id]; S.push({title:s[0],text:s[1]+(spices.length&&p.id!=="lentils"?` Shake in the ${nm(spices)} as it cooks.`:""),min:s[2],temp:s[3]||null});});
  if(spices.length && !cooked.some(p=>p.id!=="lentils")) S.push({title:"Toast the spices",text:`Stir in the ${nm(spices)} for 30 seconds until it smells amazing.`});
  if(has("garlic")) S.push({title:"Garlic time",text:"Stir in the minced garlic for 30 seconds. Any longer and it turns bitter."});
  const liq=it.filter(i=>["ctom","tsauce","psauce","broth","bouil"].includes(i.id));
  if(liq.length) S.push({title:"Simmer",text:`Add the ${nm(liq)}${has("bouil")?" (dissolve the cube in ½ cup hot water)":""} and simmer until it thickens a little.`,min:5});
  const quick=cat("veg").filter(v=>v.id.startsWith("f")||["ccorn","gbeans","spinach"].includes(v.id));
  if(quick.length) S.push({title:"Add the quick veg",text:`Add the ${nm(quick)} for the last few minutes, straight from the bag or can.`,min:4});
  const warm=cat("protein").filter(p=>!PROT_STEP[p.id] && !["cheddar","milk","pb"].includes(p.id));
  if(warm.length) S.push({title:"Warm the protein",text:`Drain the ${nm(warm)}${warm.some(p=>/bean|chick/i.test(p.name))?" (rinse beans to cut the salt)":""} and stir in to heat through. It's already cooked.`,min:2});
  if(has("pb")) S.push({title:"Peanut sauce",text:"Stir 2 tbsp peanut butter per serving with a splash of hot water (and soy if you have it) until smooth."});
  const sauces=cat("flavor").filter(f=>["soy","teri","sriracha","hotsauce","salsa","bbq","ketchup","lemon","vinegar","mayo","mustard"].includes(f.id));
  if(sauces.length) S.push({title:"Sauce it",text:`Add the ${nm(sauces)} and toss. Start small, taste, add more.`});
  S.push({title:"Bring it together",text:style.finish});
  bases.filter(b=>BASE_STEP[BASEKEY[b.id]][3]).forEach(b=>{const [t,x,m]=BASE_STEP[BASEKEY[b.id]]; S.push({title:t,text:x,min:m});});
  if(has("cheddar")) S.push({title:"Melt the cheese",text:"Scatter it on top and cover the pan for a minute.",min:1});
  if(has("romaine")||has("tomato")) S.push({title:"Fresh on top",text:"Rinse and chop the fresh stuff and pile it on at the end."});
  S.push({title:"Eat & pack leftovers",text:"Plate it up. Leftovers go in the fridge within 2 hours and keep 3–4 days."});
  return S;
}
function chefIdeas(ids){
  const set=new Set(ids), items=ids.map(i=>byId[i]);
  const anyBase=items.some(i=>i.cat==="base");
  const scored=STYLES.map((s,o)=>{ const b=items.find(i=>s.bases.includes(i.id)); let sc=(b?6:0)+s.flav.filter(f=>set.has(f)).length*1.5-(anyBase&&!b?3:0)-o*.01; return {s,b,sc}; }).sort((a,b)=>b.sc-a.sc);
  const out=[], usedKinds=new Set(), usedBase=new Set();
  for(const pass of [0,1]) for(const {s,b} of scored){
    if(out.length>=3) break;
    if(usedKinds.has(s.k)) continue;
    if(s.k==="friedrice" && usedKinds.has("stirfry") && !set.has("eggs")) continue;
    const bb=(b||byId[s.defBase]).id;
    if(pass===0 && usedBase.has(bb)) continue;
    usedKinds.add(s.k); usedBase.add(bb);
    const base=b||byId[s.defBase];
    if(!dietOK(base.id)) continue;
    const extras=[];
    if(!b && !hasItem(base.id)) extras.push(base.id);
    const sauceHave=s.flav.some(f=>set.has(f)&&byId[f].cat==="flavor");
    if(!sauceHave && !set.has(s.need) && !hasItem(s.need) && dietOK(s.need) && extras.length<2) extras.push(s.need);
    const uses=ids.filter(id=>{ const i=byId[id]; if(i.cat==="base") return id===base.id; if(i.cat==="flavor") return s.flav.includes(id)||GENERIC_FLAV.includes(id); return true; });
    if(!uses.includes(base.id)) uses.unshift(base.id);
    if(!b && !extras.includes(base.id) && !set.has(base.id)) {/* base from pantry */}
    const skipped=ids.filter(id=>!uses.includes(id));
    const prot=items.find(i=>i.cat==="protein" && i.id!=="milk" && i.id!=="cheddar")||items.find(i=>i.id==="cheddar");
    const pname=prot?prot.short:items.some(i=>i.cat==="veg")?"Veggie":"Pantry";
    const allIds=[...new Set([...uses,...extras])];
    const steps=buildSteps(allIds,s);
    const baseMin=Math.max(0,...steps.filter(x=>/rice|quinoa|lentil/i.test(x.title)).map(x=>x.min||0));
    const rest=steps.filter(x=>!/rice|quinoa|lentil/i.test(x.title)).reduce((a,x)=>a+(x.min||0),0);
    out.push({name:s.t(pname),emoji:s.e,blurb:s.blurb,uses:uses.filter(id=>set.has(id)||hasItem(id)),extras:extras.map(id=>({id,name:byId[id].name,cost:per(byId[id])})),skipped,
      per:allIds.reduce((a,id)=>a+per(byId[id]),0),minutes:Math.max(10,Math.max(baseMin,rest)+5),steps,src:"local"});
  }
  return out;
}

/* ---- AI chef (Claude, available when opened inside Claude) ---- */
try{ if(window.claude && typeof window.claude.use==="function"){ window.claude.use("sample").then(s=>{ aiSample=s||null; if(state.tab==="mix") updateMix(); }).catch(()=>{ aiSample=null; }); } }catch(e){}
function resolveName(n){
  const s=String(n||"").toLowerCase().trim(); if(!s) return null;
  const pool=[...state.mix,...state.pantry].map(id=>byId[id]).filter(Boolean);
  return (pool.find(i=>i.name.toLowerCase()===s)||pool.find(i=>s.includes(i.name.toLowerCase())||i.name.toLowerCase().includes(s))||pool.find(i=>i.name.toLowerCase().split(/\W+/).some(w=>w.length>3&&s.includes(w)))||{}).id||null;
}
async function aiIdeas(ids, signal){
  const t=target().v;
  const mixList=ids.map(id=>`- ${byId[id].name} (${fmt(per(byId[id]))}/serving)`).join("\n");
  const pantryList=[...state.pantry].filter(id=>!ids.includes(id)).map(id=>byId[id].name).join(", ")||"nothing else";
  const prompt=`You are DormDish's chef for broke college students cooking in a dorm or small apartment kitchen (their equipment: ${kitSummary()}).

Ingredients they want to use:
${mixList}

Also in their pantry: ${pantryList}. Salt, pepper and oil are always available.
Budget: about ${fmt(t)} per serving.${dietPromptLine()}

Suggest 3 different, realistic dinners that use mostly the ingredients above. Each may add at most 2 cheap extra groceries. Keep steps short and clear for a beginner, and include safe internal temperatures for any meat.

Reply with only a JSON array of 3 objects shaped like this:
[{"name":"Garlic Chicken Fried Rice","emoji":"🍳","blurb":"One fun sentence.","uses":[{"name":"exact ingredient name from the list above","amount":"1 cup"}],"extras":[{"name":"green onions","amount":"2 stalks","cost_per_serving":0.25}],"minutes":25,"steps":[{"title":"Start the rice","text":"Short instruction.","minutes":18,"temp":""}]}]
Give every ingredient a real amount for 4 servings (cups, tbsp, tsp, oz, cans or counts). Mention amounts in the steps too. Use 4 to 7 steps. "minutes" on a step is a timer length, or 0 if none.`;
  const data=await aiSample.json(prompt,{signal,modelTier:"quick"});
  if(!Array.isArray(data)) throw {code:"invalid_json"};
  return data.slice(0,3).filter(d=>d&&d.name).map(d=>{
    const amounts={}; const uses=[...new Set((Array.isArray(d.uses)?d.uses:[]).map(u=>{ const id=resolveName(typeof u==="string"?u:u&&u.name); if(id&&u&&u.amount) amounts[id]=String(u.amount).slice(0,30); return id; }).filter(Boolean))];
    const extras=(Array.isArray(d.extras)?d.extras:[]).slice(0,2).map(x=>{ const id=resolveName(x&&x.name); return {id:id&&!uses.includes(id)?id:null,amount:String((x&&x.amount)||"").slice(0,30),name:String((x&&x.name)||"extra").slice(0,40),cost:Math.max(0,Math.min(5,+((x&&x.cost_per_serving)||0)))}; });
    const steps=(Array.isArray(d.steps)?d.steps:[]).slice(0,9).map(st=>({title:String(st&&st.title||"Next").slice(0,60),text:String(st&&st.text||"").slice(0,400),min:Math.max(0,Math.min(90,Math.round(+(st&&st.minutes)||0))),temp:st&&st.temp?String(st.temp).slice(0,40):null}));
    return {amounts,name:String(d.name).slice(0,60),emoji:String(d.emoji||"🍽️").slice(0,4),blurb:String(d.blurb||"").slice(0,200),uses,extras,skipped:ids.filter(id=>!uses.includes(id)),
      per:uses.reduce((a,id)=>a+per(byId[id]),0)+extras.reduce((a,x)=>a+x.cost,0),minutes:Math.max(5,Math.min(120,Math.round(+d.minutes||20))),
      steps:steps.length?steps:[{title:"Cook",text:String(d.blurb||"")}],src:"ai"};
  });
}
function dietPromptLine(){
  const p=prof(), parts=[];
  if(p.diets.length) parts.push("Dietary needs: "+p.diets.map(d=>DIETS.find(x=>x.id===d).label).join(", ")+".");
  if(p.avoid.length) parts.push("Never use: "+p.avoid.map(id=>byId[id].name).join(", ")+".");
  return parts.length?"\n"+parts.join(" ")+" Every idea and every extra must respect this.":"";
}
async function getIdeas(){
  if(!state.mix.length||state.thinking) return;
  const safe=state.mix.filter(dietOK), skipped=state.mix.filter(id=>!dietOK(id));
  state.thinking=true; state.ideas=null; updateMix();
  Sfx.sizzle(aiSample?2.2:1.4); buzz([10,40,10]);
  if(G && !reduceMotion) gsap.fromTo(".basket",{rotation:-1},{rotation:1,duration:.08,repeat:7,yoyo:true,ease:"sine.inOut",clearProps:"rotation"});
  let ideas, note=skipped.length?`Left out ${skipped.map(id=>byId[id].name.toLowerCase()).join(", ")} because of your diet. `:"";
  const ids=safe.length?safe:[...state.mix];
  if(aiSample){
    ideaCtl=new AbortController();
    try{ ideas=await aiIdeas(ids,ideaCtl.signal); if(!ideas.length) throw {code:"empty"}; }
    catch(e){
      if(e&&e.code==="cancelled"){ state.thinking=false; updateMix(); return; }
      if(e&&["not_granted","sampling_disabled","not_declared","capability_disabled","capability_removed"].includes(e.code)) aiSample=null;
      note+=e&&e.code==="rate_limited"?"Claude is busy, so here are built-in ideas. ":"Couldn't reach Claude, so here are built-in ideas. ";
      ideas=chefIdeas(ids);
    }
    ideaCtl=null;
  } else { await new Promise(r=>setTimeout(r,reduceMotion?0:1000)); ideas=chefIdeas(ids); }
  state.thinking=false; state.ideas={list:ideas,note}; Sfx.chime(); updateMix();
  if(G && !reduceMotion) gsap.from("#ideaOut .idea",{autoAlpha:0,y:40,rotation:()=>gsap.utils.random(-3,3),duration:.7,stagger:.12,ease:"back.out(1.5)"});
  const out=$("#ideaOut"); if(out){ if(lenis) lenis.scrollTo(out,{offset:-90}); else out.scrollIntoView({behavior:"smooth"}); }
}
const ACT_LABEL={chop:"Chopping",stir:"Stirring",whisk:"Whisking",boil:"Boiling",fry:"Frying",bake:"Baking",drain:"Draining",season:"Seasoning",flip:"Flipping",knead:"Shaping",wait:"Resting",plate:"Plating"};
const ACT_TIPS={
  chop:["Curl your fingertips under (the “claw”) and let your knuckles guide the knife.","Cut round things in half first so the flat side sits on the board and can't roll.","Rock the knife: keep the tip on the board and move the handle up and down.","Put a damp paper towel under the board so it doesn't slide."],
  stir:["Scrape the bottom and corners so nothing sticks and burns.","Stir in a slow figure-8 so everything mixes evenly.","Taste as you go, and adjust the salt at the end."],
  whisk:["Tilt the bowl a little and whisk side to side, not only in circles.","A damp towel under the bowl stops it spinning.","Stop when it's smooth with no lumps or streaks."],
  boil:["Rolling boil = big bubbles that keep going when you stir. Simmer = small, lazy bubbles.","A lid makes water boil faster. Take it off once it boils so it doesn't spill over.","Salt pasta water until it tastes like the sea."],
  fry:["Heat the pan first: food should sizzle the second it touches.","Don't crowd the pan, or food steams instead of browning. Cook in batches.","Leave it alone for a minute so it can brown before you move it.","Pat food dry first so the oil doesn't spit."],
  bake:["Preheat fully: most ovens need 10–15 minutes.","Use the middle rack for even cooking.","Oven mitts every time, and pull the rack out instead of reaching in."],
  drain:["Put the colander in the sink first and pour away from you: steam burns.","Save a mug of pasta water before draining. It makes sauces silky.","Give the colander a shake so water doesn't pool."],
  season:["Sprinkle from about a foot up for an even layer.","Add a little, taste, then add more. You can't take salt out.","A squeeze of lemon or a splash of vinegar wakes up a flat dish."],
  flip:["Wait until the edges look set and it lets go of the pan easily.","Slide the spatula all the way under, then flip with a quick wrist turn.","Flip once. Flipping over and over stops it browning."],
  knead:["Lightly flour your hands and the counter so nothing sticks.","Push with the heel of your hand, fold it back, turn it, repeat.","Wet hands work great for shaping patties and balls."],
  wait:["Use this time to wash up. Future you will be grateful.","Resting lets juices settle so meat stays juicy.","Cover it loosely so it stays warm."],
  plate:["Rinse plates with hot water first so the food stays hot longer.","Leftovers go in the fridge within 2 hours and keep 3–4 days.","Garnish last: a few herbs or a squeeze of lime makes it look pro."]
};
const C={wood:"#D9A86C",wood2:"#E9C694",steel:"#C9D1DE",dark:"#2C2C3A",dark2:"#454557",orange:"#F28C28",flame:"#FF8A3D",flame2:"#FFC94D",liquid:"#E8833A",water:"#5DA9E9",green:"#4CAF50",dough:"#F3D9A4",skin:"#E0A982",violet:"#14161A"};
const flames=`<g class="flames"><path d="M92 172 q6 -16 12 0 z" fill="${C.flame}"/><path d="M114 172 q6 -20 12 0 z" fill="${C.flame2}"/><path d="M136 172 q6 -16 12 0 z" fill="${C.flame}"/></g>`;
const potBody=(liq)=>`<path d="M52 82 h136 v46 q0 30 -30 30 h-76 q-30 0 -30 -30z" fill="${C.dark}"/><rect x="42" y="76" width="156" height="10" rx="5" fill="${C.dark2}"/><rect x="26" y="86" width="20" height="8" rx="4" fill="${C.dark}"/><rect x="194" y="86" width="20" height="8" rx="4" fill="${C.dark}"/><ellipse cx="120" cy="86" rx="64" ry="7" fill="${liq}"/>`;
const ACT_SVG={
  chop:`<svg viewBox="0 0 240 180"><ellipse cx="120" cy="162" rx="100" ry="7" fill="rgba(0,0,0,.08)"/><rect x="20" y="128" width="200" height="28" rx="10" fill="${C.wood}"/><rect x="20" y="128" width="200" height="6" rx="3" fill="${C.wood2}"/>
    <g class="veg"><rect x="30" y="106" width="104" height="22" rx="11" fill="${C.orange}"/><path d="M32 117 q-16 -14 -22 -4 q10 2 22 8z" fill="${C.green}"/></g>
    <g class="pcs"><rect class="pc" x="150" y="108" width="13" height="20" rx="4" fill="#F7A04B"/><rect class="pc" x="167" y="108" width="13" height="20" rx="4" fill="#F7A04B"/><rect class="pc" x="184" y="108" width="13" height="20" rx="4" fill="#F7A04B"/></g>
    <g class="knife"><rect x="134" y="18" width="12" height="40" rx="5" fill="${C.dark}"/><path d="M132 56 h16 v72 q-16 -6 -16 -16z" fill="${C.steel}"/><path d="M132 56 h4 v62 q-4 -2 -4 -6z" fill="#fff" opacity=".7"/></g></svg>`,
  stir:`<svg viewBox="0 0 240 180">${flames}${potBody(C.liquid)}<ellipse class="swirl" cx="120" cy="86" rx="38" ry="4" fill="none" stroke="#FFC27A" stroke-width="2.5" stroke-dasharray="18 12"/>
    <g class="spoon"><rect x="116" y="8" width="8" height="78" rx="4" fill="#B07A45"/><ellipse cx="120" cy="86" rx="10" ry="5" fill="#B07A45"/></g></svg>`,
  whisk:`<svg viewBox="0 0 240 180"><ellipse cx="120" cy="164" rx="80" ry="6" fill="rgba(0,0,0,.08)"/><path d="M40 92 h160 q0 66 -80 66 q-80 0 -80 -66z" fill="${C.violet}"/><ellipse cx="120" cy="92" rx="80" ry="11" fill="#C9D1DE"/><ellipse cx="120" cy="94" rx="66" ry="7" fill="#FFE9A8"/>
    <g class="drops"><circle class="dr" cx="96" cy="86" r="3" fill="#FFE9A8"/><circle class="dr" cx="146" cy="84" r="2.5" fill="#FFE9A8"/><circle class="dr" cx="126" cy="80" r="2" fill="#FFE9A8"/></g>
    <g class="whisk"><rect x="116" y="6" width="8" height="40" rx="4" fill="${C.dark}"/><ellipse cx="120" cy="72" rx="12" ry="28" fill="none" stroke="${C.steel}" stroke-width="3"/><ellipse cx="120" cy="72" rx="5" ry="28" fill="none" stroke="${C.steel}" stroke-width="3"/></g></svg>`,
  boil:`<svg viewBox="0 0 240 180">${flames}${potBody(C.water)}
    <g class="bub"><circle cx="92" cy="86" r="4" fill="#BFE3FF"/><circle cx="110" cy="86" r="3" fill="#BFE3FF"/><circle cx="128" cy="86" r="5" fill="#BFE3FF"/><circle cx="146" cy="86" r="3.5" fill="#BFE3FF"/><circle cx="160" cy="86" r="2.5" fill="#BFE3FF"/><circle cx="100" cy="86" r="2.5" fill="#BFE3FF"/></g>
    <g class="steam" fill="none" stroke="#B8B2C8" stroke-width="5" stroke-linecap="round"><path d="M96 60 q-8 -12 0 -24 q8 -12 0 -24"/><path d="M120 60 q-8 -12 0 -24 q8 -12 0 -24"/><path d="M144 60 q-8 -12 0 -24 q8 -12 0 -24"/></g></svg>`,
  fry:`<svg viewBox="0 0 240 180">${flames}<g class="pan"><ellipse cx="110" cy="122" rx="82" ry="20" fill="${C.dark}"/><ellipse cx="110" cy="117" rx="72" ry="14" fill="${C.dark2}"/><rect x="186" y="110" width="52" height="11" rx="5" fill="${C.dark}"/>
    <g class="food"><rect class="f" x="78" y="104" width="22" height="13" rx="6" fill="#E2A45B"/><rect class="f" x="104" y="102" width="24" height="14" rx="6" fill="#D98E3F"/><rect class="f" x="132" y="105" width="20" height="12" rx="6" fill="#E2A45B"/></g></g>
    <g class="spark" stroke="${C.flame2}" stroke-width="3" stroke-linecap="round"><path d="M70 92 l-8 -8"/><path d="M110 84 v-12"/><path d="M150 92 l8 -8"/><path d="M90 86 l-4 -10"/><path d="M132 86 l4 -10"/></g></svg>`,
  bake:`<svg viewBox="0 0 240 180"><rect x="44" y="22" width="152" height="146" rx="16" fill="${C.dark}"/><rect x="44" y="22" width="152" height="26" rx="12" fill="${C.dark2}"/>
    <g class="dial"><circle cx="70" cy="35" r="7" fill="${C.steel}"/><rect x="69" y="28" width="2" height="7" fill="${C.dark}"/></g><circle cx="94" cy="35" r="7" fill="${C.steel}"/><rect x="150" y="31" width="30" height="8" rx="4" fill="#111"/>
    <rect class="glow" x="62" y="64" width="116" height="80" rx="12" fill="${C.flame}"/><rect x="62" y="64" width="116" height="80" rx="12" fill="none" stroke="#555" stroke-width="4"/>
    <ellipse cx="120" cy="124" rx="40" ry="9" fill="#8B4A1E"/><ellipse cx="120" cy="120" rx="34" ry="7" fill="#E8A54B"/>
    <g class="hw" fill="none" stroke="${C.flame2}" stroke-width="3" stroke-linecap="round"><path d="M96 110 q-5 -8 0 -16 q5 -8 0 -16"/><path d="M120 108 q-5 -8 0 -16 q5 -8 0 -16"/><path d="M144 110 q-5 -8 0 -16 q5 -8 0 -16"/></g></svg>`,
  drain:`<svg viewBox="0 0 240 180"><rect x="30" y="150" width="180" height="16" rx="8" fill="#B8B2C8"/><g class="col"><path d="M54 52 h132 q0 64 -66 64 q-66 0 -66 -64z" fill="${C.steel}"/><rect x="44" y="46" width="152" height="10" rx="5" fill="#AEB7C6"/>
    <g fill="#7D8798"><circle cx="90" cy="80" r="3"/><circle cx="110" cy="86" r="3"/><circle cx="130" cy="86" r="3"/><circle cx="150" cy="80" r="3"/><circle cx="100" cy="100" r="3"/><circle cx="120" cy="104" r="3"/><circle cx="140" cy="100" r="3"/></g>
    <g fill="#F6D77A"><rect x="84" y="40" width="70" height="8" rx="4" transform="rotate(-6 120 44)"/><rect x="92" y="34" width="60" height="7" rx="3.5" transform="rotate(8 120 38)"/></g></g>
    <g class="drops" fill="${C.water}"><circle cx="100" cy="118" r="3"/><circle cx="114" cy="120" r="2.5"/><circle cx="126" cy="120" r="3"/><circle cx="140" cy="118" r="2.5"/><circle cx="120" cy="116" r="2"/></g></svg>`,
  season:`<svg viewBox="0 0 240 180"><ellipse cx="120" cy="150" rx="84" ry="16" fill="#fff" stroke="#E6E1EF" stroke-width="3"/><ellipse cx="120" cy="146" rx="56" ry="9" fill="#E8A54B"/>
    <g class="shaker"><rect x="104" y="34" width="34" height="58" rx="9" fill="#F4F1FA" stroke="${C.dark}" stroke-width="3"/><rect x="102" y="24" width="38" height="16" rx="6" fill="${C.dark}"/><g fill="#fff"><circle cx="113" cy="32" r="1.8"/><circle cx="121" cy="32" r="1.8"/><circle cx="129" cy="32" r="1.8"/></g><rect x="110" y="56" width="22" height="26" rx="4" fill="#DAD3E8"/></g>
    <g class="grains" fill="#4A3B2A"><circle cx="112" cy="40" r="1.8"/><circle cx="118" cy="40" r="1.5"/><circle cx="124" cy="40" r="1.8"/><circle cx="130" cy="40" r="1.4"/><circle cx="116" cy="40" r="1.4"/><circle cx="127" cy="40" r="1.6"/></g></svg>`,
  flip:`<svg viewBox="0 0 240 180">${flames}<g class="pan"><ellipse cx="110" cy="126" rx="82" ry="20" fill="${C.dark}"/><ellipse cx="110" cy="121" rx="72" ry="14" fill="${C.dark2}"/><rect x="186" y="114" width="52" height="11" rx="5" fill="${C.dark}"/></g>
    <g class="patty"><ellipse cx="110" cy="114" rx="34" ry="9" fill="#9C5A2B"/><ellipse cx="110" cy="111" rx="34" ry="7" fill="#C97A3D"/></g></svg>`,
  knead:`<svg viewBox="0 0 240 180"><rect x="20" y="140" width="200" height="22" rx="10" fill="${C.wood}"/><g class="flour" fill="#fff" opacity=".8"><circle cx="70" cy="138" r="3"/><circle cx="170" cy="137" r="2.5"/><circle cx="150" cy="139" r="2"/></g>
    <ellipse class="dough" cx="120" cy="124" rx="52" ry="18" fill="${C.dough}"/>
    <g class="hands"><rect x="76" y="64" width="40" height="46" rx="18" fill="${C.skin}"/><rect x="124" y="64" width="40" height="46" rx="18" fill="${C.skin}"/></g></svg>`,
  wait:`<svg viewBox="0 0 240 180"><circle cx="120" cy="92" r="64" fill="#fff" stroke="${C.dark}" stroke-width="7"/><g stroke="${C.dark}" stroke-width="4" stroke-linecap="round"><path d="M120 36 v8"/><path d="M120 140 v8"/><path d="M64 92 h8"/><path d="M168 92 h8"/></g>
    <rect class="hh" x="117" y="62" width="6" height="32" rx="3" fill="${C.dark}"/><rect class="mh" x="118.5" y="44" width="3" height="50" rx="1.5" fill="${C.violet}"/><circle cx="120" cy="92" r="6" fill="${C.dark}"/>
    <g class="zz" fill="${C.violet}" font-family="sans-serif" font-weight="800"><text x="182" y="44" font-size="18">z</text><text x="196" y="28" font-size="13">z</text></g></svg>`,
  plate:`<svg viewBox="0 0 240 180"><ellipse cx="120" cy="140" rx="92" ry="24" fill="#fff" stroke="#E6E1EF" stroke-width="3"/><ellipse cx="120" cy="136" rx="62" ry="14" fill="#F4F1FA"/>
    <g class="fd"><ellipse cx="104" cy="128" rx="24" ry="10" fill="#F2D06B"/><ellipse cx="136" cy="126" rx="20" ry="9" fill="#C97A3D"/><circle cx="122" cy="118" r="8" fill="${C.green}"/></g>
    <g class="spk" fill="${C.flame2}"><path d="M60 60 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z"/><path d="M182 46 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z"/></g></svg>`
};
function runAction(a){
  const st=$("#stage"); if(!st || !G || reduceMotion) return;
  const q=s=>st.querySelectorAll(s), one=s=>st.querySelector(s);
  const tl=gsap.timeline({repeat:-1});
  const fl=q(".flames path"); if(fl.length) gsap.to(fl,{scaleY:1.35,transformOrigin:"50% 100%",duration:.18,repeat:-1,yoyo:true,stagger:.07,ease:"sine.inOut"});
  switch(a){
    case "chop": { const k=one(".knife"), pcs=q(".pc"), veg=one(".veg");
      gsap.set(pcs,{scale:0,transformOrigin:"50% 100%"});
      pcs.forEach(p=>{ tl.to(k,{y:-26,duration:.16,ease:"power2.out"}).to(k,{y:0,duration:.11,ease:"power3.in"}).to(p,{scale:1,duration:.14,ease:"back.out(3)"},"-=.02").to(veg,{x:"+=4",duration:.12},"<"); });
      tl.to(pcs,{autoAlpha:0,duration:.25,delay:.35}).set(pcs,{autoAlpha:1,scale:0}).set(veg,{x:0}); break; }
    case "stir": tl.to(one(".spoon"),{keyframes:{x:[-34,0,34,0,-34],y:[0,4,0,-3,0]},duration:1.5,ease:"none"});
      gsap.to(one(".swirl"),{strokeDashoffset:-60,duration:1,repeat:-1,ease:"none"}); break;
    case "whisk": tl.to(one(".whisk"),{rotation:22,x:12,svgOrigin:"120 10",duration:.13,yoyo:true,repeat:1,ease:"sine.inOut"}).to(one(".whisk"),{rotation:-22,x:-12,svgOrigin:"120 10",duration:.13,yoyo:true,repeat:1,ease:"sine.inOut"});
      gsap.to(q(".dr"),{y:-14,autoAlpha:0,duration:.5,repeat:-1,stagger:.15,ease:"power1.out"}); break;
    case "boil": q(".bub circle").forEach((b,i)=>gsap.fromTo(b,{y:0,scale:.3,autoAlpha:1},{y:-30,scale:1.1,autoAlpha:0,duration:.9,repeat:-1,delay:i*.17,ease:"power1.out",transformOrigin:"50% 50%"}));
      q(".steam path").forEach((p,i)=>gsap.fromTo(p,{y:10,autoAlpha:0},{y:-14,autoAlpha:.8,duration:1.4,repeat:-1,delay:i*.4,ease:"sine.out",yoyo:false}));
      tl.to({},{duration:1}); break;
    case "fry": gsap.to(one(".pan"),{rotation:2.5,svgOrigin:"200 116",duration:.22,yoyo:true,repeat:-1,ease:"sine.inOut"});
      q(".f").forEach((f,i)=>gsap.to(f,{y:-22,rotation:gsap.utils.random(-50,50),svgOrigin:"110 110",duration:.32,yoyo:true,repeat:-1,delay:i*.12,ease:"power2.out"}));
      gsap.to(q(".spark path"),{autoAlpha:0,scale:.4,transformOrigin:"50% 100%",duration:.25,repeat:-1,yoyo:true,stagger:.08});
      tl.to({},{duration:1}); break;
    case "bake": gsap.to(one(".glow"),{opacity:.45,duration:.9,yoyo:true,repeat:-1,ease:"sine.inOut"}); gsap.to(one(".dial"),{rotation:360,svgOrigin:"70 35",duration:3,repeat:-1,ease:"none"});
      q(".hw path").forEach((p,i)=>gsap.fromTo(p,{y:6,autoAlpha:0},{y:-12,autoAlpha:1,duration:1.2,repeat:-1,delay:i*.35,ease:"sine.out"})); tl.to({},{duration:1}); break;
    case "drain": tl.to(one(".col"),{rotation:-10,svgOrigin:"120 60",duration:.5,ease:"sine.inOut"}).to(one(".col"),{rotation:8,svgOrigin:"120 60",duration:.5,ease:"sine.inOut"});
      q(".drops circle").forEach((d,i)=>gsap.fromTo(d,{y:0,autoAlpha:1},{y:34,autoAlpha:0,duration:.6,repeat:-1,delay:i*.13,ease:"power2.in"})); break;
    case "season": tl.to(one(".shaker"),{rotation:-150,svgOrigin:"121 60",duration:.35,ease:"power2.out"}).to(one(".shaker"),{rotation:-125,svgOrigin:"121 60",duration:.12,yoyo:true,repeat:5,ease:"sine.inOut"}).to(one(".shaker"),{rotation:0,svgOrigin:"121 60",duration:.35,ease:"power2.inOut"});
      q(".grains circle").forEach((g,i)=>gsap.fromTo(g,{x:gsap.utils.random(-8,8)-14,y:46,autoAlpha:1},{y:104,autoAlpha:.2,duration:.6,repeat:-1,delay:.3+i*.1,ease:"power1.in"})); break;
    case "flip": { const p=one(".patty");
      gsap.set(p,{transformOrigin:"50% 50%"});
      tl.to(p,{y:-74,rotation:180,duration:.45,ease:"power2.out"}).to(p,{y:0,rotation:360,duration:.35,ease:"power2.in"}).to(one(".pan"),{y:4,duration:.08,yoyo:true,repeat:1}).set(p,{rotation:0,y:0}).to({},{duration:.6}); break; }
    case "knead": tl.to(one(".hands"),{y:20,duration:.4,ease:"power2.in"}).to(one(".dough"),{scaleX:1.16,scaleY:.75,svgOrigin:"120 140",duration:.4,ease:"power2.in"},"<").to(one(".hands"),{y:0,duration:.45,ease:"power2.out"}).to(one(".dough"),{scaleX:1,scaleY:1,svgOrigin:"120 140",duration:.45,ease:"back.out(2)"},"<"); break;
    case "wait": gsap.to(one(".mh"),{rotation:360,svgOrigin:"120 92",duration:2.4,repeat:-1,ease:"none"}); gsap.to(one(".hh"),{rotation:360,svgOrigin:"120 92",duration:28.8,repeat:-1,ease:"none"});
      gsap.fromTo(q(".zz text"),{y:6,autoAlpha:0},{y:-8,autoAlpha:1,duration:1.2,repeat:-1,stagger:.4,yoyo:true}); tl.to({},{duration:1}); break;
    case "plate": { const fd=one(".fd"); tl.fromTo(fd,{y:-70,autoAlpha:0},{y:0,autoAlpha:1,duration:.7,ease:"bounce.out"}).fromTo(q(".spk path"),{scale:0,transformOrigin:"50% 50%"},{scale:1.2,duration:.35,stagger:.1,yoyo:true,repeat:1,ease:"back.out(3)"}).to(fd,{autoAlpha:0,duration:.3,delay:.5}); break; }
  }
  ck.anim=tl;
}
const PORTION={rice:"1 cup dry",jasmine:"1 cup dry",brownrice:"1 cup dry",spag:"8 oz",penne:"8 oz",elbow:"8 oz",rotini:"8 oz",eggnood:"8 oz",ramen:"4 packs",cous:"1⅓ cups dry",quinoa:"1 cup dry",oats:"2 cups",potato:"2 lb",sweetp:"2 lb",corntort:"12 tortillas",flourtort:"8 tortillas",bread:"8 slices",pita:"4 pitas",hashb:"4 cups",mashed:"2 cups flakes",
  eggs:"6",chbreast:"1 lb",chthigh:"2 lb",gbeef:"1 lb",gturkey:"1 lb",pork:"1 lb",bacon:"8 slices",sausage:"12 oz",hotdog:"8",tuna:"2 cans",cchicken:"1 can",salmon:"1 can",bbeans:"2 cans, drained",chick:"2 cans, drained",kidney:"2 cans, drained",pinto:"2 cans, drained",refried:"1 can",lentils:"1 cup dry",tofu:"1 block",pb:"½ cup",cheddar:"1 cup shredded",milk:"1 cup",shrimp:"12 oz",tilapia:"1 lb",
  fbroc:"1 bag (12 oz)",fmixed:"1 bag (12 oz)",fspin:"1 bag (10 oz)",fpeas:"1½ cups",fcorn:"1½ cups",fstir:"1 bag (12 oz)",broccoli:"1 head",carrot:"3",onion:"1",garlic:"3 cloves",pepper:"2",zucc:"1 lb",spinach:"1 bag (5 oz)",cabbage:"½ head",romaine:"1 head",tomato:"3",ctom:"1 can",tsauce:"1 can",ccorn:"1 can",gbeans:"1 can",mush:"8 oz",celery:"3 stalks",
  oil:"2 tbsp",olive:"2 tbsp",butter:"2 tbsp",salt:"to taste",blackpep:"to taste",soy:"3 tbsp",teri:"½ cup",sriracha:"1–2 tsp",hotsauce:"to taste",salsa:"1 cup",psauce:"1 jar",broth:"2 cups",bouil:"1 cube + 1 cup water",bbq:"¼ cup",ketchup:"2 tbsp",mayo:"2 tbsp",mustard:"1 tbsp",lemon:"2 tbsp",vinegar:"1 tbsp",taco:"1 packet",garpow:"1 tsp",onpow:"1 tsp",chili:"1 tsp",cumin:"1 tsp",paprika:"1 tsp",italian:"1 tsp",flakes:"½ tsp",sugar:"1 tsp"};
const portionFor = id => PORTION[id] || ({base:"4 servings",protein:"1 lb",veg:"2 cups",flavor:"to taste"})[byId[id].cat];
/* measurement scaling */
const FR=[[1/8,"⅛"],[1/4,"¼"],[1/3,"⅓"],[1/2,"½"],[2/3,"⅔"],[3/4,"¾"]];
function fmtNum(x){ if(x<=0) return "0"; const w=Math.floor(x+1e-9), fr=x-w; if(fr<.06) return String(w); if(fr>.94) return String(w+1);
  let best=null,d=1; FR.forEach(([v,s])=>{ if(Math.abs(fr-v)<d){ d=Math.abs(fr-v); best=s; } }); return d<.07?(w?w+best:best):String(Math.round(x*10)/10); }
function parseNum(s){ s=s.trim(); const U={"½":.5,"¼":.25,"¾":.75,"⅓":1/3,"⅔":2/3,"⅛":.125}; let v=0, m;
  if((m=s.match(/^(\d+)\s*([½¼¾⅓⅔⅛])$/))) return +m[1]+U[m[2]]; if(U[s]!=null) return U[s];
  if((m=s.match(/^(\d+)\s+(\d+)\/(\d+)$/))) return +m[1]+m[2]/m[3]; if((m=s.match(/^(\d+)\/(\d+)$/))) return m[1]/m[2]; v=parseFloat(s); return isNaN(v)?null:v; }
function scaleMeasure(m,f){
  if(!m || Math.abs(f-1)<1e-6) return m||"";
  const rx=/(\d+\s+\d+\/\d+|\d+\s*[½¼¾⅓⅔⅛]|\d+\/\d+|\d+(?:\.\d+)?|[½¼¾⅓⅔⅛])(\s*[-–]\s*(\d+(?:\.\d+)?))?/;
  const mm=m.match(rx); if(!mm) return m;
  const a=parseNum(mm[1]); if(a==null) return m;
  let rep=fmtNum(a*f); if(mm[3]){ const b=parseFloat(mm[3]); rep+="–"+fmtNum(b*f); }
  return m.slice(0,mm.index)+rep+m.slice(mm.index+mm[0].length);
}
/* ingredient mentions in a step */
function keysFor(i){ const n=i.n.toLowerCase().replace(/[()]/g,""); const ks=[n]; const words=n.split(/\s+/).filter(w=>w.length>2&&!/^(fresh|large|small|medium|chopped|ground|dried|plain|white|red|green|black|sliced|whole|frozen|canned|boneless|shredded|long-grain|dry|of|and)$/.test(w));
  if(words.length){ const last=words[words.length-1]; ks.push(last); if(last.endsWith("es")) ks.push(last.slice(0,-2)); if(last.endsWith("s")) ks.push(last.slice(0,-1)); }
  return [...new Set(ks)].filter(k=>k.length>2); }
function mentions(c,text){ const t=text.toLowerCase(), out=[];
  c.ing.forEach(i=>{ const k=keysFor(i).find(k=>new RegExp("\\b"+k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b").test(t)); if(k) out.push({i,k,pos:t.search(new RegExp("\\b"+k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b"))}); });
  return out.sort((a,b)=>a.pos-b.pos); }
function highlight(text,ms){ let h=esc(text); const done=new Set();
  ms.forEach(({k})=>{ if(done.has(k)) return; done.add(k); h=h.replace(new RegExp("\\b("+k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")\\b","i"),'<mark class="im">$1</mark>'); }); return h; }
function equipment(c){ const a=new Set(c.steps.map(s=>s.a)), txt=c.steps.map(s=>s.x).join(" ").toLowerCase(), e=[];
  if(a.has("chop")) e.push("🔪 Knife & board"); if(a.has("boil")||/pot|saucepan/.test(txt)) e.push("🍲 Pot"); if(a.has("fry")||a.has("flip")||/pan|skillet|wok/.test(txt)) e.push("🍳 Pan");
  if(a.has("bake")) e.push("♨️ Oven"); if(a.has("whisk")||a.has("stir")&&/bowl/.test(txt)) e.push("🥣 Bowl"); if(a.has("drain")) e.push("🧺 Colander"); if(/whisk/.test(txt)) e.push("Whisk"); if(/blender|food processor/.test(txt)) e.push("Blender");
  return e.length?e:["🍳 Pan","🥄 Spoon"]; }
function tipsFor(s){ const a=s.a||"stir", t=(s.x||"").toLowerCase(), out=[];
  if(s.temp) out.push(`Use a thermometer: ${s.temp}. No thermometer? Cut into the thickest piece: no pink, and juices run clear.`);
  if(a==="chop" && /chicken|beef|pork|raw meat|turkey/.test(t)) out.push("Use a separate board for raw meat, then wash it with hot soapy water.");
  if((a==="fry"||a==="flip") && /oil/.test(t)) out.push("If the oil starts smoking, it's too hot. Turn the heat down a notch.");
  if(/garlic/.test(t) && a!=="chop") out.push("Garlic burns fast. Cook it about 30 seconds, until it smells good, then add something wet.");
  return out.concat(ACT_TIPS[a]||ACT_TIPS.stir); }
const ingImg = i => i.id && PH.i[i.id] ? `<img src="${PH.i[i.id]}" alt="">` : `<img class="ingi" src="https://www.themealdb.com/images/ingredients/${encodeURIComponent(i.n)}-small.png" alt="" loading="lazy">`;

const ck={r:null,i:-1,serves:4,base:4,timers:{},done:new Set(),tip:0,anim:null};
function cookFromRecipe(r){ const d=dietCheck(r); const steps=r.steps.map(s=>({...s}));
  if(d.conf.length && d.swaps) steps.unshift({g:false,t:"Your swaps",x:d.conf.map(c=>`Use ${c.swap.label} instead of ${c.i.n.toLowerCase()}.`).join(" "),min:0,a:"season",temp:null});
  return {name:r.name,photo:r.photo,fb:r.fb,serves:r.serves,per:rPer(r),ing:r.ing,steps}; }
function cookFromIdea(d){
  const ing=d.uses.map(id=>({n:byId[id].name,m:(d.amounts&&d.amounts[id])||portionFor(id),id,c:per(byId[id])*4,t:tagOf[id]||[],o:0}))
    .concat(d.extras.map(x=>({n:x.name,m:x.amount||(x.id?portionFor(x.id):"as needed"),id:x.id||null,c:(x.cost||0)*4,t:[],o:0})));
  const steps=d.steps.map(s=>{ const t=s.title||s.t||"Next", x=s.text||s.x||""; return {t,x,min:s.min||0,temp:s.temp||null,a:s.a||detectAction(t+" "+x)}; });
  return {name:d.name,photo:d.uses.map(id=>PH.i[id]).find(Boolean)||"",fb:"",serves:4,per:d.per,ing,steps}; }
let wake=null;
async function wakeOn(){ try{ if("wakeLock" in navigator && !wake){ wake=await navigator.wakeLock.request("screen"); wake.addEventListener("release",()=>{ wake=null; }); } }catch(e){ wake=null; } }
function wakeOff(){ try{ if(wake) wake.release(); }catch(e){} wake=null; }
document.addEventListener("visibilitychange",()=>{ if(document.visibilityState==="visible" && $("#cook").open) wakeOn(); });
let cookReturn=null;
function openCookWith(c){
  stopCk(); Object.values(ck.timers).forEach(t=>clearInterval(t.id));
  Object.assign(ck,{r:c,i:-1,serves:c.serves,base:c.serves,timers:{},done:new Set(),tip:0});
  if($("#sheet").open){ cookReturn=sheetReturn; sheetReturn=null; noReturn=true; closeSheet(); } else cookReturn=document.activeElement;
  const d=$("#cook"); try{ d.showModal(); }catch(e){ d.setAttribute("open",""); }
  lockScroll(true); Sfx.whoosh(); wakeOn(); drawCk(1, true);
}
function stopCk(){ if(ck.anim){ ck.anim.kill(); ck.anim=null; } const st=$("#stage"); if(st && G) gsap.killTweensOf(st.querySelectorAll("*")); }
function closeCk(){ const d=$("#cook"); if(d.open) d.close(); }
$("#cook").addEventListener("close",()=>{ stopCk(); Object.values(ck.timers).forEach(t=>clearInterval(t.id)); ck.timers={}; try{ speechSynthesis.cancel(); }catch(e){} wakeOff(); lockScroll(false); refresh(); const r=cookReturn; cookReturn=null; if(r&&document.contains(r)) r.focus({preventScroll:true}); });
const ckF = () => ck.serves/ck.base;
const clock = s => `${Math.floor(Math.max(0,s)/60)}:${String(Math.max(0,s)%60).padStart(2,"0")}`;
function drawCk(dir, first){
  stopCk();
  const c=ck.r, n=c.steps.length, done=ck.i>=n;
  const running=Object.entries(ck.timers).filter(([k,t])=>t.left>0&&t.id&&+k!==ck.i);
  let body, nav, live;
  if(ck.i<0){
    const prog=c.ing.length?ck.done.size/c.ing.length:0;
    live=`Getting ready: ${c.ing.length} ingredients`;
    body=`<div class="ck-prep">
      <p class="kick">Before you start</p><h1 id="ckH" tabindex="-1">Get everything ready</h1>
      <p class="lead">Tick each ingredient as you set it out. Change the servings and every measurement updates.</p>
      <div class="ck-serves"><b id="cks-l">Servings</b><div class="stepper" role="group" aria-labelledby="cks-l"><button data-act="ck-serves" data-d="-1" aria-label="Fewer servings">−</button><output>${ck.serves}</output><button data-act="ck-serves" data-d="1" aria-label="More servings">+</button></div><span class="note">about ${fmt(c.per*ck.serves)} total · ${fmt(c.per)} a plate</span></div>
      <div class="ck-prog"><div class="bar" aria-hidden="true"><i style="transform:scaleX(${prog})"></i></div><span>${ck.done.size} of ${c.ing.length} ready</span></div>
      <ul class="ck-ings">${c.ing.map((i,k)=>`<li><button class="ck-ing" data-act="ck-tick" data-k="${k}" aria-pressed="${ck.done.has(k)}"><span class="box" aria-hidden="true">✓</span>${ingImg(i)}<span class="t"><b>${esc(scaleMeasure(i.m,ckF()))}</b> ${esc(i.n)}${i.p?`, ${esc(i.p)}`:""}</span></button></li>`).join("")}</ul>
      <div class="ck-equip"><b>You'll use</b>${equipment(c).map(e=>`<span>${esc(e.replace(/^\S+\s/,""))}</span>`).join("")}</div></div>`;
    nav=`<button class="btn ghost" data-act="ck-tickall">Tick all</button><button class="btn primary" data-act="ck-next">Start cooking</button>`;
  } else if(done){
    const saved=Math.max(0,12-c.per);
    live="Dinner's ready";
    body=`<div class="ck-finale">${c.photo?`<img src="${c.photo}" ${c.fb?`data-fb="${c.fb}"`:""} alt="">`:""}<h1 id="ckH" tabindex="-1">Dinner's ready</h1>${tagHTML(c.per,{size:"lg"})}<p class="lead">${saved?`That's about ${fmt(saved)} less than a $12 takeout meal. `:""}Nice work, chef.</p><p class="note">Leftovers: fridge within 2 hours, good for 3–4 days.</p></div>`;
    nav=`<button class="btn ghost" data-act="ck-prev">Back</button><button class="btn go" data-act="close-cook">Done</button>`;
  } else {
    const s=c.steps[ck.i], a=s.a||"stir", tips=tipsFor(s), ti=ck.tip%tips.length, ms=mentions(c,s.x), tm=ck.timers[ck.i], left=tm?tm.left:(s.min||0)*60;
    live=`Step ${ck.i+1} of ${n}${s.g?"":": "+s.t}`;
    body=`<div class="ck-step">
      <div class="ck-stage"><div class="stage" id="stage" aria-hidden="true">${ACT_SVG[a]||ACT_SVG.stir}</div><span class="act-label">${ACT_LABEL[a]||"Cooking"}</span></div>
      <div class="ck-text"><p class="kick">Step ${ck.i+1} of ${n}</p><h1 id="ckH" tabindex="-1">${s.g?esc(s.x.split(/(?<=[.!?])\s/)[0].slice(0,70)):esc(s.t)}</h1><p class="lead">${highlight(s.x,ms)}</p>
        ${ms.length?`<div class="ck-need"><b>For this step</b>${ms.map(({i})=>`<span class="need-chip">${ingImg(i)}<b>${esc(scaleMeasure(i.m,ckF()))}</b>&nbsp;${esc(i.n.toLowerCase())}</span>`).join("")}</div>`:""}
        ${s.temp?`<div class="temp big">Doneness check: ${esc(s.temp)}</div>`:""}
        ${s.min?`<div class="timer${tm&&tm.left<=0?" ringing":""}"><span class="tv" id="ctv" role="timer" aria-label="Time left">${clock(left)}</span><div><button class="btn primary small" data-act="ck-timer">${tm&&tm.id?"Pause":tm&&tm.left<=0?"Reset":tm?"Resume":"Start "+s.min+" min timer"}</button><p class="note" style="margin-top:6px">Keeps running if you move on.</p></div><div class="tbar" aria-hidden="true"><i id="cfg" style="transform:scaleX(${left/(s.min*60)})"></i></div></div>`:""}
        <div class="tipcard"><div class="tb"><b>Tip ${ti+1} of ${tips.length}</b><p id="tipText">${esc(tips[ti])}</p></div><button class="link" data-act="ck-tip">Next tip</button></div>
      </div></div>`;
    nav=`<button class="btn ghost" data-act="ck-prev">Back</button><button class="btn primary" data-act="ck-next">${ck.i===n-1?"Finish":"Done, next step"}</button>`;
  }
  const pos=ck.i+1, segs=[{min:0},...c.steps], tot=c.steps.reduce((s,x)=>s+(x.min||0),0);
  $("#cook").innerHTML=`<div class="ck-top"><button class="icon-btn" data-act="close-cook" aria-label="Close cook mode">${ICON.x}</button>${c.photo?`<img src="${c.photo}" ${c.fb?`data-fb="${c.fb}"`:""} alt="">`:""}<h2>${esc(c.name)}</h2>${("speechSynthesis" in window)&&ck.i>=0&&!done?`<button class="icon-btn" data-act="ck-speak" aria-label="Read this step aloud"><svg class="i" viewBox="0 0 24 24"><path d="M4 9.5v5h4l5 4v-13l-5 4z"/><path d="M16.5 9a4 4 0 0 1 0 6"/></svg></button>`:""}</div>
    <div class="segs" aria-hidden="true">${segs.map((x,k)=>`<i style="--w:${Math.max(1,Math.min(10,(x.min||0)/3))}" class="${k<pos||done?"done":""}${k===pos&&!done?" cur":""}"></i>`).join("")}</div>
    <div class="seg-l"><span>Prep</span><span>${tot?`about ${tot} min of cooking time, drawn to scale`:""}</span><span>Eat</span></div>
    <div class="running">${running.map(([k,t])=>`<span>Step ${+k+1}: ${clock(t.left)}</span>`).join("")}</div>
    <p class="sr" aria-live="polite" id="ckLive"></p>
    <div class="ck-body" id="ckBody">${body}</div><div class="ck-nav">${nav}</div>`;
  setTimeout(()=>{ const l=$("#ckLive"); if(l) l.textContent=live; },60);
  if(dir!==0||first){ const h=$("#ckH"); if(h) h.focus({preventScroll:true}); }
  if(!done && ck.i>=0) runAction(c.steps[ck.i].a||"stir");
  if(done){ Sfx.done(); confetti(); buzz([30,50,30]); }
  if(G && !reduceMotion && dir) gsap.from("#ckBody > *",{x:dir*30,autoAlpha:0,duration:.3,ease:"power3.out",clearProps:"all"});
  const cb=$("#ckBody"); let x0=null, y0=null;
  cb.addEventListener("pointerdown",e=>{ if(e.target.closest("button")) return; x0=e.clientX; y0=e.clientY; });
  cb.addEventListener("pointerup",e=>{ if(x0==null) return; const dx=e.clientX-x0, dy=e.clientY-y0; x0=null; if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.5) ckStep(dx<0?1:-1); });
}
function ckStep(d){ const n=ck.r.steps.length, ni=Math.max(-1,Math.min(n,ck.i+d)); if(ni===ck.i) return; ck.i=ni; ck.tip=0; try{ speechSynthesis.cancel(); }catch(e){} Sfx.page(); buzz(6); drawCk(d); }
function ckTimer(){
  const k=ck.i, s=ck.r.steps[k]; let t=ck.timers[k];
  if(!t) t=ck.timers[k]={left:s.min*60,id:null};
  if(t.left<=0){ t.left=s.min*60; t.id=null; drawCk(0); refocus({act:"ck-timer"},$("#cook")); return; }
  if(t.id){ clearInterval(t.id); t.id=null; Sfx.tap(); drawCk(0); refocus({act:"ck-timer"},$("#cook")); return; }
  Sfx.tap();
  t.id=setInterval(()=>{ t.left--;
    if(ck.i===k){ const tv=$("#ctv"), fg=$("#cfg"); if(tv) tv.textContent=clock(t.left); if(fg) fg.style.transform=`scaleX(${t.left/(s.min*60)})`; }
    else { const run=$(".running"); if(run) run.innerHTML=Object.entries(ck.timers).filter(([kk,tt])=>tt.left>0&&tt.id&&+kk!==ck.i).map(([kk,tt])=>`<span>Step ${+kk+1}: ${clock(tt.left)}</span>`).join(""); }
    if(t.left<=0){ clearInterval(t.id); t.id=null; Sfx.ding(); buzz([200,100,200]); toast(`Timer done: step ${k+1}`); if(ck.i===k){ drawCk(0); } }
  },1000);
  drawCk(0); refocus({act:"ck-timer"},$("#cook"));
}
function ckSpeak(){
  try{ const s=ck.r.steps[ck.i]; if(!s) return; speechSynthesis.cancel(); const tips=tipsFor(s);
    const u=new SpeechSynthesisUtterance(`Step ${ck.i+1}. ${s.g?"":s.t+". "}${s.x} Tip: ${tips[ck.tip%tips.length]}`); u.rate=1; speechSynthesis.speak(u); }catch(e){ toast("Reading aloud isn't available in this browser"); }
}

/* ================ events ================ */
function ckRedraw(el){ const key=focusKey(el); drawCk(0); if(key) refocus(key,$("#cook")); }
document.addEventListener("click",e=>{
  const el=e.target.closest("[data-act]"); if(!el) return;
  const a=el.dataset.act, id=el.dataset.id;
  switch(a){
    case "tab": if($("#sheet").open) closeSheet(); go(el.dataset.tab,{user:true}); break;
    case "mix": e.stopPropagation(); lastAdded=state.mix.includes(id)?null:id; toggleMix(id,el.closest(".ipill,.lrow,.item,.qadd,.bitem")||el); break;
    case "pantry": togglePantry(id,el.closest(".lrow,.item,.qadd")||el); break;
    case "pantry-clear": if(state.pantry.size){ state.pantry.clear(); state.left={}; save(); Sfx.whoosh(); refresh(); toast("Pantry cleared"); } break;
    case "leftover": { if(state.left[id]) delete state.left[id]; else { const d=today0(); d.setDate(d.getDate()+(USE_DAYS[byId[id].cat]||4)); state.left[id]=isoDay(d); } save(); Sfx.tap(); refresh(); if(state.left[id]) toast(`${byId[id].name}: ${useByLabel(id)}. Recipes that use it move up.`); break; }
    case "fav": e.stopPropagation(); if(state.favs.has(id)){ state.favs.delete(id); Sfx.unpop(); } else { state.favs.add(id); Sfx.pop(); buzz(8); if(G&&!reduceMotion) gsap.fromTo(el,{scale:.7},{scale:1,duration:.35,ease:"back.out(3)"}); } el.setAttribute("aria-pressed",state.favs.has(id)); save(); break;
    case "recipe": Sfx.tap(); openRecipe(id); break;
    case "next-pick": state.skip++; Sfx.tap(); renderHome(); { const b=$('[data-act="next-pick"]'); if(b) b.focus({preventScroll:true}); } break;
    case "add-missing": addMissing(rById[id], el); redrawSheet(); break;
    case "list-add": { const added=listAdd({id,n:byId[id].name}); if(!added){ state.list=state.list.filter(l=>l.key!==id); Sfx.unpop(); } else { Sfx.pop(); flyPhoto(el.closest(".lrow")||el,PH.i[id],listTarget()); } save(); refresh(); break; }
    case "list-toggle": { const l=state.list[+el.dataset.k]; if(l){ l.done=!l.done; l.done?Sfx.pop():Sfx.unpop(); buzz(6); save(); refresh(); } break; }
    case "list-qty": { const k=+el.dataset.k, l=state.list[k]; if(!l) break; l.q+=+el.dataset.d; if(l.q<1){ state.list.splice(k,1); toast(`Removed ${l.name}`); } Sfx.tap(); save(); refresh(); break; }
    case "list-share": shareText("DormDish shopping list",listText()); break;
    case "list-got": { const got=state.list.filter(l=>l.done); got.forEach(l=>{ if(l.id) state.pantry.add(l.id); }); state.list=state.list.filter(l=>!l.done); save(); Sfx.pantry(); refresh(); toast(`Moved ${got.length} item${got.length>1?"s":""} to your pantry. ${readyCount()} recipes ready.`); break; }
    case "list-clear": state.list=[]; save(); Sfx.whoosh(); refresh(); toast("List cleared"); break;
    case "plan-nights": state.budget.nights=Math.max(1,Math.min(7,(state.budget.nights||5)+ +el.dataset.d)); save(); Sfx.tap(); $("#pn").textContent=state.budget.nights; badges(); break;
    case "plan-swap": swapPlan(+el.dataset.k); refocus({act:"plan-swap",k:el.dataset.k},$("#v-plan")); break;
    case "plan-to-list": planToList(); break;
    case "pantry-in-sheet": { const before=readyCount(), has=hasItem(id); if(has){ (EQUIV[id]||[id]).forEach(x=>state.pantry.delete(x)); Sfx.unpop(); } else { state.pantry.add(id); Sfx.pantry(); } save(); badges(); redrawSheet(); if(!has) celebrateIfNew(before); break; }
    case "recipe-to-mix": { const r=rById[id]; let n=0; r.ing.forEach(i=>{ const iid=i.id; if(iid&&!STAPLES.has(iid)&&!state.mix.includes(iid)&&dietOK(iid)){ state.mix.push(iid); n++; } }); state.ideas=null; save(); Sfx.pop(); closeSheet(); go("mix",{user:true}); toast(`Added ${n} ingredients to your Mix`); break; }
    case "split": state.split=Math.max(1,Math.min(8,state.split+ +el.dataset.d)); Sfx.tap(); redrawSheet(); break;
    case "share-recipe": { const r=rById[id]; const url=location.href.split("#")[0]+"#r="+encodeURIComponent(id); shareText(r.name,`${r.name}: about ${fmt(rPer(r))} a plate${state.split>1?`, ${fmt(r.cost*sheetServes/r.serves/state.split)} each for ${state.split} of us`:""}. On DormDish:`,url); break; }
    case "cook-recipe": openCookWith(cookFromRecipe(rById[id])); break;
    case "cook-idea": { const d=state.ideas&&state.ideas.list[+el.dataset.i]; if(d) openCookWith(cookFromIdea(d)); break; }
    case "ck-next": ckStep(1); break;
    case "ck-prev": ckStep(-1); break;
    case "close-cook": closeCk(); break;
    case "ck-timer": ckTimer(); break;
    case "ck-serves": ck.serves=Math.max(1,Math.min(12,ck.serves+ +el.dataset.d)); Sfx.tap(); ckRedraw(el); break;
    case "ck-tick": { const k=+el.dataset.k; if(ck.done.has(k)){ ck.done.delete(k); Sfx.unpop(); } else { ck.done.add(k); Sfx.pop(); buzz(6); } ckRedraw(el); if(ck.done.size===ck.r.ing.length){ Sfx.chime(); toast("Everything's ready. Let's cook!"); } break; }
    case "ck-tickall": ck.r.ing.forEach((_,k)=>ck.done.add(k)); Sfx.chime(); ckRedraw(el); break;
    case "ck-tip": { ck.tip++; Sfx.tap(); const s=ck.r.steps[ck.i], tips=tipsFor(s), p=$("#tipText"); if(p){ const b=p.previousElementSibling; if(G&&!reduceMotion) gsap.fromTo(p,{autoAlpha:0,y:6},{autoAlpha:1,y:0,duration:.25}); p.textContent=tips[ck.tip%tips.length]; if(b) b.textContent=`Tip ${ck.tip%tips.length+1} of ${tips.length}`; } break; }
    case "ck-speak": ckSpeak(); break;
    case "sheet-serves": sheetServes=Math.max(1,Math.min(12,sheetServes+ +el.dataset.d)); Sfx.tap(); redrawSheet(); break;
    case "more": state.rlimit+=36; Sfx.tap(); renderRecipes(); break;
    case "close-sheet": closeSheet(); break;
    case "budget": Sfx.tap(); openBudget(); break;
    case "budget-clear": state.budget={weekly:"",nights:5,perPlate:""}; save(); badges(); closeSheet(); toast(`Budget cleared. Aiming for ${fmt(DEFAULT_TARGET)} a plate.`); break;
    case "quick-budget": state.budget.perPlate=el.dataset.d; state.budget.weekly=""; save(); Sfx.tap(); badges(); redrawSheet(); toast(`Target set to ${fmt(+el.dataset.d)} a plate`); break;
    case "sound": state.sound=!state.sound; save(); badges(); if(state.sound){ Sfx.unlock(); Sfx.chime(); toast("Sound on"); } else toast("Sound off"); break;
    case "profile": Sfx.tap(); openProfile(); break;
    case "diet": toggleDiet(el.dataset.d); break;
    case "kit": toggleKit(el.dataset.k); break;
    case "unavoid": { const p=prof(); p.avoid=p.avoid.filter(x=>x!==id); save(); badges(); redrawSheet(); break; }
    case "switch-profile": state.active=el.dataset.p; save(); Sfx.tap(); badges(); redrawSheet(); render(state.tab,true); break;
    case "add-profile": { const nid="p"+Date.now().toString(36); state.profiles.push({id:nid,name:"",diets:[],avoid:[],kit:{...DEFAULT_KIT}}); state.active=nid; save(); Sfx.pop(); badges(); redrawSheet(); setTimeout(()=>{ const n=$("#pname"); if(n) n.focus(); },30); break; }
    case "del-profile": { if(state.profiles.length<2) break; state.profiles=state.profiles.filter(p=>p.id!==state.active); state.active=state.profiles[0].id; save(); badges(); redrawSheet(); render(state.tab,true); break; }
    case "scat": state.cat=el.dataset.d; Sfx.tap(); updateSearch(); refocus({act:"scat",d:el.dataset.d},$("#v-search")); break;
    case "clear-mix": state.mix=[]; state.ideas=null; save(); Sfx.whoosh(); refresh(); { const q=$("#mq"); if(q) q.focus(); } break;
    case "mix-all-pantry": [...state.pantry].forEach(pid=>{ if(!STAPLES.has(pid)&&!state.mix.includes(pid)) state.mix.push(pid); }); state.ideas=null; save(); Sfx.pop(); refresh(); break;
    case "ideas": getIdeas(); break;
    case "stop-ai": if(ideaCtl) ideaCtl.abort(); break;
    case "pack": addPack(PACKS.find(p=>p.id===el.dataset.p)); break;
    case "rfilter": state.rfilter=el.dataset.f; Sfx.tap(); if(state.tab!=="recipes") go("recipes",{user:true}); else { renderRecipes(); refocus({act:"rfilter",f:el.dataset.f},$("#v-recipes")); } break;
    case "rtype": state.rtype=el.dataset.t; Sfx.tap(); if(state.tab!=="recipes") go("recipes",{user:true}); else { renderRecipes(); refocus({act:"rtype",t:el.dataset.t},$("#v-recipes")); } break;
    case "rtime": state.maxTime=+el.dataset.d; Sfx.tap(); renderRecipes(); refocus({act:"rtime",d:el.dataset.d},$("#v-recipes")); break;
    case "kit-only": state.kitOnly=!state.kitOnly; Sfx.tap(); renderRecipes(); refocus({act:"kit-only"},$("#v-recipes")); break;
    case "recipes-filter": if($("#sheet").open) closeSheet(); state.rfilter=el.dataset.f; state.rtype="all"; state.rq=""; go("recipes",{force:true,user:true}); break;
    case "show-all": state.showAll=!state.showAll; Sfx.tap(); renderRecipes(); refocus({act:"show-all"},$("#v-recipes")); break;
  }
});
document.addEventListener("keydown",e=>{
  if($("#cook").open && !e.target.matches("input,textarea,select")){ if(e.key==="ArrowRight"){ e.preventDefault(); ckStep(1); } if(e.key==="ArrowLeft"){ e.preventDefault(); ckStep(-1); } }
});
/* image fallbacks: local photo file -> TheMealDB copy; missing ingredient photo -> hidden */
document.addEventListener("error",e=>{ const im=e.target; if(!im||im.tagName!=="IMG") return; if(im.dataset.fb){ const f=im.dataset.fb; im.dataset.fb=""; im.src=f; } else im.classList.add("noimg"); },true);

/* ================ init ================ */
badges();
go("home",{force:true});
(function deepLink(){ const m=location.hash.match(/^#r=(.+)$/); if(m){ const id=decodeURIComponent(m[1]); if(rById[id]) setTimeout(()=>openRecipe(id),50); } })();
addEventListener("hashchange",()=>{ const m=location.hash.match(/^#r=(.+)$/); if(m&&rById[decodeURIComponent(m[1])]) openRecipe(decodeURIComponent(m[1])); });
