---
title: Layout editor
description: Move and resize pinned recipes, and the commands that control them.
sidebar:
  order: 4
---

## Moving and resizing

Drag a pin by its title bar to move it. Drag its bottom right corner to resize it. This works in any container or JEI screen. A pin keeps its size until it is unpinned. A pin's size stays between 0.5 and 2 times its normal size.

## The editor

Out in the world no screen is open, so the editor does the same job. It shows your pins with title bars and resize corners, plus a Reset Layout button and a Done button. With nothing pinned it says "Nothing is pinned. Use the pin button next to a recipe in JEI."

Open it with `/jeirecipepins edit` or the Edit Pinned Recipes Layout key. The key opens it only while no screen is open.

![Pin layout editor](/media/jei-recipe-pins/04-layout-editor.webp)

Reset Layout moves every pin back to the top left. The Reset Pinned Recipe Layout key does the same.

## Commands

All four commands run on the client and need JEI to have finished loading.

- `/jeirecipepins edit`: opens the layout editor.
- `/jeirecipepins toggle`: shows or hides the pins.
- `/jeirecipepins clear`: unpins every recipe.
- `/jeirecipepins reset`: moves the pins back to the top left.
