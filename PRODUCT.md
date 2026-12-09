# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Broke college students at any school, cooking alone or with roommates on a phone. Most have little cooking experience and want a cheap, real dinner tonight from what they already have plus a few dollars. Default kitchen: a microwave and one burner, no oven unless they say they have one.

## Product Purpose
DormDish helps a student go from "what's in my cabinet and how much can I spend" to a dinner they can actually cook. Success means a first-timer picks a recipe, knows what it costs per plate, buys only what's missing, and finishes cooking it.

## Positioning
Every recipe and ingredient carries a real cost per plate based on cited average prices (BLS Northeast retail averages, news reports, or labeled estimates). Recipes are matched against the student's own pantry, diet and kitchen equipment. A step-by-step cook mode is built for first-timers.

## Operating Context
- Used on a phone, at night, often one-handed in a small or shared kitchen.
- Budgets are set per week or per plate, both optional.
- Per-person profiles hold dietary restrictions (11 diets plus avoid-lists).

## Capabilities and Constraints
- Static site on GitHub Pages (Ethanr876/DormDish) with no backend.
- AI meal ideas only work inside the Claude artifact runtime; elsewhere a built-in rule-based chef is the fallback.
- Data is saved on the device (localStorage).
- 207 recipes: 17 written for DormDish, 190 adapted from TheMealDB.
- Class team project, graded on features. Due Dec 11, 2026.

## Brand Commitments
- Name: DormDish.
- Voice: plain, friendly, a little funny, student-to-student (e.g. "The best 78¢ you'll spend all week.").
- Real food photos, not illustrations.

## Evidence on Hand
- Prices: `data/prices.csv`, with source tags (BLS / News / EST).
- Recipes: TheMealDB data and photos in `photos/`.
- Not available, and not to be invented: user testimonials or usage numbers.

## Product Principles
1. Honest numbers: never show a price without saying where it came from.
2. Tonight first: always lead to one dinner someone can make now.
3. Assume the smallest kitchen and the smallest budget until told otherwise.
4. Diet safety beats convenience: block or swap, and never hide a conflict.
5. Teach while cooking: one step at a time, with tips that prevent mistakes.

## Accessibility & Inclusion
WCAG AA contrast. 44px touch targets. Full keyboard and screen-reader use of dialogs and cook mode. Respect reduced motion. Sound off by default.
