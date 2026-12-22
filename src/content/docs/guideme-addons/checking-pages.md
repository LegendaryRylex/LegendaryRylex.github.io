---
title: Checking pages
description: One command that checks every page of every guide in the pack for errors.
sidebar:
  order: 10
---

`/gmaddons check` compiles every page of every GuideMe guide in the pack and lists the ones with mistakes, so nobody has to open each page to find them. It runs on the client, a few pages each tick, so the game keeps running while it works.

```
/gmaddons check
/gmaddons check <guide>
```

With no guide id it checks every guide. Pressing Tab after `check` suggests the guide ids.

It reports:

- every red error block on a page, such as an unknown tag or a bad attribute, including the ones inside a tooltip, a closed `Details` or `Accordion` section, a tab that isn't selected, a carousel slide that isn't showing or a `Locked` section
- a page whose markdown can't be read at all
- a missing image
- a page that crashes while it is being built

It also reports mistakes that GuideMe shows no error for:

| Mistake | What happens in the guide |
|---|---|
| Frontmatter that can't be read | The page has no sidebar entry, items or categories |
| A `parent` page that doesn't exist, has no sidebar entry, or leads back to the same page | The page is missing from the sidebar |
| An `icon` that isn't an item, or `icon_components` that can't be read | The sidebar entry has the wrong icon or none |
| An `item_ids` entry that isn't an item in the game | The item doesn't open the page |
| `item_ids` or `categories` that isn't a list of text | GuideMe ignores it |
| A link to a `#heading` that doesn't exist on the page it opens | The page opens at the top |
| A guide whose start page doesn't exist | The guide opens on a page-not-found message |
| A `RecipesFor` tag with no recipe to show and no `fallbackText` | The tag shows nothing |
| A `CategoryIndex` for a category no page is in | The list is empty |

The heading check covers markdown links and the `href` of `<a>`, `Button` and `Card`.

## The results

The chat shows how many problems it found on how many pages, then the first problems, one line each, with the line number in the page file. Hover a line to see the line of the page it came from, and click it to open the guide at that page.

The full list goes to `logs/gmaddons-guide-check.txt` in the game folder, grouped by guide and page, and the chat ends with a link that opens it.

`/gmaddons open <guide> <page>` opens a guide at a page, the same as clicking a result. The page id includes the `.md`, such as `/gmaddons open gmaddons:guide gmaddons:locked.md`.

The check opens every `Locked` section and page lock while it runs, so it finds mistakes in content that is still locked for you. Nothing unlocks in the guide itself.
