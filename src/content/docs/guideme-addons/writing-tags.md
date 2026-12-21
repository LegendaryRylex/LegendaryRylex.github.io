---
title: Writing tags
description: Where the tags work, colours, yes or no attributes, errors and the examples guide.
sidebar:
  order: 2
---

## Where the tags work

The tags work on every page of every GuideMe guide once the mod is installed, the same way GuideMe's own `Row` or `Color` do. That includes guides a pack defines with `guideme_guides/*.json`. A guide that uses them needs GuideMe Addons as a dependency: without it, GuideMe shows a red error block in place of each tag.

Tag names start with a capital letter, and attributes use CSS names written in camel case, such as `borderLeft` or `fontSize`.

## Depending on GuideMe Addons

- **Modpacks:** include GuideMe Addons in the pack.
- **Mods:** list `gmaddons` as a required dependency in your `neoforge.mods.toml`. You can also bundle it in your own jar with NeoForge's Jar-in-Jar, so players have nothing extra to install.

If a page has to work without GuideMe Addons, use GuideMe's own `OptionalSection` tag to give it a plain version:

```md
<OptionalSection modId="gmaddons">
  <Box padding="4">
    Text in a box.
  </Box>
</OptionalSection>

<OptionalSection modId="!gmaddons">
  The same text without the box.
</OptionalSection>
```

Put whole paragraphs inside `OptionalSection`, not part of a sentence.

## Colours

Any attribute that takes a colour accepts:

- a hex value, `#RRGGBB`, or `#AARRGGBB` with the alpha first
- one of GuideMe's colour ids, such as `gold` or `light_purple`
- a colour from the guide's own `custom_colors` in its `guide.json`

## Yes or no attributes

Writing the attribute name alone switches it on: `<Span bold>`. Write `bold={false}` to switch it off again, for example inside an area that is already bold. `"true"` and `"false"` in quotes work too.

## Themes

A [theme](/guideme-addons/themes/) can set default attributes for any tag. An attribute written on the tag always wins over the theme's default.

## Errors

A tag with a missing or bad attribute shows GuideMe's red error block in place of the tag, with the message and the line it came from. An unknown colour id, a negative padding or a `depth` outside 2 to 6 all do this.

## Examples guide

The mod ships its own guide, GuideMe Addons Examples, with a page for each tag: what it renders, the Markdown that makes it and every attribute it takes. Get it with `/guideme give @s gmaddons:guide`.

## Code blocks in GuideMe

In GuideMe 21.1.22, every line of a fenced code block after the first wraps too early, and can break in the middle of a word. Wrap the fence in a [`Code`](/guideme-addons/components/#code) tag to have it wrap cleanly, with a Copy button.
