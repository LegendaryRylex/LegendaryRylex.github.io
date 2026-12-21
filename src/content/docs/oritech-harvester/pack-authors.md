---
title: For pack authors
description: Harvesting recipes, budding recipes, soil multipliers and block tags.
sidebar:
  order: 4
---

## Harvesting recipes

`oritech_harvester:harvesting` recipes set exactly what a target gives. The vanilla saplings are set up this way.

A recipe takes a `target`, an optional `soil` and a list of `outputs`. Each output has:

- `result`: an item id with an optional `count`.
- `chance`: from 0 to 1. Omitted means always.
- `silk_touch`: `true` limits the output to cuts with a Silk Touch addon, `false` to cuts without one.

The outputs that apply fill the laser's four output slots in the order they are listed, at most four at a time. An output that misses its chance leaves its slot empty for that cut. A recipe that names a soil applies only while that soil is in the laser's Soil slot, and a crop with a matching recipe needs no other soil. Yield addons add to the first output.

```json
{
  "type": "oritech_harvester:harvesting",
  "target": { "item": "minecraft:oak_sapling" },
  "soil": [ { "tag": "minecraft:dirt" }, { "item": "minecraft:farmland" } ],
  "outputs": [
    { "result": { "id": "minecraft:oak_log", "count": 6 } },
    { "result": { "id": "minecraft:oak_sapling" }, "chance": 0.5 },
    { "result": { "id": "minecraft:stick", "count": 2 }, "chance": 0.5 },
    { "result": { "id": "minecraft:apple" }, "chance": 0.1, "silk_touch": false },
    { "result": { "id": "minecraft:oak_leaves", "count": 4 }, "silk_touch": true }
  ]
}
```

## Budding recipes

`oritech_harvester:budding` recipes name the budding blocks and the cluster they cut as.

```json
{
  "type": "oritech_harvester:budding",
  "budding": { "item": "minecraft:budding_amethyst" },
  "cluster": "minecraft:amethyst_cluster"
}
```

`budding` takes one ingredient or a list. The mod ships recipes for Budding Amethyst, the Applied Energistics 2 budding quartz blocks and the budding blocks of GeOre. The GeOre and Applied Energistics 2 recipes load only when those mods are installed. **Cut Budding Blocks As Clusters** in the server config turns the rule off.

## Soil multipliers

The `oritech_harvester:soil_multipliers` block data map sets how fast crops grow on each soil, by block or `#tag`. A value of 2 grows twice as fast. The default file:

```json
{
  "values": {
    "minecraft:dirt": { "multiplier": 0.5 },
    "#minecraft:sand": { "multiplier": 0.5 }
  }
}
```

## Tags

- `oritech_harvester:farmland_substitutes`: blocks that count as farmland in the Soil slot. It holds `minecraft:dirt` by default.

## Blocking targets and addons

**Blocked Targets** and **Blocked Addons** in the server config refuse blocks and addons by id or tag (see [Settings](/oritech-harvester/settings/)).
