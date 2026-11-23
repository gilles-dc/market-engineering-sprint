# Market Engineering Sprint

AI skills for the Market Engineering Sprint, by Gilles De Clerck and Cristóbal Alonso. Each exercise of the sprint is one skill. Every skill reads the startup's master document and writes its result back into it.

| Skill | What it does |
|---|---|
| `mes-onboarding` | The starting context for the sprint. Reads the startup's website and investor deck, asks only what they leave open, and writes the master document `mes/startup.md`. |
| `mes-icp` | Builds the Ideal Customer Persona step by step: the target, then WHO, WHAT, WHY, HOW and WHERE, then the full ICP. |

Set-up guide for founders, per app: [gillesdc.com/vv-mes/icp](https://gillesdc.com/vv-mes/icp)

## Install

**Claude Code**

```
/plugin marketplace add gilles-dc/market-engineering-sprint
/plugin install mes@gilles-dc
```

Then start a new session and type `/mes:onboarding`.

**Codex**

```
$skill-installer install https://github.com/gilles-dc/market-engineering-sprint/tree/main/dist/mes/vest-ventures/mes-onboarding
$skill-installer install https://github.com/gilles-dc/market-engineering-sprint/tree/main/dist/mes/vest-ventures/mes-icp
```

Then restart Codex and type `$mes-onboarding`.

**Claude.ai, ChatGPT and other chat apps**

Upload the two zips in `dist/mes/vest-ventures/` as skills, then ask the AI to run mes-onboarding.

## What is in here

| Folder | What it holds |
|---|---|
| `mes/` | The plugin: the skills, and the page system that shows every step on `mes/icp.html` in the founder's project |
| `dist/mes/<theme>/` | Each skill built for upload, as a zip and as a folder, with the page system inside and one look set |

Rebuild `dist/` with `python3 mes/scripts/build_zips.py [theme]`.

## Licence

MIT
