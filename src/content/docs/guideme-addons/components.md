---
title: Components
description: Card, Grid, Callout, Button, Audio, Steps, Progress, Carousel, Code, ItemStats and Locked, for pages that read like a website.
sidebar:
  order: 6
---

These tags build the pieces a website page is made of. Each one takes every `Box` attribute as well as its own, so padding, margins, borders and backgrounds work on all of them.

## Card and Grid

A card is a bordered panel with an optional picture, item icon and title. Give it an `href` and the whole card becomes a link, with its border lit up while the mouse is on it. A grid lays cards, or any blocks, out in equal columns. Every card in a row gets the same height.

![Card and Grid](/media/guideme-addons/card-grid-tag.webp)

```
<Grid columns="3" minWidth="110">
<Card title="Boxes" icon="minecraft:chest" href="box.md">
Padding, borders and backgrounds.
</Card>
<Card title="Tabs" icon="minecraft:bookshelf" href="tabs.md">
One section at a time.
</Card>
</Grid>
```

| `Card` attribute | Value | Default |
|---|---|---|
| `title` | Bold text at the top | none |
| `icon` | An item id shown before the title | none |
| `image` | A picture across the top of the card | none |
| `href` | A page, `page.md#heading`, or a web address | none |
| `innerPadding` | Padding around the title and text | `6` |

| `Grid` attribute | Value | Default |
|---|---|---|
| `columns` | Number of columns | `3` |
| `minWidth` | Narrowest a column may get. A narrow window uses fewer columns | none |
| `gap` | Space between cells | `6` |
| `rowGap` | Space between rows | same as `gap` |
| `equalHeight` | `{false}` lets each card keep its own height | `{true}` |

## Callout

A callout marks a note, a tip, a warning or a danger with a coloured bar down its left side, a tint, an item icon and a title.

![Callout](/media/guideme-addons/callout-tag.webp)

```
<Callout type="warning" title="Mind the lava">
The title can be anything.
</Callout>
```

| Attribute | Value | Default |
|---|---|---|
| `type` | `note`, `tip`, `warning` or `danger` | `note` |
| `title` | The title. `title=""` hides it | the type's name |
| `icon` | An item id, or `none` | a book, glowstone dust, gunpowder or TNT |
| `color` | Colour of the bar, title and tint | blue, green, orange or red |
| `collapsible` | Click the title to close and open the callout | off |
| `collapsed` | Starts closed. Implies `collapsible` | off |

## Button

A button is a link drawn as a button. It works on its own line or inside a sentence.

![Button and Badge](/media/guideme-addons/button-badge-tag.webp)

```
<Button href="card.md" icon="minecraft:item_frame">See cards</Button>
```

| Attribute | Value | Default |
|---|---|---|
| `href` | A page, `page.md#heading`, or a web address | required |
| `icon` | An item id shown before the label | none |
| `textColor` | Colour of the label | white |

A web address opens Minecraft's usual "open this link?" screen first.

## Audio

`Audio` is a button that plays a sound. A second click stops it, and so does leaving the page. With no text inside it, the button is just the play icon, so it fits in a line of text.

```
<Audio sound="minecraft:music_disc.cat">Play "cat"</Audio>
Listen to a villager <Audio sound="minecraft:entity.villager.ambient" />
```

| Attribute | Value | Default |
|---|---|---|
| `sound` | A sound id from any `sounds.json` | required |
| `volume` | Loudness, from `0` | `1` |
| `pitch` | Playback speed and pitch, above `0` | `1` |
| `textColor` | Colour of the label and the play icon | white |

It also takes every `Box` attribute, the same as `Button`. `sound` takes any sound named in a `sounds.json`, from the game, a mod or a resource pack. To play your own `.ogg`, put it in a resource pack or `kubejs/assets` with a `sounds.json` that names it, and use that name. A sound id that no `sounds.json` names shows a red error.

## Steps

Steps number a sequence and join the numbers with a line, for setup guides and timelines.

![Steps](/media/guideme-addons/steps-tag.webp)

```
<Steps>
<Step title="Gather wood">
Punch a few trees.
</Step>
<Step title="Make a crafting table">
Four planks in a square.
</Step>
</Steps>
```

| `Steps` attribute | Value | Default |
|---|---|---|
| `accent` | Colour of the markers | the link colour |
| `markerText` | Colour of the numbers | white |
| `lineColor` | Colour of the joining line | the table border colour |
| `gap` | Space between steps | `8` |

| `Step` attribute | Value | Default |
|---|---|---|
| `title` | Bold text beside the marker | none |
| `marker` | Text in the marker | the step's number |

## Progress

A progress bar shows a value against a maximum.

![Progress](/media/guideme-addons/progress-tag.webp)

```
<Progress value="70" label="70%" />
<Progress value="3" max="5" color="#FFE0A030" height="6" />
```

| Attribute | Value | Default |
|---|---|---|
| `value` | How much is filled | `0` |
| `max` | The full amount | `100` |
| `label` | Text in the middle of the bar | none |
| `color` | Colour of the filled part | green |
| `trackColor` | Colour of the empty part | faint white |
| `textColor` | Colour of the label | white |
| `height` | Height of the bar | `10` |

## Carousel

A carousel shows one slide at a time, with arrows and a dot for each slide below it. With `interval` set it moves on by itself, and stops while the mouse is over it.

![Carousel](/media/guideme-addons/carousel-tag.webp)

```
<Carousel interval="5">
<Slide>
The first slide.
</Slide>
<Slide>
The second slide.
</Slide>
</Carousel>
```

| Attribute | Value | Default |
|---|---|---|
| `interval` | Seconds before it moves to the next slide by itself | off |
| `accent` | Colour of the current slide's dot | the link colour |

## Code

Wrap a fenced code block in `Code` to give it a dark panel, a title and a Copy button that puts the code on the clipboard. Long lines wrap cleanly at the edge of the page, which a plain fence in GuideMe 21.1.22 does not do.

![Code](/media/guideme-addons/code-tag.webp)

````
<Code title="recipes.js">
```js
ServerEvents.recipes(event => {
  event.remove({ output: 'minecraft:stick' })
})
```
</Code>
````

| Attribute | Value | Default |
|---|---|---|
| `title` | Text in the header | the fence's language, such as `js` |
| `background` | Panel colour | dark grey |
| `textColor` | Colour of the code | light grey |

## ItemStats

`ItemStats` shows an item's numbers in a small table, read from the game itself, so they stay right when a mod or a pack changes them. Each row only shows when it applies: stack size for every item, durability for tools and armour, hunger and saturation for food, fuel for items that burn (with how many items they smelt), and hardness, blast resistance, tool and light level for blocks.

![ItemStats](/media/guideme-addons/item-stats-tag.webp)

```
<ItemStats item="minecraft:obsidian" />
```

| Attribute | Value | Default |
|---|---|---|
| `item` | The item id | required |
| `title` | Text in the header. `title=""` hides the header | the item's name |
| `fullWidth` | Stretch the table across the page | off |

The Tool row names the tool that mines the block fastest, and when the block needs a tool to drop anything, the lowest tier that works, such as "Iron Pickaxe or better".

## Locked

`Locked` hides part of a page until the player has an advancement or a stage. Until then a box shows the advancement's icon and name, and hovering it shows the advancement's description.

![Locked](/media/guideme-addons/locked-tag.webp)

```
<Locked advancement="minecraft:end/kill_dragon">
You have freed the End, so this text shows.
</Locked>
```

| Attribute | Value | Default |
|---|---|---|
| `advancement` | One advancement id, or several with commas between them | one of `advancement` or `stage` |
| `require` | With several advancements, `all` or `any` of them | `all` |
| `stage` | A KubeJS player stage or an FTB Teams team stage | one of `advancement` or `stage` |
| `mode` | What shows while locked: `box`, `spoiler`, `obfuscate` or `hidden` | `box` |
| `hint` | Text shown in place of the whole "Unlocks with..." line, and on hover in the `spoiler` and `obfuscate` modes | "Unlocks with the advancement" and its name, or "Keep progressing to unlock this" for a stage |
| `hidden` | Same as `mode="hidden"` | off |

It also takes every `Box` attribute. An advancement the player has not seen yet, or a hidden one, shows as "an advancement you haven't found yet", so its name stays a secret. Text inside `Locked` is never found by the guide's search.

### Several advancements

List the ids with commas between them. The player needs all of them, or just one with `require="any"`. The box names the ones still missing, and hovering it shows their descriptions.

```
<Locked advancement="minecraft:nether/find_bastion, minecraft:nether/find_fortress" require="any">
You have found a bastion or a fortress.
</Locked>
```

`require` only covers the advancements. A `stage` on the same tag is always needed too.

### Advancements without a display

An advancement with no `display` block, such as a trigger a pack uses behind the scenes, works like any other. It has no name to show, so the box says it unlocks with "an advancement you haven't found yet". Give the tag a `hint` to say something better.

### Stages

`stage` gates a section on a game stage instead. It reads KubeJS player stages and FTB Teams team stages (on 1.21.1, FTB Teams 2101.1.8 or newer), and opens when either has the stage. With neither mod installed it stays locked. Give it both `stage` and `advancement` and the player needs both.

```
<Locked stage="nether_access" mode="obfuscate" hint="Reach the Nether to read this">
Blaze rods come from blazes in nether fortresses.
</Locked>
```

The `mode` picks what the player sees while it is locked:

| Mode | Shows |
|---|---|
| `box` | The locked box with the hint |
| `spoiler` | A dark cover the size of the hidden content. It can't be clicked open |
| `obfuscate` | The content laid out as usual, with its text scrambled and every item, picture and scene blanked out |
| `hidden` | Nothing |

In the `spoiler` and `obfuscate` modes, hovering the section shows the hint, and nothing inside it can be hovered or clicked. Without a `hint`, a stage section says "Keep progressing to unlock this", so the stage's name stays a secret.

A locked section opens as soon as the player gains the stage or advancement, even with the page already open.

### Locking a whole page

A `locked` key in a page's frontmatter locks the whole page. Until it unlocks, the page is left out of the navigation menu, `SubPages`, `PageNav`, `Breadcrumbs` and every search: the guide's own, the all-guides search and the JEI search. The pages under it in the menu are hidden with it. A link that still points at it opens the locked box in place of the page.

```
---
navigation:
  title: The End
  parent: progression.md
locked:
  advancement: minecraft:story/enter_the_end
  hint: Reach the End to read this page.
---
```

`locked` takes the same `advancement`, `require`, `stage` and `hint` as the tag, and with both an advancement and a stage the player needs both. `advancement` can also be a YAML list:

```
locked:
  advancement:
    - minecraft:story/mine_diamond
    - minecraft:story/enter_the_end
  require: any
```

A `locked` key with neither an advancement nor a stage, or with an id that isn't valid, shows a red error at the top of the page and leaves the page unlocked. `/gmaddons check` reads locked pages as if they were open, so it still finds their errors.

`spoiler` and `obfuscate` cover the content on screen but still build it into the page. `box` and `hidden` leave it out of the page altogether.
