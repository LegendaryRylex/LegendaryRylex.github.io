---
title: Pinning recipes
description: How to pin a recipe, where pins are drawn and where they are saved.
sidebar:
  order: 2
---

## The pin button

A Pin Recipe button sits beside every recipe in JEI, above the bookmark button. Click it to pin that recipe. The tooltip changes to Unpin Recipe while the recipe is pinned, and clicking it again unpins it.

![Pin button in JEI](/media/jei-recipe-pins/01-pin-button-jei.webp)

## Pinned recipes on screen

A pinned recipe is drawn in the top left corner of the screen, over the world and over any chest, machine or inventory you open. Several pins stack down the side. You can use JEI's usual clicks and keys on the pinned ingredients, and the item keys of NEI Features for JEI work there too (see [Finding ingredients](/jei-recipe-pins/ingredients/)).

Each pin has a title bar with a close button. Click the close button to unpin that recipe.

![Pinned recipes over the world](/media/jei-recipe-pins/02-pinned-in-world.webp)

You can pin three recipes at once by default. Pinning one more unpins the oldest. The limit is the Maximum Pins setting.

## Showing and hiding pins

A show/hide button hides every pin without unpinning them. It sits in the bottom left corner beside JEI's buttons when there is room, and beside the open GUI otherwise. With NEI Features for JEI installed on 1.21.1, it sits after that mod's buttons.

The Show/Hide Pinned Recipes key does the same, and so does `/jeirecipepins toggle`. See [Keybinds](/jei-recipe-pins/settings/#keybinds).

## In the world

Pins are drawn over the world while no screen is open. Turn that off with Show In World, and size them with In-World Scale. See [Settings](/jei-recipe-pins/settings/).

## Where pins are saved

Pins are remembered between sessions. With Per World on, which is the default, each world and each server has its own set. With it off, one set is shared everywhere.

The files are in `config/jeirecipepins/pins/`: `global.json` for the shared set, `local/<world name>.json` for a singleplayer world and `server/<address>.json` for a server.

## Other mods

Pins move clear of the FTB Library sidebar buttons on any screen that shows them. JEI's overlays keep to the roomier side of a pin, and only rearrange once a pin is dropped or resized.
