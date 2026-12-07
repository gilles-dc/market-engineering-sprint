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
