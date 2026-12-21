---
title: Crops, saplings and addons
description: The Crop Filter, soils and the Oritech addons that connect underneath the Harvester.
sidebar:
  order: 3
---

## Crops and saplings

With a Crop Filter Addon connected, the target slots also take crops, cactus, sugar cane, saplings and seeds. Each is cut as if it were fully grown. Wheat seeds give wheat with seeds in the next output. A potato gives potatoes and now and then a poisonous potato. Melon and pumpkin seeds are cut for the fruit their stem grows.

Saplings grow into their whole tree on every cut. A vanilla sapling gives its logs, and by chance a sapling and sticks, with an apple now and then from oak and dark oak. With a Silk Touch addon the apple's place goes to the tree's leaves.

A crop or sapling is cut once a minute by default (**Crop Growth Time (Seconds)**). Its laser draws only one tick's worth of energy over that time. The machine shows each crop growing on top of its laser, and each sapling growing into its tree.

Without a Crop Filter, crops are refused. **Crops Need A Crop Filter** in the server config can turn that rule off.

## Soil

A crop or sapling needs a block it grows on in its laser's Soil slot.

- Soul sand for nether wart.
- Sand for cactus.
- Dirt or sand for sugar cane.
- Grass or dirt for a sapling.
- Farmland for wheat.

Farmland never drops as an item, so dirt counts as farmland. Packs can add more blocks to the `oritech_harvester:farmland_substitutes` block tag.

Dirt and sand grow everything at half speed, so a crop on them takes twice as long. Every other soil grows at full speed. Hover a laser's arrow to see its soil's speed. Packs change these speeds with a data map (see [For pack authors](/oritech-harvester/pack-authors/)).

Crops from other mods work the same way when they grow like vanilla crops.

## Addons

Oritech's machine addons connect underneath the Harvester only. An addon has to hang from the Harvester's bottom face, so one standing on the block below does not connect. Addon Extenders carry the chain further, and addons connect to them as on any Oritech machine. Addons combine as they do on the Enderic Laser. The tiered addons from Oritech Things work too.

- **Speed** and **Ultimate** addons shorten every cut, and each laser draws more per tick.
- **Efficiency** addons make every block cheaper.
- **Capacitor** and **Acceptor** addons enlarge the buffer and how fast it fills.
- **Yield** adds a level of Fortune, up to three by default, and one more of a laser recipe's result per block.
- **Silk Touch** drops the block itself, and wins over Yield.
- **Crop Filter** lets crops into the target slots.

Quarry, Hunter, Fluid, Inventory Proxy, Steam Boiler and control addons do not connect, since a block in a slot has no area to quarry, no mobs to hunt and no tank or inventory to share. The control addon is the Control Unit Addon.

A Machine Core in the Core slot of the Advanced and Ultimate lets more extenders join the chain, and a better core allows more. The Basic has no Core slot and takes a single extender.
