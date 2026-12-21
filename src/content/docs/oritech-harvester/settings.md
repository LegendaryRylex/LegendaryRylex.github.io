---
title: Settings and optional mods
description: Server and client config options and the mods that add to the Harvester.
sidebar:
  order: 5
---

The server config is `oritech_harvester-server.toml` and the client config is `oritech_harvester-client.toml`. Both are open from the mod list in game.

## Tier energy

Each tier has its own section with the same four options: **Basic Laser Harvester**, **Advanced Laser Harvester** and **Ultimate Laser Harvester** (`basic_laser_harvester`, `advanced_laser_harvester`, `ultimate_laser_harvester`). The default for every value is -1, which uses the Enderic Laser's setting of the same name in Oritech.

- **Energy Per Tick** (`energy_per_tick`): energy each cutting laser draws per tick, before Speed Addons. -1 or more.
- **Energy Capacity** (`energy_capacity`): the energy buffer, before Capacitor Addons. -1 or more.
- **Max Energy Insertion** (`max_energy_insertion`): energy accepted per tick, before Acceptor Addons. -1 or more.
- **Block Break Energy** (`block_break_energy_base`): energy to cut a block of hardness 1, before Efficiency Addons. Harder blocks scale by the hardness exponent. -1 or more.

## Cutting

Section `cutting` in the server config.

- **Hardness Exponent** (`hardness_exponent`): -1 to 10, default -1. -1 uses Oritech's own setting.
- **Fast Breaking Divisor** (`fast_breaking_divisor`): 1 to 1024, default 8. Blocks tagged `oritech:laser_fast_breaking` cost this many times less energy.
- **Harvest Time (Seconds)** (`harvest_seconds`): 0 to 3600, default 20. 0 cuts as fast as the energy allows.
- **Laser Recipes** (`laser_recipes`): default on. Off gives the block's normal drops.
- **Cut Budding Blocks As Clusters** (`budding_as_cluster`): default on.
- **Crops Need A Crop Filter** (`crops_need_crop_filter`): default on.
- **Crop Growth Time (Seconds)** (`crop_growth_seconds`): 0 to 3600, default 60. 0 cuts a crop every tick.
- **Blocked Targets** (`blocked_targets`): block ids or `#block` tags the target slots refuse. Empty by default.

## Addons

Section `addons` in the server config.

- **Addon Stacking** (`stacking`): how Speed and Efficiency Addons combine. The default, `ORITECH`, follows Oritech's `additiveAddons` setting.
- **Max Yield** (`max_yield`): 0 to 6, default 3. The most Yield Addons that count, each acting as one level of Fortune.
- **Blocked Addons** (`blocked_addons`): item ids or `#item` tags the Harvester never connects to. Empty by default.

## Rendering

Section `render` in the client config. All three default to on.

- **Show Beams** (`show_beams`): draw the beam from each emitter while its laser is cutting.
- **Show Target Blocks** (`show_targets`): draw each laser's block floating over its pedestal.
- **Animate Target Blocks** (`animate_targets`): spin and bob the floating blocks.

## Optional mods

Oritech and GuideMe are required.

- **Oritech Things**: its tiered addons connect to the Harvester.
- **JEI**: categories for Laser Harvesting (harvesting recipes), Laser Crop Harvesting (crops without a recipe, with their soils and sample drops) and Budding Blocks. The Harvester is also listed on Oritech's laser recipes.
- **GeOre** and **Applied Energistics 2**: their budding blocks cut as clusters.
