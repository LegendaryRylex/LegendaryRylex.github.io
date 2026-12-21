---
title: Quest book
description: Quest book features for players.
sidebar:
  order: 2
---

## Quest search

The search bar sits in the quest book's top-right corner, shown or hidden with the "Search Quests" side button. It can search by title, description, subtitle or ID (with or without the `#`). Every word you type is matched, in any order.

- Each result shows its chapter and the part of the description that matched, highlighted. Title matches come first.
- An empty search box shows recently opened quests and the open chapter's quests. Use the arrow keys to move and Enter to open.

![Quest search](/media/quest-addons/search-bar.webp)

## Fluid recipes from buckets

Clicking a bucket in an item task, item line or recipe link opens the recipes that make its fluid, as well as the ones that fill the bucket.

## Claim Rewards links

Clicking a quest in the Claim Rewards list opens it in the quest book.

## NEI Features for JEI support

Bookmark, chat link, pull from containers and autocraft work on any item in the quest book. Ctrl + C, Ctrl + X and Ctrl + D copy an item's name, ID or tags.

## Quest windows

- **Keep quests open.** Drag a quest window by its title bar, or press Keep Open, to keep it open while you browse. Kept windows stay where you put them and reopen with the book until you close them or leave the world.
- **Several quests open.** Each kept window has its own close button.
- **Close All Windows** is on the Keep Open button's right-click menu. Release puts the focused window back in the middle of the quest book.

![Kept quest windows](/media/quest-addons/kept-windows.webp)

## Dependencies

- **Outline on Go to Linked Quest.** Go to Linked Quest outlines the quest it takes you to for 3 seconds.
- **Outline dependencies on the map.** Right-click the View Dependencies arrow to outline them in each quest's own shape, including chapters and chapter groups that hold one. Right-click again to clear.

:::note[Only on Minecraft 26.1.2]
- **Dependency panels.** Left-click View Dependencies or View Dependants to list those quests beside the quest window. The list shows pending quests or all of them. Click a quest to open it, or right-click to go to it. Dependants in another chapter show that chapter's name.
- The View Dependants arrow outlines dependants on the map the same way.
:::

![Dependency outline](/media/quest-addons/dependency-outline.webp)

## Pinned quests

- **Highlighted items.** Items your pinned quests still need are highlighted in any open container.

:::note[Only on Minecraft 26.1.2]
- **Icons.** Each quest and task shows its icon beside its progress.
- **Place it anywhere.** Drag the pin tracker by its title bar in the quest book, a container or a JEI recipe screen. It stays in that spot everywhere, over the world too. Right-click the title bar to reset it.
- **Clickable rows.** Click a quest to open it, or a task to see its JEI recipes. Shift-click a row to unpin its quest.
- **NEI Features for JEI on pinned tasks.** Its keys work on pinned item tasks and use the amount the task still needs.
:::

![Pinned quest highlights](/media/quest-addons/pinned-highlight.webp)
