---
title: Grabbing a region
description: The commands, the saved files and what a grab captures.
sidebar:
  order: 2
---

## Grab in one command

```
/structuregrabber <from> <to> [name]
```

`from` and `to` are the two corners. They take the coordinates `/fill` takes, absolute or `~` relative. `name` is optional and is a single word.

![The grab command](/media/structure-grabber/02-command-typed.webp)

Chat reports the size, the files written and how many blocks and entities were saved. The file names are links that open the files.

![Grab result in chat](/media/structure-grabber/03-grab-success.webp)

## Set corners one at a time

Use these while you walk a build.

- `/structuregrabber pos1 [pos]` sets the first corner. Without `pos` it uses your position.
- `/structuregrabber pos2 [pos]` sets the second corner. Without `pos` it uses your position.
- `/structuregrabber grab [name]` grabs the region between the two corners.
- `/structuregrabber clear` clears the selection.

Once both corners are set, chat shows the size of the selection. The selection belongs to the dimension you set it in, and `grab` refuses to run from another one.

## Where files are saved

Files go to the `structuregrabber` folder in the game directory, or the folder set in the config. Without a name, the file is called `grab_` followed by the date and time, such as `grab_2026-12-21_14.30.05`.

Names are lowercased, and anything other than letters, digits, `.`, `_` and `-` becomes `_`. A name that is already taken gets `_1`, `_2` and so on after it.

The file is a plain structure template. Drop it into a datapack under `data/<namespace>/structure/`, or load it in a structure block.

The `.snbt` file also carries a `count` field listing how many of each block the structure holds.

:::note[Only on Minecraft 1.21.1]
Each grab also writes a binary `.nbt` file next to the `.snbt`, ready for structure blocks and datapacks. The `.snbt` carries a `materials` field too, which counts the blocks stored inside block data, such as the camo blocks in copycats and framed blocks.
:::

## What a grab captures

- Blocks, including air. Turn on Ignore Air to leave air out.
- Block entities with their data.
- Entities, only when Include Entities is on.
- Structure voids are skipped, unless Ignore Air is on.

## Single player and servers

In single player the grab reads the world the game is running. Block entities are complete, and chunks outside your render distance load on demand.

On a server the grab uses only what your client was sent. Block entity contents your client never received, such as chest inventories, are missing, and chat warns you of that. The grab also refuses a region whose chunks are not loaded on your client.

## Limits

A grab fails when:

- The region reaches outside the world's height range.
- The region has more blocks than Maximum Blocks.
- You are not in a world.
