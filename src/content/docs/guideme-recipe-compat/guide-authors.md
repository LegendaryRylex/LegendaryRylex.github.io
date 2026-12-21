---
title: For guide authors
description: How to show a modded recipe on a GuideMe page, and how to check which recipe types are covered.
sidebar:
  order: 3
---

## Placing a recipe

Recipes are placed with the tags GuideMe already has. There are no extra tags to learn.

- `<Recipe id="..." />` draws one named recipe.
- `<RecipeFor id="..." />` finds a recipe that makes the given item.

Any recipe type this mod handles works in both. See [Supported mods](/guideme-recipe-compat/supported-mods/) for the list.

## Tag attributes

Both tags take two extra attributes.

- `scale`: the size of that one drawing, for example `scale="0.5"`. The value is kept between 0.25 and 2.0. A value that is not a number is ignored.
- `viewer`: `viewer="gmrecipes"` draws the recipe with this mod's compact box instead of JEI's layout. `viewer="jei"` draws it with JEI even when the `jei_drawings` setting is off.

A `scale` on a tag overrides the `jei_scale` setting and any size a recipe type carries itself. It only changes JEI drawings.

## JEI drawings

With JEI installed, a recipe JEI can show is drawn with JEI's own layout and tooltips, at three quarters of JEI's size by default. That covers mods missing from the supported list, though a recipe from an unlisted mod can have elements that fall outside the drawing. Without JEI, the supported mods are drawn with this mod's own compact boxes.

## Previewing recipe types

Run `/guideme open @p gmrecipes:examples gmrecipes:<mod_id>.md` in game to open a hidden examples book. Each mod's page draws one loaded example of every recipe type that mod registers, so a type without a handler shows an error with its name on it.

- A mod's page is hidden when that mod is not installed.
- A recipe type with no loaded recipes is drawn from a placeholder recipe, labelled as one. This covers types whose mod reads vanilla recipes, such as the Energized Smelter, and Create's basin and conversion types.
- You need to be in a world to open it.

![Mystical Agriculture recipes in a guide](/media/guideme-recipe-compat/03-mystical-agriculture.webp)

## Requirements

- 1.21.1: GuideMe 21.1.22 or newer.
- 26.1.2: GuideMe 26.1.14-beta or newer.
