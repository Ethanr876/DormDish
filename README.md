# DormDish
DormDish is an interactive AI web app that teaches college students how to plan and cook cheap, balanced one-pan dinners using only a dorm or apartment kitchen. Instead of following recipes, learners practice a simple formula (base + protein + veg + flavor) until they can build their own meals under $4 a serving.
## Team
- Ethan - project lead, UI shell, deployment
- Alex - constraints form, meal builder, cost calculator
- Hannah - sequencing activity, cook-along, doneness checks
- Ty - AI coach, grader, and safety prompts
## Course
Teach-a-Skill Tool team project, due Dec 11, 2026

## Version 5 (Dec 2026)

- **New look:** every recipe shows its cost per plate as a yellow supermarket shelf tag.
- **Tonight:** opens on one dinner you can cook now, picked for your kitchen, diet and budget.
- **Kitchen setup:** each profile says what it has (microwave, burner, oven, blender). Recipes that need anything else are hidden.
- **Shopping list:** missing ingredients go onto one list, sorted by store aisle and priced by the package. You can share it by text, and checked items move into your pantry.
- **Week plan:** set a weekly budget and DormDish picks dinners that reuse the same ingredients.
- **Use it up:** mark opened food in the pantry. Recipes that use it rank first.
- **Roommate split:** the recipe sheet splits the total cost per person and has a share link (`#r=<recipe id>`).
- **Starter packs:** each pack is built from three recipes, so it always unlocks dinners you can cook.
- **Accessibility:**
  - Native dialogs.
  - Keyboard focus moves into a dialog when it opens and returns when it closes.
  - Skip link.
  - Step changes are announced in cook mode.
  - 44px touch targets.
  - AA contrast.
  - The screen stays awake during cook mode.
  - Sound is off by default.
- **Faster load:** images and recipe data are separate files, so the page is 8 KB of HTML instead of 1.9 MB.

Files: `index.html` (markup), `app.css` (styles), `app.js` (app logic), `recipes.js` (190 TheMealDB recipes), `photos/`, `fonts/` (Archivo, SIL OFL).
