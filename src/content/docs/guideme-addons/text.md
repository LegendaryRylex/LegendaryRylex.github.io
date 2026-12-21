---
title: Text
description: Span, Tooltip, Badge, Icon and Spoiler, for styled text, hover text, labels, small pictures and hidden text.
sidebar:
  order: 4
---

## Span

A span styles a run of text inside a paragraph.

![Span tag](/media/guideme-addons/span-tag.webp)

```
This is <Span color="#55FFFF" fontSize="1.5">large aqua text</Span> in a normal sentence.
```

| Attribute | Value | Default |
|---|---|---|
| `color` | A colour | inherited |
| `fontSize` | A scale, where `1` is normal size | `1` |
| `bold`, `italic`, `underline`, `strikethrough`, `shadow` | Yes or no | inherited |
| `font` | A font id, such as `minecraft:default` or `minecraft:alt` | `minecraft:uniform` |

GuideMe's text renderer has no obfuscated text, so there is no attribute for it.

## Tooltip

A tooltip shows extra text when you hover a phrase. Long text wraps over several lines.

![Tooltip tag](/media/guideme-addons/tooltip-tag.webp)

```
Hover <Tooltip text="Tooltips can hold a whole sentence of explanation.">this phrase</Tooltip> to see its tooltip.
```

| Attribute | Value | Default |
|---|---|---|
| `text` | The tooltip text | required without a `TooltipContent` |
| `underline` | Yes or no, for a tooltip on a phrase | yes |

The phrase is underlined so readers know there is more to see. Both the phrase and the tooltip text are found by the guide's search.

For a tooltip with formatting, put a `TooltipContent` tag inside. It takes any Markdown, and replaces `text`:

```
A <Tooltip>rich tooltip<TooltipContent>**Rich tooltips** take *Markdown*.</TooltipContent></Tooltip> on a phrase.
```

A tooltip can also wrap whole blocks, so hovering anywhere on them shows it. It then takes every `Box` attribute:

```
<Tooltip text="Shown anywhere over the box.">
<Box padding="6" border="1 #FF7A7A7A">Hover anywhere on this box.</Box>
</Tooltip>
```

## Badge

A badge is a small coloured label inside a line of text. It takes every `Box` attribute too.

```
Tabs <Badge>NEW</Badge>, Table <Badge color="#FF2F5F8F">1.21.1</Badge>
```

| Attribute | Value | Default |
|---|---|---|
| `color` | Background colour | green |
| `textColor` | Colour of the text | white |
| `fontSize` | Size of the text | `0.8` |

## Icon

An icon puts a small picture inside a line of text: a sprite from the game's GUI, an image file, or an item.

![Icon](/media/guideme-addons/icon-tag.webp)

```
Health <Icon sprite="minecraft:hud/heart/full" /> and <Icon item="minecraft:diamond" size="12" /> diamonds.
```

| Attribute | Value | Default |
|---|---|---|
| `sprite` | A GUI sprite id | none |
| `src` | An image, relative to the page | none |
| `item` | An item id | none |
| `size` | Width and height | `9` |
| `width`, `height` | One side, for a sprite or image that is not square | `size` |

Give exactly one of `sprite`, `src` or `item`.

## Spoiler

A spoiler covers text until it is clicked. It works on a phrase or around whole blocks, and takes every `Box` attribute.

![Spoiler](/media/guideme-addons/spoiler-tag.webp)

```
The final boss is <Spoiler>a very large chicken</Spoiler>.
```

| Attribute | Value | Default |
|---|---|---|
| `cover` | Colour of the cover | dark grey |
| `hoverCover` | Colour of the cover under the mouse | lighter grey |

Revealed spoilers stay revealed while you stay on the page, and cover up again when you leave it.
