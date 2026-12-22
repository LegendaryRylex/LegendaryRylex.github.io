---
title: Settings and optional mods
description: Client settings, the pack-wide config and what each optional mod adds.
sidebar:
  order: 6
---

## Settings

All start on except Client Only.

- **Show Search Bar**, **Outline Quest on Go to Linked Quest** and **Quest Link Outline Seconds** are under Quest Addons in FTB Quests' client settings.
- **Bucket Opens Fluid Recipes** is set for the whole pack in `config/questaddons-client.toml`, and per item task as Default, True or False.
- **Client Only** in `config/questaddons-client.toml` makes the mod act as it does on a server without it. It detects that server on its own. The Throughput task cannot be added. The per-task Bucket Opens Fluid Recipes setting is hidden, but the pack-wide one still applies. On 1.21.1 Recipe Focus Item is hidden too, except on Custom tasks. Give Smart Filter still works with FTB Filter System on the server: in creative it goes into your inventory, as an op it runs `/give`, and otherwise it copies the filter text. `/ftbquests give_reward` needs the mod on the server, and a choice also needs it on the player's client.
- **JSON Fixer rules** in `config/questaddons/json_fixer.json` add a pack's own find-and-replace rules (`"find"`, `"replace"`, and `"regex": true` for a pattern). They can also add or remove the keys the fixer reads as a click value. They apply on top of the built-in rules. On 1.21.1 they can also add or remove the keys read as a recipe action.

## Optional mods

- **GuideMe** and **Patchouli**: Their link buttons.
- **FTB Filter System**: Smart filters (quest editing permission needed). Needs 21.1.5 or newer on 1.21.1, and 26.1.2.3 or newer on 26.1.2.
- **JEI**: The Recipe Type and Recipe ID lists on 1.21.1; recipe links and the JEI search mode for items and fluids on 26.1.2.
- **FTB XMod Compat**: GuideMe and Patchouli links. On 26.1.2 also opening recipes from item and fluid names.
- **NEI Features for JEI**: Its keys in the quest book, and on 26.1.2 on pinned quests too.
