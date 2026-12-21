---
title: Navigation
description: Contents, Details, Accordion, Tabs, Breadcrumbs and PageNav, for moving around a page and between pages.
sidebar:
  order: 5
---

## Contents

A contents list links to the headings on its page. Click an entry to jump to that heading.

![Contents tag](/media/guideme-addons/contents-tag.webp)

```
<Contents title="On this page" />
```

| Attribute | Value | Default |
|---|---|---|
| `title` | A bold line above the list | none |
| `depth` | The deepest heading level listed, from 2 to 6 | `3` |

The list starts at level 2 headings, below the page title, and indents each deeper level. Any link can jump to a heading too: add `#` and the heading text in lowercase, with spaces turned into dashes, such as `contents.md#a-smaller-heading`.

## Details

A details section hides its content behind a summary line. Click the summary to open or close it.

![Details tag](/media/guideme-addons/details-tag.webp)

```
<Details summary="How do I open this?">
You just did. Click the summary line again to close it.
</Details>
```

| Attribute | Value | Default |
|---|---|---|
| `summary` | The line you click | required |
| `open` | Yes or no | no |

Opening or closing a section keeps your place on the page. Every section goes back to its starting state when you leave the page.

## Accordion

An accordion is a group of `Details` sections where only one is open at a time. Opening one closes the others, and clicking the open one closes it.

![Accordion](/media/guideme-addons/accordion-tag.webp)

```
<Accordion>
<Details summary="What is an accordion?" open>
A group of sections that share one open slot.
</Details>
<Details summary="Can it hold anything?">
Yes: lists, images, boxes and other tags.
</Details>
</Accordion>
```

`Accordion` takes no attributes. `open` on one `Details` opens it when the page loads.

## Tabs

Tabs show one section at a time, behind a row of titles.

![Tabs](/media/guideme-addons/tabs-tag.webp)

```
<Tabs>
<Tab title="Overview">
The first tab opens when the page loads.
</Tab>
<Tab title="Crafting">
Each tab holds any blocks.
</Tab>
</Tabs>
```

| `Tabs` attribute | Value | Default |
|---|---|---|
| `selected` | The tab that opens first, counting from 1 | `1` |
| `accent` | Colour of the line under the open tab | the link colour |
| `activeBackground` | Background of the open tab's title | the navigation highlight |
| `hoverBackground` | Background of a hovered title | the navigation hover colour |
| `borderColor` | Colour of the line under the titles | the table border colour |

Each `Tab` takes `title`, which is required. The guide's search finds text in every tab, not only the open one.

## Breadcrumbs and PageNav

`<Breadcrumbs />` shows where a page sits in the guide, as links back up the navigation tree. `<PageNav />` adds boxes linking to the previous and next page in the guide's order. Both follow the guide's navigation, so they update by themselves when pages are added or moved.

![Breadcrumbs and PageNav](/media/guideme-addons/page-navigation-tag.webp)

```
<Breadcrumbs />
<PageNav />
```

`Breadcrumbs` takes `separator`, the text between the links (` › ` by default). `PageNav` takes every `Box` attribute. A page that is not in the guide's navigation shows an error in their place.
