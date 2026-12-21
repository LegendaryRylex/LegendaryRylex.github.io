---
title: Settings and optional mods
description: The client config options and what JEI adds.
sidebar:
  order: 4
---

## Settings

The options are in `config/gmrecipes-client.toml` and on the mod's configuration screen under GuideMe Recipes. They are the same on 1.21.1 and 26.1.2.

- **JEI Drawings** (`jei_drawings`): draws each recipe JEI shows with JEI's own layout instead of this mod's compact box. Default `true`. A restart is needed, since GuideMe keeps compiled pages until then.
- **JEI Drawing Scale** (`jei_scale`): the size of a JEI drawing on the page, where 1.0 is the size JEI draws it at. Default `0.75`, range 0.25 to 1.0. A restart is needed. A recipe type can carry its own size, and a `scale` attribute on a `<Recipe>` tag overrides both.
- **Generic Fallback For Unknown Types** (`generic_fallback_for_unknown_types`): draws every installed recipe type that nothing else handles, using only the vanilla recipe interface. Default `false`. Each registered type is scanned in full whenever a page uses `<RecipeFor>`, so a large pack pays for this on every page open. It is read once when the first guide page opens, so a change needs a restart.

## Optional mods

- **JEI**: Draws any recipe JEI shows with JEI's own layout and tooltips. See [For guide authors](/guideme-recipe-compat/guide-authors/).
- **Every supported mod**: Its recipe types are drawn only when it is installed. See [Supported mods](/guideme-recipe-compat/supported-mods/).
