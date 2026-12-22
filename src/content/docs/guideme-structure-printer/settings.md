---
title: Settings and servers
description: Every setting, the block tags, strict mode and the command.
sidebar:
  order: 3
---

## Settings

All settings are in the server config, `gmstructureprinter-server.toml`, and in the config screen.

<details>
<summary>All settings</summary>

| Setting | Default | What it does |
|---|---|---|
| Handheld Structure Printer: Enabled | on | Turns the handheld printer on or off |
| Handheld Structure Printer: Max Blocks | 512 | Most blocks in one print |
| Handheld Structure Printer: Max Side Length | 16 | Longest side a structure can have |
| Handheld Structure Printer: Range (Blocks) | 32 | Distance from you |
| Structure Printer: Enabled | on | Turns the block on or off. Running jobs wait |
| Structure Printer: Max Blocks | 32768 | Most blocks in one job |
| Structure Printer: Max Side Length | 48 | Longest side a structure can have |
| Structure Printer: Range (Blocks) | 64 | Distance from the printer |
| Structure Printer: Blocks Per Tick | 4 | Printing speed |
| Allow Place, Allow Replace, Allow Overwrite | on | Turns each mode on or off |
| Substitutes: Enabled | on | Lets players pay with similar blocks |
| Substitute Tags | 19 tags | Items in the same tag can stand in for each other |
| Strict Mode: Enabled | off | Prints only structures the server knows |
| Allowed Structures | empty | Structure ids allowed in strict mode. Empty allows all of them |
| Denied Structures | empty | Structure ids refused in strict mode |

</details>

## For servers and packs

The server never trusts the player's game for a print. It checks the structure's size, the cost, the distance and the build permission for every block, so claims and spawn protection apply. A block that a claim refuses isn't charged.

### Block tags

- `gmstructureprinter:protected`: blocks no mode removes. A print is refused if one is in the way.
- `gmstructureprinter:never_print`: blocks that are never printed, such as spawners and bedrock.

### Strict mode

Strict mode only prints structures that match a file on the server. It reads the structure files in every mod's guide, and any you add in a data pack under `data/<namespace>/gmstructureprinter/structures`.

- A guide that comes from a resource pack isn't on the server. Copy its structure files into a data pack.
- A scene has to match one structure file. Scenes put together from single blocks or from several files are refused.
- The allowed and denied lists take ids. End an id with `*` to match everything that starts with it, such as `ae2:*`. Denied wins over allowed.

### Command

`/gmstructureprinter print <structure> <position> [place|replace|overwrite]` prints any structure file the server can load, such as a village house. It follows the Handheld Structure Printer's limits and takes the blocks from your inventory, but it skips the questions about contents and unprintable blocks. It needs operator permission.
