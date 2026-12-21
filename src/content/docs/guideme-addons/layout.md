---
title: Layout
description: Box and Image, for padding, borders, backgrounds, rows, image sizes, floats and animation.
sidebar:
  order: 3
---

## Box

A box groups blocks and gives them padding, a border and a background, like a `div` styled with CSS. It can hold anything a page can: paragraphs, lists, images and other tags.

![Box tag](/media/guideme-addons/box-tag.webp)

```
<Box padding="6" border="1 #FF7A7A7A" background="#40000000">
**Tip:** this box has 6 pixels of padding, a grey border and a dark background.
</Box>
```

| Attribute | Value | Default |
|---|---|---|
| `padding` | 1 to 4 numbers in CSS order: top, right, bottom, left | `0` |
| `margin` | 1 to 4 numbers in CSS order. `auto` on both sides centres a box with a `width` or `maxWidth`, and on the left alone pushes it to the right | `0` |
| `border` | A width and a colour, such as `1 #555555` | none |
| `borderTop`, `borderRight`, `borderBottom`, `borderLeft` | A width and a colour for one side | none |
| `background` | A colour | none |
| `align` | `left`, `center` or `right`, for the text inside | `left` |
| `gap` | Space between the blocks inside | `0` |
| `fullWidth` | `{false}` shrinks the box to fit its content | `{true}` |
| `gradient` | Two or more colours from top to bottom, such as `#303030 #101010`. Start with `to right`, `to left` or `to top` to turn it | none |
| `backgroundImage` | An image. It stretches to fill the box unless `backgroundRepeat` or `backgroundSize` says otherwise | none |
| `backgroundRepeat` | `repeat`, `repeat-x`, `repeat-y` or `no-repeat`. A repeated image keeps its own size | `no-repeat` |
| `backgroundSize` | `stretch`, `cover`, `contain`, `auto` for the image's own size, or a width and an optional height in pixels or percentages | `stretch` |
| `backgroundPosition` | Where the image sits: `left`, `center`, `right`, `top`, `bottom`, or two percentages | `top left` |
| `backgroundSprite` | A GUI sprite id, such as `minecraft:widget/button`, drawn with its nine-slice borders | none |
| `panel` | GuideMe's own panel look | off |
| `hoverBackground` | A colour laid over the box while the mouse is on it | none |
| `hoverBorder` | The border colour while the mouse is on it | none |

The colour sits at the back, then the sprite, then the image, with the gradient on top. A see-through gradient over an image tints it.

![Box backgrounds](/media/guideme-addons/box-backgrounds.webp)

```
<Box padding="6" gradient="to right #FF6A2A9A #FFC0308A #FFE07A3A">
A gradient across the box, through three colours.
</Box>

<Box padding="10" backgroundImage="images/tile.png" backgroundRepeat="repeat" border="2 #FF6A4AD8">
A small picture repeated to fill the box.
</Box>

<Box width="60%" margin="6 auto" padding="6" border="1 gold" align="center">
A narrower box, centred.
</Box>
```

The top margin of the first block inside and the bottom margin of the last are dropped, so the padding alone sets the space at the edges.

## Rows

A box with `direction="row"` lays its children side by side, like a CSS flex row. A child box can take a fixed `width`, or `grow` to share the space that is left. A row wraps onto a new line when it runs out of room.

![Box rows](/media/guideme-addons/rows-tag.webp)

```
<Box direction="row" gap="4">
<Box width="80" padding="4" background="#40FF5555">80 pixels</Box>
<Box grow="1" padding="4" background="#4055FF55">Grows to fill the rest</Box>
<Box width="25%" padding="4" background="#405555FF">25%</Box>
</Box>
```

| Attribute on the row | Value | Default |
|---|---|---|
| `direction` | `row` or `column` | `column` |
| `justify` | `start`, `center`, `end`, `space-between` or `space-around` | `start` |
| `alignItems` | `start`, `center` or `end` | `start` |
| `wrap` | `{false}` keeps every child on one line | `{true}` |
| `gap` | Space between children | `0` |
| `rowGap` | Space between wrapped lines | same as `gap` |

| Attribute on a child box | Value | Default |
|---|---|---|
| `width` | Pixels, such as `80`, or a percentage, such as `25%` | its content |
| `maxWidth` | Pixels or a percentage | none |
| `grow` | A share of the space left over, such as `1` | `0` |

`width` and `maxWidth` work on any box, not only inside a row.

## Image

An image at a size you choose. Give a width or a height alone and the other follows the picture's shape. Give both and the image is stretched to them. An image wider than the page shrinks to fit.

![Image tag](/media/guideme-addons/image-tag.webp)

```
<Image src="images/sample.png" width="160" title="A 160 pixel wide image" />
```

| Attribute | Value | Default |
|---|---|---|
| `src` | The image, relative to the page or as a full id | required |
| `width` | Width in pixels | the image's own |
| `height` | Height in pixels | the image's own |
| `float` | `none`, `left` or `right` | `none` |
| `title` | Hover text, also found by the guide's search | none |
| `caption` | Text under the image, wrapped to the image's width | none |
| `captionColor` | Colour of the caption | grey |
| `frames` | Number of frames stacked top to bottom in the image | `1` |
| `frametime` | Game ticks each frame shows for, 20 to a second | `1` |

A floating image lets the text beside it wrap around it, like GuideMe's own `FloatingImage`. When that text is shorter than the image, end it with GuideMe's `<br clear="all" />` so the next block starts below the image.

An animated image is a vertical strip of frames, the same layout as a Minecraft texture with a `.png.mcmeta` animation:

```
<Image src="images/strip.png" frames="4" frametime="10" width="32" />
```
