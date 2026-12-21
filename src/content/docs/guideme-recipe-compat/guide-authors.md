---
title: For guide authors
description: How to show a modded recipe on a GuideMe page, and how to check guide pages for recipe problems.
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

## Styling recipe boxes

Every box this mod draws uses GuideMe's own recipe panel. With [GuideMe Addons](/guideme-addons/) installed, a theme style's `recipe` object sets that panel's background, border and text colour on the pages using the style. See [Recipe boxes](/guideme-addons/themes/#recipe-boxes).

## Previewing recipe types

Run `/guideme open @p gmrecipes:examples gmrecipes:<mod_id>.md` in game to open a hidden examples book. Each mod's page draws one loaded example of every recipe type that mod registers, so a type without a handler shows an error with its name on it.

- A mod's page is hidden when that mod is not installed.
- A recipe type with no loaded recipes is drawn from a placeholder recipe, labelled as one. This covers types whose mod reads vanilla recipes, such as the Energized Smelter, and Create's basin and conversion types.
- You need to be in a world to open it.

![Mystical Agriculture recipes in a guide](/media/guideme-recipe-compat/03-mystical-agriculture.webp)

## Checking guide pages

Run `/gmrecipes check` in a world to read every page of every GuideMe guide in the pack and list its recipe problems. `/gmrecipes check <guide>` checks one guide, and Tab suggests the guide ids. The pages are read in the background over a few ticks, and none of them opens on screen.

It reports four kinds of problem:

- **Missing recipe**: a `<Recipe>` whose id the game has no recipe for, or a type listed in `<gmrecipes:RecipeExamples types="...">` that does not exist.
- **No recipe for item**: a `<RecipeFor>` or `<RecipesFor>` whose item has no recipe of any type, or whose id is not an item.
- **Missing compat**: a recipe whose type this mod has no renderer for. The report splits these into types with no renderer at all and types only the generic fallback draws (the `generic_fallback_for_unknown_types` setting). A JEI drawing does not count as a renderer. A type GuideMe or the recipe's own mod draws in GuideMe is not reported.
- **Page failed to read**: a page that threw an error while being read. The check carries on with the next page.

Each problem is reported even when the tag has a `fallbackText`.

Chat shows a count of each kind and the first 12 problems. Click one to open its page. Every problem goes to `logs/gmrecipes-guide-check.txt`, grouped by guide and page with the line of the tag in the page source. The file ends with a list of each recipe type without a renderer, how many tags use it and which mod owns it.

## Requirements

- 1.21.1: GuideMe 21.1.22 or newer.
- 26.1.2: GuideMe 26.1.14-beta or newer.
