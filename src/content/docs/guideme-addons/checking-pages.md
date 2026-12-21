---
title: Checking pages
description: One command that checks every page of every guide in the pack for errors.
sidebar:
  order: 10
---

`/gmaddons check` compiles every page of every GuideMe guide in the pack and lists the ones with errors, so nobody has to open each page to find a red error block. It runs on the client, a few pages each tick, so the game keeps running while it works.

```
/gmaddons check
/gmaddons check <guide>
```

With no guide id it checks every guide. Pressing Tab after `check` suggests the guide ids.

It reports:

- every red error block on a page, such as an unknown tag or a bad attribute
- a page whose markdown can't be read at all
- a missing image
- a page that crashes while it is being built

## The results

The chat shows how many problems it found on how many pages, then the first problems, one line each. Hover a line to see the line of the page it came from, and click it to open the guide at that page.

The full list goes to `logs/gmaddons-guide-check.txt` in the game folder, grouped by guide and page, and the chat ends with a link that opens it.

`/gmaddons open <guide> <page>` opens a guide at a page, the same as clicking a result. The page id includes the `.md`, such as `/gmaddons open gmaddons:guide gmaddons:locked.md`.

:::note
A `Locked` section is checked the way the player running the command sees it. In the `box` and `hidden` modes a locked section is not built at all, so mistakes inside it only show up once it unlocks. In the `spoiler` and `obfuscate` modes the content is built under the cover and checked either way.
:::
