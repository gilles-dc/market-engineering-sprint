# Market Engineering Sprint

AI skills for the Market Engineering Sprint, by Gilles De Clerck and Cristóbal Alonso. Each exercise of the sprint is one skill. Every skill reads the startup's master document and writes its result back into it.

| Skill | What it does |
|---|---|
| `mes-onboarding` | The starting context for the sprint. Reads the startup's website and investor deck, asks only what they leave open, and writes the master document `mes/startup.md`. |
| `mes-icp` | Builds the Ideal Customer Persona step by step: the target, then WHO, WHAT, WHY, HOW and WHERE, then the full ICP. |
| `mes-problem` | Day 1. The problem statement: WHAT goes wrong for the customer and how big it is, WHY today's solutions leave it open, then five versions to choose from. |
| `mes-from-to` | Day 1. The FROM–TO table: the customer's world today against the world with the product, one sourced number per cell, and the row that leads the story. |
| `mes-why-now` | Day 1. Why now: what is changing that makes the problem urgent or newly solvable, each change dated and sourced, why nobody solved it before, and where it goes next year. |
| `mes-value-proposition` | Day 2. The value proposition statement: what gets better for the customer, quantified, and how the product does it, built from the TO column of the FROM–TO table and checked against the problem statement. |
| `mes-category-definition` | Day 2. The category in 2, 3 and 4 words: starts from the category the buyer already knows and narrows it until one term names the startup's own space, with who uses each term and how much it is searched. |
| `mes-competitor-table` | Day 3. The competitor table: researches the startup's competitors and the value dimensions they differ on, then builds the table with the founder, with who is best for what as the conclusion. |
| `mes-competitive-matrix` | Day 3. The competitive matrix: takes two axes from the competitor table, places every competitor on them, and finds the startup's corner. |
| `mes-market-sizing` | Day 3. The market size: TAM, SAM and SOM for 2027 and 2030, top-down from the market and bottom-up from the startup's own customers, price and sales model, then compares the two routes. |
| `mes-usp` | Day 3. The USP: reads it off the competitor table and matrix, placing the startup in its category and market, then naming the corner where it stands out. |
| `mes-deck-builder` | Day 4. The investor deck: puts every approved exercise in one deck in the startup's own colours, fonts and logo, pulls the key numbers out large, shows a preview of every slide, and writes an editable .pptx for PowerPoint, Keynote or Google Slides. |

The skills of later sprint days are added here on their day.

Set-up guide for founders, per app: [gillesdc.com/vv-mes/sprint](https://gillesdc.com/vv-mes/sprint)

## Install

**Claude Code**

```
/plugin marketplace add gilles-dc/market-engineering-sprint
/plugin install mes@gilles-dc
```

Then start a new session and type `/mes:onboarding`.

**Codex**

In the ChatGPT desktop app, switch to Codex, choose your folder and send:

```
Install the skills from https://github.com/gilles-dc/market-engineering-sprint
```

Then type `Run mes-onboarding`.

**Claude.ai, ChatGPT and other chat apps**

Upload the zips in `dist/mes/vest-ventures/` as skills, then ask the AI to run mes-onboarding.

## What is in here

| Folder | What it holds |
|---|---|
| `mes/` | The plugin: the skills, and the page system that shows every step of an exercise on a page in the founder's project (`mes/icp.html`, `mes/problem.html` …) |
| `dist/mes/<theme>/` | Each skill built for upload, as a zip and as a folder, with the page system inside and one look set |

Rebuild `dist/` with `python3 mes/scripts/build_zips.py [theme]`.

## Licence

MIT
