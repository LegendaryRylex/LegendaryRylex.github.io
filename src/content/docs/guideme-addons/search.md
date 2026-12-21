---
title: Searching every guide
description: Search every guide in the pack at once, from any guide's search screen or from JEI.
sidebar:
  order: 11
---

GuideMe's own search only looks through the guide it was opened from. With more than one guide in the pack, its search screen gets an **All guides** link beside the search field, which runs the same search over every guide at once.

Each result shows the page title with the name of the mod that guide belongs to after it, and a line of the page with the matching words picked out. Click a title to open that guide at that page.

**This guide** at the top right goes back to the search of the guide you came from, with the same words in the field.

The first time it opens, the other guides are still being read, so results from them can take a moment to show up. The list fills in by itself.

Text inside `Locked` is never found, so a search can't give away a locked section.

## From JEI

With JEI installed, start its search with `?` to search the guides instead of items: `?spoiler` lists every guide page that matches "spoiler" in place of JEI's item list. Each row shows the page's icon, its title and the mod its guide belongs to. Hover a row to see the matching line, click it to open the guide at that page, and scroll when there are more pages than fit.

A normal JEI search without the `?` works as before.

The prefix is the client setting **JEI Search Prefix** (`jei_search_prefix` in `config/gmaddons-client.toml`), which the mod's config screen also changes. Set it to any text that doesn't start with one of JEI's own search characters (`@ # $ % ^ &`), or leave it empty to turn guide search in JEI off.
