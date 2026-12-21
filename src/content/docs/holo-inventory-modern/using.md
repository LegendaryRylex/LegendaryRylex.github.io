---
title: Using the hologram
description: What the hologram shows, when it appears, its keys and the commands that place and resize it.
sidebar:
  order: 2
---

## What it shows

Look at a container and a panel with its items floats above it. The panel lists each stack with its size and, by default, the container name. Identical stacks are merged into one total, and the panel refreshes every second.

- Storage blocks and machines, vanilla or modded. Any block entity that is a vanilla container, or that exposes an item handler on any face, is read with no per-mod setup.
- Entities that carry an inventory: chest minecarts, hopper minecarts, chest boats and chested horses and other pack animals.
- Your own ender chest. It never shows another player's.

Empty containers show nothing.

![Smoker contents](/media/holo-inventory-modern/02-smoker-cooking.webp)

![Donkey inventory](/media/holo-inventory-modern/03-chest-donkey.webp)

![Ender Chest contents](/media/holo-inventory-modern/04-ender-chest.webp)

![Minecart with Chest contents](/media/holo-inventory-modern/05-chest-minecart.webp)

Unopened loot containers stay hidden, so looking at one never rolls its loot. A server setting can show them (see [Server and pack settings](/holo-inventory-modern/server/)).

Containers with a single slot stay hidden unless the server whitelists them.

:::note[Only on Minecraft 1.21.1]
Blocks that keep their inventory behind Lodestone's own item handler supplier, such as Malum's Spirit Jar, are read too. Nothing needs to be installed for this beyond Lodestone itself.
:::

## Keys

Both keys are under Holo Inventory Modern in the controls screen.

- **Peek** is `H` by default. It shows the hologram while held when **Trigger** is Key Held.
- **Toggle Peeking** has no default key. It turns the hologram on and off, with a message in chat.

**Trigger** (client config) sets when the hologram appears: Always, Sneaking, or Key Held. It starts on Always. **Hide While Sprinting** is on by default.

## Position

`/holoinventorymodern offset` sets where the hologram sits. Every player can use it, and the choice is saved to the client config.

- `center`: in the middle of the block.
- `top`: at the top of the block.
- `above`: floating above the block. This is the default.
- `custom <x> <y> <z>`: above the block and moved by those distances in blocks. Each value runs from -16 to 16. Negative `x` moves it left, negative `y` down and negative `z` towards you.

For multiblocks and blocks that look larger than one block, add a per-block override with **Hologram Position Overrides** in the client config (see [Settings](/holo-inventory-modern/settings/)).

## Size

`/holoinventorymodern size <size>` scales the hologram from 0.25 to 3, where 1 is the default. Every player can use it, and the choice is saved to the client config.
