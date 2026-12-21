---
title: Finding ingredients
description: How pinned recipes highlight container slots and mark inputs you are missing.
sidebar:
  order: 3
---

## Container slot highlights

While a container is open, each slot that holds an input of a pinned recipe is tinted. This works in chests, machines and the Integrated Terminals storage terminal's grid. Turn it off with Container Slots in [Settings](/jei-recipe-pins/settings/).

![Pinned recipes over a chest](/media/jei-recipe-pins/03-chest-highlights.webp)

## Missing inputs

Inside the pinned recipe, an input you have neither in your inventory nor in the open container is tinted red. Turn it off with Missing Inputs.

## Network stock

With Applied Energistics 2 installed, items stored in the network count as found for the input check.

- Counting works while an ME terminal is open.
- It also works anywhere while a linked wireless terminal on you is in range and the server also has JEI Recipe Pins. The terminal can be in your inventory or in a Curios slot.
- Matching entries in an open terminal are highlighted.
- An input the network can only autocraft is tinted blue instead of red.

An Integrated Terminals storage terminal gets the same treatment: its grid is tinted and the items in its network count as found.

## NEI Features for JEI keys

Hover a pinned ingredient and press a key from NEI Features for JEI. These keys work on pinned ingredients:

- Bookmark and chat link.
- Pull and autocraft.
- Ctrl+C copies the name, Ctrl+X the ID and Ctrl+D the tags.

The bookmark, chat link, pull and autocraft keys are the ones NEI Features for JEI binds, so rebind them in its own controls.

:::note[Only on Minecraft 1.21.1]
NEI Features for JEI support is only in the 1.21.1 build.
:::
