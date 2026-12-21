---
title: Settings
description: Every client and server config option with its default and range.
sidebar:
  order: 4
---

Everything is in the in-game config screen. The files are `config/holoinventorymodern-client.toml` and `config/holoinventorymodern-server.toml`. The server file is per world, in the world's `serverconfig` folder.

## Client

- **Trigger** (`trigger`): Always, Sneaking or Key Held. Default Always.
- **Hide While Sprinting** (`hideWhileSprinting`): default on.
- **Show Container Name** (`showName`): default on.
- **Container Name Colour** (`nameColor`): any chat colour. Default Aqua.
- **Show Stack Sizes** (`showCounts`): default on.
- **Peek Into Entities** (`showEntities`): default on.
- **Size** (`size`): 0.25 to 3, default 1.
- **Background Opacity** (`backgroundOpacity`): 0 to 1, default 0.35. 0 removes the panel.
- **Hologram Position** (`anchor`): Center, Top, Above or Custom. Default Above.
- **Custom Offset Left/Right**, **Custom Offset Up/Down** and **Custom Offset Forward/Back** (`customOffsetX`, `customOffsetY`, `customOffsetZ`): -16 to 16, default 0. They apply while the position is Custom.
- **Hologram Position Overrides** (`anchorOffsets`): a list of entries in the form `<block id>=<x>,<y>,<z>`, in blocks, such as `minecraft:chest=0,1,0`. The offset is added to wherever the hologram position puts it. Empty by default.

## Server

- **Maximum Stacks** (`maximumStacks`): 1 to 512, default 45.
- **Maximum Range** (`maximumRange`): 1 to 64 blocks, default 12.
- **Show Loot Containers** (`showLootContainers`): default off.
- **Blacklisted Blocks** (`blacklist`): block ids, default `nep:arcane_lectern`.
- **Single Slot Whitelist** (`whitelist`): block ids, empty by default.
