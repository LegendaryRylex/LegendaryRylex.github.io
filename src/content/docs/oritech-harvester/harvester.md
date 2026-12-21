---
title: The Laser Harvester
description: The three tiers, crafting, power, the screen and how the Harvester cuts.
sidebar:
  order: 2
---

## Tiers

Put a block in a target slot and the Harvester cuts it again and again without using it up. Each laser has its own target slot, soil slot and four outputs.

| Tier | Lasers | Machine Core slot |
| --- | --- | --- |
| Basic Laser Harvester | 1 | No |
| Advanced Laser Harvester | 2 | Yes |
| Ultimate Laser Harvester | 4 | Yes |

By default each laser cuts its block every 20 seconds. Addons shorten that time.

![Laser Harvester tiers](/media/oritech-harvester/01-hero-tiers.webp)

## Crafting

All three are shaped recipes in a crafting table. `E`, `L`, `M`, `P`, `S`, `U` and `H` stand for the items listed under each grid.

**Basic Laser Harvester**

```
I L I
P M P
P P P
```

- `I`: Electrum Ingot (any `c:ingots/electrum` item)
- `L`: Enderic Laser
- `M`: Motor
- `P`: Iron Reinforced Plating

**Advanced Laser Harvester**

```
E L E
P U P
P P P
```

- `E`: Enderic Lens
- `L`: Enderic Laser
- `U`: Processing Unit
- `P`: Copper Reinforced Plating

**Ultimate Laser Harvester**

```
S L S
C H C
C C C
```

- `S`: Superconductor
- `L`: Enderic Laser
- `H`: Advanced Laser Harvester
- `C`: Carbon Plating Block

## Power

Give the Harvester FE on any face. The red bar on the left of its screen is the energy buffer. Each laser draws energy per tick while it cuts, and a block costs the same energy as it would on the Enderic Laser, more for harder blocks. A laser pauses when the buffer cannot pay its share of the cut.

The energy numbers follow Oritech's own setting unless the Harvester's config overrides them (see [Settings](/oritech-harvester/settings/)).

## The screen

![Ultimate Laser Harvester screen](/media/oritech-harvester/02-gui-ultimate.webp)

![Basic Laser Harvester screen](/media/oritech-harvester/03-gui-basic.webp)

Each laser has its own row of slots.

- **Target** is the block to cut. It holds one block and is never used up.
- **Soil** is the block a slotted crop or sapling grows on, or whatever a harvesting recipe asks for. Dirt counts as farmland.
- **Main output** takes the target's main drop.
- **Extra output** slots take extra drops such as seeds, saplings or sticks, in the order they drop.

The **Machine Core** slot on the Advanced and Ultimate lets more Addon Extenders join the chain. Without a core, extenders reach a fixed number of layers, which the slot's tooltip shows. The Details panel beside the screen lists the connected addons, extender layers and added buffer. The **Guide** button opens the Harvester's page in the in-game guide.

Each laser's arrow fills as it cuts. Hover it for the reason when it stops:

- **No energy**: the buffer cannot pay for the cut.
- **Output full**: the laser holds the finished cut until all drops fit.
- **Needs a Crop Filter**: a crop is in a target slot and no Crop Filter Addon is connected.
- **Needs soil**: the soil slot is empty or holds a block the crop does not grow on.

## Automation

Hoppers and pipes pull from the outputs. Items inserted by a hopper or pipe fill the target slots one block to each free slot, so a single item type keeps every laser busy.

Blocks with a block entity, such as chests and machines, are refused as targets.

## How it cuts

- Without an addon, a block drops what it drops when broken by hand.
- A matching Oritech laser recipe replaces the drops with its result. An Amethyst Cluster gives Fluxite.
- A budding block is cut as the cluster it grows. Budding Amethyst cuts as an Amethyst Cluster. Budding blocks from GeOre and Applied Energistics 2 work the same way when those mods are installed.
- Each different item a block drops takes the next output, in the order it drops. A fifth different item is lost.
- A block is cut only when every drop fits in that laser's own outputs. The drops fill that laser's outputs first, then any other output with room.

The machine shows each target floating over a pedestal, with a small laser aimed at it while it cuts. The pedestal lenses glow teal while cutting and red when stalled.
