---
title: Description editor
description: Insert buttons, the JSON Fixer, dividers and images in quest descriptions.
sidebar:
  order: 4
---

![Description editor](/media/quest-addons/description-editor.webp)

## Insert buttons

- **Insert buttons** for keybindings, command links, copy links, fonts, inline and side images, and GuideMe and Patchouli links. Links, tooltips and formatting wrap the selected text, even inside existing JSON text. A selection over several lines wraps each line on its own. Quest, GuideMe and Patchouli links come with a Go to hover.
- **Fonts** come from a list that previews each one.
- **Custom** holds your own preset text entries, see [Custom entries](#custom-entries).
- **Search by mod.** Type `@` and a mod ID or name in a menu's search box to list only that mod's entries, as in JEI. Add more words to narrow it down, such as `@jei bookmark`.

:::note[Only on Minecraft 1.21.1]
- **Themed preview.** The preview uses the quest's chapter and pack theme, so it looks the way the quest will.
- **Recipe Type and Recipe ID** in item and fluid settings only list what makes that item or fluid, each type with its machine's icon. Leave Recipe ID empty to link the whole type.
:::

:::note[Only on Minecraft 26.1.2]
- **Items and fluids.** One insert list covers both, with JEI, Items, Fluids and Inventory search modes. The name goes in with its icon on hover, and clicking it opens its recipes.
- **Recipe links.** Pick an item or fluid, then one of the recipes that make it, each shown with its machine's icon. The name goes in as a link to that recipe.
- **Live Preview** shows the finished description beside the text, at quest window width. It updates as you type, follows the page the cursor is on and shows hover text. Its key starts unbound.
:::

## Custom entries

The Custom button lists preset text you saved yourself. Pick an entry to put its text at the cursor, in front of the selection if there is one. It starts with two entries: Note (`&eNote&r: `, `Alt + N`) and Tip (`&7&o`, `Alt + .`).

- **Add Entry.** Highlight the text you want in the editor, then pick Add Entry. With nothing highlighted, the editor asks you to highlight the text and press `Enter`, or `Esc` to cancel. The text is copied as it is, `&` codes included.
- **Name and keybind.** The entry gets a name, and a keybind if you want one. A keybind needs `Ctrl` or `Alt`, or an F key, so it can't get in the way of typing. It can't be a key the editor or another entry already uses.
- **Remove Entry** deletes an entry. To change a name or keybind, remove the entry and add it again, or edit the file.
- **Where they are saved.** `config/questaddons/custom_snippets.json` in the instance, so each instance has its own entries and a server never sees them.

```json title="custom_snippets.json"
{
  "entries": [
    { "name": "Note", "text": "&eNote&r: ", "key": "key.keyboard.n", "modifiers": ["alt"] },
    { "name": "Tip", "text": "&7&o" }
  ]
}
```

## JSON Fixer and JSON Remover

- **JSON Fixer**, next to Convert to JSON, repairs broken JSON text lines: brackets, commas, quotes, unquoted keys, colons typed inside a key's quotes, colour names, old event formats and more. It turns codes like `&d` or `&#FF8800` into JSON styles, says what it changed, and selects the first line it couldn't fix.
- **JSON Remover**, next to the JSON Fixer, turns the JSON text lines under the cursor or selection back into plain text. Colours and styles become `&` codes, such as `&3` or `&l`, and links and hovers are dropped.

![JSON Fixer](/media/quest-addons/json-fixer.webp)

## Dividers

A `{@divider}` line draws a decorative line across the description, in a built-in design or one from a resource pack. The Insert Divider button sets its placement, width, colour, flip and sections, for both sides or each side on its own. On a line that already holds a divider, it edits that divider instead.

![Dividers](/media/quest-addons/dividers.webp)

### Animated dividers

![The design picker with the animated designs moving](/media/quest-addons/divider-designs.gif)

39 of the built-in designs move:

| Group | Designs that move |
|---|---|
| Ender Dragon | Dragon Egg, Dragon Wings |
| Game UI | Boss Skull, Enchanted Book, Experience Orb, Gear and Circuit, Hazard Warning, Heart Row, Onward Arrow, Parchment Scroll, Potion Bottle, Reward Star, Rune Stone |
| Materials | Amethyst Geode, Crying Obsidian, Netherite, Redstone |
| Nature | Autumn Twig, Cherry Blossom, Coral Reef, Desert Glyphs, Frost, Honeycomb, Nether Flame, Night Sky, Ocean Wave, Sculk, Soul Fire, The End |
| Tintable | Banner, Endless Knot, Eye, Heart, Hourglass, Lightning, Ringed Orb, Star, Sun, Wings |

Colour, flip, scale and sections work on them as on any other divider.

Any divider texture with an `animation` section in its `.mcmeta` plays its frames. That includes block textures, so `{@divider:minecraft:textures/block/lava_still.png}` draws a line of moving lava. With a region after the texture, such as `lava_still.png#0,4,16,8`, the region moves too, as long as it fits inside the first frame. A region further down the texture stays still.

The ruler, which is the line on both sides, and the middle each have their own switch. Turn off **Animate Ruler** or **Animate Middle** in the Insert Divider menu, or write it in the tag:

| In the tag | What it holds still |
|---|---|
| `ruler_animate:false` | The ruler |
| `middle_animate:false` | The middle |
| `animate:false` | Both |

For example, `{@divider:nether_flame ruler_animate:false}` keeps the flame in the middle burning over a still line. Each switch only shows in the menu when that part has an animation.

### Make your own animated divider

To add your own in a resource pack, stack the frames from top to bottom in one PNG and add three files:

| File | What it holds |
|---|---|
| `assets/<namespace>/textures/gui/dividers/<id>.png` | The frames, one above the other |
| `assets/<namespace>/textures/gui/dividers/<id>.png.mcmeta` | The frame size and speed |
| `assets/<namespace>/questaddons/dividers/<id>.json` | Where each part sits inside a frame |

```json title="<id>.png.mcmeta"
{
  "animation": {
    "width": 24,
    "height": 16,
    "frametime": 2
  }
}
```

```json title="<id>.json"
{
  "ruler": { "x": 0, "y": 0, "width": 12, "height": 3 },
  "middle": { "x": 12, "y": 0, "width": 7, "height": 13 },
  "section": { "x": 0, "y": 13, "width": 24, "height": 3, "left": 0, "right": 3 }
}
```

- **`width` and `height`** are the size of one frame. Without them the game takes a square frame, which rarely fits a divider.
- **`frametime`** is how many ticks each frame shows. A `frames` list sets the order and the time of each frame.
- **The top frame** is the one a divider shows when its animation is off. To give it a still version of its own, draw that at the top of the PNG and leave frame `0` out of the `frames` list.
- **`ruler`** is the line that repeats on both sides, **`middle`** is the centrepiece and **`section`** is the piece that stretches when Sections is on. A design needs at least one of them.
- **`left` and `right`** are the ends of a section that don't stretch, in pixels.
- **Testing.** Press `F3 + T` to reload the resource pack without a restart. The design picker lists your design by its id, so `my_waves` shows as My Waves, and `{@divider:<namespace>:<id>}` places it.
- **If it doesn't move**, look in the game log. It names the texture and the reason: a part that reaches outside the first frame, a frame larger than the PNG, or a mistake in the `.mcmeta`. A `.mcmeta` that isn't valid JSON shows the divider in black and magenta.

For a quick one without a design file, put the texture itself in the tag, such as `{@divider:my_pack:textures/gui/dividers/waves.png}`. It still needs its `.mcmeta`, and the whole frame is used for both the line and the middle.

## Images in descriptions

- **Inline images.** An `{image:...}` tag on a line with text sits inline like a word. Several can share a line, and it works inside JSON text as `{"text": "{image:...}"}`.
- **Side images.** `align:left` or `align:right` puts the image beside its paragraph with the text wrapping around it. `valign:top`, `valign:center` or `valign:bottom` sets its height in the paragraph.
- **Keep aspect.** `keep_aspect:true` fits the image inside its width and height without stretching it.
- **Animated WebP.** A `.webp` image plays its animation inline, beside a paragraph and as a chapter image on the quest map.
- **Smooth WebP.** A `.webp` image is scaled pixel by pixel, which suits pixel art. Smooth scaling suits drawn art, see below.
- **Items and blocks.** `{image:item:minecraft:diamond ...}` draws an item or block as it looks in an inventory, with its tooltip on hover and its recipes on click.
- **Hover text and click actions** work as they do on a whole-line image.
- **Insert Inline Image and Insert Side Image** add images, items or blocks at the cursor, with a Keep aspect choice.

![Inline images](/media/quest-addons/inline-images.webp)

### Smooth WebP images

Drawn art with thin lines or a soft glow looks jagged when it is scaled pixel by pixel. Put a `.mcmeta` file next to the image in your resource pack to scale it smoothly instead. The built-in magic circles use this, except Elemental, which is pixel art.

```json title="<image>.webp.mcmeta"
{
  "texture": {
    "blur": true
  }
}
```

- **Where it works.** Chapter images, inline images and side images, animated or still. FTB Quests draws an image on a line of its own, and that one stays pixel by pixel.
- **Size.** Make the image about as large as it shows on screen. A smaller one goes soft when it is stretched.
- **Web images.** An image loaded from a web address has no `.mcmeta`, so it can't be smoothed.
