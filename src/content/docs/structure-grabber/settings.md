---
title: Settings
description: Output folder, entities, air and the size limit.
sidebar:
  order: 3
---

The options are in `config/structuregrabber-client.toml`, and in the mod's config screen under Output and Capture.

![Capture settings](/media/structure-grabber/04-config-capture.webp)

## Output

- **Directory** (`output.directory`): Folder the files are written to, relative to the game directory. Default `structuregrabber`. It cannot be blank, and an absolute path works too.

## Capture

- **Include Entities** (`capture.include_entities`): Saves the entities standing in the region alongside its blocks. Default off.
- **Ignore Air** (`capture.ignore_air`): Leaves air out of the saved structure, so placing it does not clear what is already there. Structure voids are saved as ordinary blocks while this is on. Default off.
- **Maximum Blocks** (`capture.max_blocks`): Largest region a grab may cover, counted in blocks. Default 262144, range 1 to 16777216.
