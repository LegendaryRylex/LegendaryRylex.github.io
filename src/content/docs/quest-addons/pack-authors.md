---
title: For pack authors
description: Task types, themes, quest editing tools, commands and quest reviews.
sidebar:
  order: 3
---

## Throughput task

Needs an item, fluid or energy rate held for a set time, fed through a Task Screen. A rate window and grace period decide when it counts as missed, and the progress then resets or regresses. The screen and the task show the live rate.

![Throughput task](/media/quest-addons/throughput-task.webp)

## Recipe Focus Item

:::note[Only on Minecraft 1.21.1]
FTB Quests has a Recipe Focus Item on Custom tasks. Quest Addons adds the same setting to every other task type, the Throughput task included.

- Pick an item in the task's settings. Clicking the task then opens the recipes for that item in your recipe viewer, such as JEI.
- A click that submits the task still does that first. A Checkmark, an XP task or an item task that consumes its items opens the recipes once it is complete, or while its quest is still locked.
- On an item or fluid task, the item you pick replaces the task's own recipes. On an item task it also replaces the list of valid items and Bucket Opens Fluid Recipes.
- The item is also the task's icon when its type has none of its own, such as Visit Dimension or Visit Biome. Kill, item and fluid tasks keep their icon.
- The setting is saved as `recipe_focus` in the quest files. It is hidden with Client Only on, or on a server without Quest Addons.
:::

## Theme editor

The Theme Editor side button opens a panel beside the quest book that edits every theme property. The book behind it changes as you edit.

- Colours have a picker with an eyedropper, recent and theme colours, and a readability check for text. Icons and backgrounds are built layer by layer from colours, textures, items and outlines. Browse picks a game texture or a PNG from your computer, which is copied into the theme on save and into the pack with Write into the pack. Numbers have sliders.
- Picker: click any part of the quest book, such as a quest, the chapter list or the quest window, and the list shows only the settings that change it.
- Line designs: pick a dependency line from a grid of every built-in design, with search and moving previews.
- Edits go to the whole book, one chapter, one quest or any section of the pack's theme. A note says when a pack section hides your value, with a button to edit it there. Whole quest book also replaces what the pack's sections and your own chapter and quest themes set, presets included. Base layer only [*] leaves them alone.
- Values the game cannot use, such as a missing texture or an unknown colour name, are flagged, and the Problems filter lists them.
- Save keeps the theme for you alone in `config/questaddons/theme`. Unsaved changes survive a restart, and undo, presets, copy and paste work across the whole theme.
- Write into the pack merges the theme into `kubejs/assets/ftbquests/ftb_quests_theme.txt` and reloads, for pack makers in edit mode.

![Theme editor: colour picker](/media/quest-addons/theme-editor-colour.webp)

![Theme editor: Picker](/media/quest-addons/theme-editor-picker.webp)

![Theme editor: Line designs](/media/quest-addons/line-designs.webp)

### Dependency outline

`dependency_highlight_color` sets the outline's colour and `dependency_highlight_speed` how fast it pulses, `0` for steady. Both take theme selectors, so a chapter or quest can have its own.

## Quest frames

Quest frames are chapter images that sit behind a quest. Each one is drawn separately for every quest shape it supports, so a heart gets a heart-shaped frame.

![Quest frames](/media/quest-addons/quest-frames.webp)

![Quest frames, moving](/media/quest-addons/quest-frames-moving.gif)

1. In editing mode, right-click the quest map and pick Add Image.
2. For Image Location, search `quest_frames` and pick the design and shape, such as `questaddons:textures/quests/quest_frames/ruin_temple/hexagon.png`.
3. Set Width and Height to twice the quest's size, so `2` for a quest of size 1.
4. Give the image the same X and Y as the quest.

Every file has a white version with `_white` at the end of its name. Set Image Tint on it to get the frame in your own colour.

The shape names are the quest's own: `circle`, `square`, `rsquare` (rounded square), `diamond`, `pentagon`, `hexagon`, `octagon`, `heart` and `gear`, then `shield`, `crest`, `scroll`, `leaf`, `cloud`, `flame`, `runestone` and `skull` from Quest Addons.

### Still designs

| Folder | Design | No frame for |
| --- | --- | --- |
| `gilded_moulding` | Gold moulding | cloud, flame |
| `gilded_rope` | Twisted gold with rubies | cloud, flame |
| `gilded_crown` | Gold with a crown on top | gear, leaf, cloud, flame |
| `laurel_ribbon` | Green wreath with a ribbon | None, it fits every shape |
| `laurel_golden` | Golden wreath with a star | leaf, cloud, flame |
| `laurel_rosette` | Prize rosette | leaf, cloud, flame |
| `horned_skull` | Horns and a skull | leaf, cloud, flame |
| `horned_fangs` | Ring of fangs | shield, crest, scroll, leaf, cloud, flame, runestone, skull |
| `ironclad` | Dark iron with rivets | None, it fits every shape |
| `machine_clamps` | Steel clamps and lamps | cloud, flame |
| `machine_pipe` | Copper pipe with a gauge | leaf, cloud, flame |
| `machine_band` | Riveted brass | None, it fits every shape |
| `arcane_crystals` | Gold band with crystals | leaf, cloud, flame |
| `arcane_shards` | Ring of crystal shards | None, it fits every shape |
| `arcane_runes` | Band of runes | leaf, cloud, flame |
| `vine_flowers` | Leaves and flowers | None, it fits every shape |
| `vine_bramble` | Roses and thorns | None, it fits every shape |
| `vine_wood` | Old wood | None, it fits every shape |
| `ruin_blocks` | Mossy stone blocks | None, it fits every shape |
| `ruin_temple` | Sandstone temple | None, it fits every shape |
| `ruin_glyphs` | Dark stone with glowing glyphs | None, it fits every shape |
| `frost_shards` | Ice shards | leaf, cloud, flame |
| `frost_icicles` | Snow and icicles | None, it fits every shape |
| `frost_band` | Band of ice | None, it fits every shape |

### Moving designs

| Folder | Design | No frame for |
| --- | --- | --- |
| `inferno` | Flames that drift round the edge | gear, crest, leaf, cloud, flame |
| `abyss` | Tentacles that sway out of the dark | gear, crest, scroll, leaf, cloud, flame |
| `blizzard` | Ice blades turning round the quest | gear, crest, leaf, cloud, flame |
| `eclipse` | Black disc with a pink corona | None, it fits every shape |
| `wisps` | Ghost lights circling with long tails | gear, leaf, cloud, flame |
| `ooze` | Slime that swells and sinks | gear, leaf, cloud, flame |
| `circuit` | Circuit board with long traces | pentagon, heart, gear, shield, crest, scroll, leaf, cloud, flame, runestone, skull |
| `circuit_short` | Circuit board with short traces | pentagon, heart, gear, shield, crest, scroll, leaf, cloud, flame, runestone, skull |
| `shimmer` | Shine running round a thin edge | None, it fits every shape |

Rift is a round portal, so it has no shapes. Its files are `rift/gold.webp`, `rift/violet.webp` and `rift/white.webp`.

## Magic circle parts

Eight white rings and eight white centres that stack into your own magic circle. They are in `questaddons:textures/quests/circle_parts/`.

![Magic circle parts](/media/quest-addons/magic-circle-parts.gif)

- **Rings:** `ring_braid`, `ring_broken`, `ring_chain`, `ring_moons`, `ring_points`, `ring_runes`, `ring_stars` and `ring_thorns`.
- **Centres:** `core_bloom`, `core_compass`, `core_hexagram`, `core_octagram`, `core_orbit`, `core_seal`, `core_spiral` and `core_trefoil`.

Add a ring and a centre as two chapter images with the same position and size, then colour each with Image Tint.

## Badges

Small round badges for a corner of a quest, in `questaddons:textures/quests/frames/`: `badge_info`, `badge_alert`, `badge_danger`, `badge_energy`, and `step_0` to `step_9`. Each has a `_white` version.

## Editing quests

- **Grid scale snapping.** Moved quests snap to the quest book's Grid Scale, whatever their size.
- **Arrow keys** move the selected quests without picking them up first.
- **Quick Edit Properties.** Right-click a selected quest to edit the settings of every selected quest at once: shape, size, visibility, dependencies, dependency lines and misc. A setting the quests don't share reads Mixed.
- **Change Shape for All.** Right-click a selected quest to give every selected quest the same shape.
- **Clear one reward type.** Right-click a selected quest and pick Clear rewards from all to get a menu with All and each reward type the selection has, so you can remove just one type.
- **Shape picker.** Every quest shape setting opens a grid that shows what each shape looks like, with search.
- **Option menus.** Settings with more than two choices, such as Visual Preset, open a menu of every option when clicked instead of cycling through them.
- **Skip confirmations.** Hold Shift to skip any confirmation screen, or press Enter to accept one.
- **Toggle Optional.** Hover a task or quest and press the key to make it optional or required.
- **Split View.** Open a second chapter side by side or stacked, with both halves editable, from the Split View side button (right-click to stack) or its keys. It stays open through a trip to the recipe viewer.
- **Give Smart Filter.** Right-click a quest to get an FTB Filter System smart filter matching its item tasks. From your inventory, the Smart Filter key matches your hotbar, or your whole inventory with Shift.

:::note[Only on Minecraft 26.1.2]
Enchantments on quest items save in alphabetical order. FTB Quests on its own can write them in a different order after each restart, which shows up as changes in Git.
:::

![Shape picker](/media/quest-addons/shape-picker.webp)

![Split View](/media/quest-addons/split-view.webp)

## Commands

`/ftbquests give_reward <players>` gives rewards without completing a quest. It takes `currency <amount>`, `roll <table> [rolls]`, `all <table>`, `choice <table>`, or `reward <id>` for any reward in the quest book. A choice opens a screen to pick from. Close it without picking and a Choose link stays in chat. The screen also opens again on the next login.

## Quest reviews

When packkit runs a quest review (`packkit quests cycle start`), a small bar at the top of the quest book opens each quest in turn on a timer. It has previous, pause and next buttons, and the time left on the current quest. Click the time to change how long each quest stays up. A collapsible list jumps to any quest in the review, and a pin keeps the bar on screen with the book closed. The stop button asks first unless you hold Shift.

The Quest Review button below Undo in the quest book's side buttons, shown in editing mode, starts a review from the game, without packkit. Paste quest IDs or chapter IDs (which add every quest in the chapter) and set the seconds on each quest.
