---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# DormDish app shell (index.html)

Scope: the whole single-page app (Tonight, Recipes, Pantry, Mix, Prices, List, Plan, recipe sheet, cook mode). Mode: Operate.
Job: a broke student picks a dinner they can make tonight, knows its cost per plate, buys only what's missing, and cooks it step by step.
Constraints: static GitHub Pages; default kitchen is microwave + one burner; diet safety first; graded on features (due Dec 11).

## Direction contract
THESIS: Price is the product. Every recipe wears its cost per plate the way supermarket shelves wear unit prices. This refuses the category default of photo cards with a small grey price line.
OWN-WORLD: Shelf-edge yellow tags with heavy condensed black numerals and raised cents. A cool fluorescent-white aisle ground and near-black ink. Sale red only for over-budget or savings. Pantry green only for "in your kitchen". Archivo in two widths: extra-condensed 800 for prices, normal width for UI. Food groups keep one color code everywhere.
STORY: The student sees tonight's cheapest doable dinner and its price, trusts the source tag, adds what's missing to a list with a running total, and cooks.
FIRST VIEWPORT: Top bar (phone: bottom tabs). A "Tonight" block led by one recipe photo with a large shelf tag ($/plate, total, servings, source) and a Cook / Add missing to list pair. A strip of 3 alternates with their tags below it, then "What's in your kitchen?".
FORM: grounded candidate #1 of 7 (shelf price tag), chosen as IMPECCABLE'S PICK over assigned #4. seed:8bd93a2a9a89bf18
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Kept from the round
- Step durations drawn to scale in cook mode (labanotation).
- Checked list items get struck through rather than vanishing (ticket wallet).
- The weekly plan links nights that share an ingredient (transit map).
- One color per food group, never decorative (catalog color code).
- The budget control re-prices and re-ranks tags live (specimen).
