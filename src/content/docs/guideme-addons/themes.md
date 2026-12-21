---
title: Themes
description: A theme.json of named styles that sets a page's background, text colour, reading width, recipe boxes and default tag attributes.
sidebar:
  order: 8
---

A theme file gives whole pages one look: a background, a text colour, a centred reading column, recipe boxes to match, and default attributes for any GuideMe Addons tag.

![Themes](/media/guideme-addons/themes-tag.webp)

## The theme file

Put `theme.json` beside the guide's `index.md`. It lists named styles:

```json
{
  "styles": [
    { "name": "plain" },
    {
      "name": "night",
      "page": { "background": "#FF16181D", "color": "#FFD8DCE6", "maxWidth": "420", "padding": "6 4" },
      "tags": { "Box": { "border": "1 #FF4A5266", "padding": "6", "background": "#FF222631" } }
    }
  ]
}
```

A page picks a style with a `Style` tag at its top:

```
<Style name="night" />
```

A page with no `Style` tag gets the first style in the file. With no file at all, pages look as they always have. A `Style` naming a style the file does not have shows an error.

## Where the file comes from

- The guide's own `theme.json`, beside its `index.md`.
- A guide without one uses `assets/gmaddons/theme.json`, from a resource pack or KubeJS. This gives every guide in a pack the same styles.
- A resource pack replaces a guide's own `theme.json` by putting one at the same path, as it does for any other guide file.

## Page settings

| Setting | Value |
|---|---|
| `background` | A colour behind the whole page |
| `gradient` | Two or more colours, as on a [Box](/guideme-addons/layout/#box) |
| `backgroundImage` | An image behind the whole page |
| `backgroundRepeat`, `backgroundSize`, `backgroundPosition` | How the image fills the page, as on a Box |
| `color` | The text colour of the whole page |
| `maxWidth` | Width of the reading column, in pixels or a percentage. The column is centred |
| `padding` | 1 to 4 numbers around the page content |

The page title stays in GuideMe's title bar above the column. The page background stays still while the page scrolls, except a repeated image, which scrolls with the text.

## Recipe boxes

A style's `recipe` object restyles every recipe box on the pages that use it. That covers GuideMe's own crafting, smelting and smithing boxes, and the modded recipes [GuideMe Recipe Compat](/guideme-recipe-compat/) draws, JEI drawings included.

![Themed recipe boxes](/media/guideme-addons/theme-recipe-box.webp)

```json
"recipe": { "background": "#FF222631", "border": "1 #FF4A5266", "color": "#FFD8DCE6" }
```

| Setting | Value |
|---|---|
| `background` | A colour behind the box |
| `gradient` | Two or more colours, as on a [Box](/guideme-addons/layout/#box) |
| `backgroundImage`, `backgroundSprite` | An image or game sprite behind the box |
| `backgroundRepeat`, `backgroundSize`, `backgroundPosition` | How the image fills the box, as on a Box |
| `border` | A width and a colour, like `1 #FF4A5266` |
| `color` | The colour of the box's title and labels |

A `recipe` object with no `background`, `gradient` or image keeps GuideMe's own light panel: `border` draws a frame around it and `color` changes the text. A Box with `panel` takes the same look, so hand-made panels match the recipes beside them.

JEI draws its own background and text inside its drawings, so the theme only changes the panel around them.

## Tag defaults

`tags` holds default attributes for each tag, by tag name, written the same way as on the tag. A default applies wherever the tag leaves that attribute out, so an attribute written on a tag always wins over the theme.

## The navigation menu

The same file can restyle the guide's navigation menu, or turn it into a header bar with drop-down menus, and each style can give the menu its own colours. See [Navigation menu](/guideme-addons/navigation-menu/).
