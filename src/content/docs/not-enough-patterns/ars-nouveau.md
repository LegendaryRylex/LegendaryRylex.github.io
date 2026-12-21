---
title: Ars Nouveau
description: Pattern-driven Enchanting Apparatus and Imbuement Chamber, the Arcane Enchanting Matrix, the Arcane Lectern and the Ritual Conductor.
sidebar:
  order: 10
---

:::note[Only on Minecraft 1.21.1]
Ars Nouveau is not on 26.1.2.
:::

![Enchanting Apparatus with Ars Nouveau](/media/not-enough-patterns/magic-ars_nouveau-01-enchanting-apparatus.webp)

NEP drives the pedestal machines as ME autocrafting steps, folds both into one Matrix, opens the network to Ars Nouveau's own item pathways and keeps a Ritual Brazier running without a player. The Ars Nouveau Encoding Module covers the patterns.

Nothing here supplies Source. The real machines draw it as Ars Nouveau intends, from Source Jars within their own reach, so a working setup still needs Source production next to it. The Arcane Enchanting Matrix keeps a store of its own.

## Enchanting Apparatus

An Enchanting Apparatus takes a reagent plus one item on each Arcane Pedestal. The Provider hands the whole craft over in one push.

- Build the apparatus and pedestals as Ars Nouveau wants, with its Arcane Core directly behind it. An apparatus with no core, or a core turned the wrong way, runs nothing.
- Put a Pattern Provider against any face of the apparatus and fill it with Apparatus Patterns. A Provider against the Arcane Core also drives the apparatus it belongs to, which leaves the apparatus free for pedestals and decoration.
- Add an Import Card, since the apparatus leaves its result in its own slot.
- Keep Source Jars within ten blocks. A push is refused when there is not enough Source for the recipe.
- Recipes that keep an ingredient are refused: anything on the `apparatus_not_consumed` tag, or with a crafting remainder. Those recipes stay manual.

Prestidigitation and Spell write can't be encoded, because their result depends on what you put in.

**Enchantments** take exactly the book the pattern names: a plain Book for the first level, and the book one level below for each level after. Encode one pattern per level and AE2 chains them. A book carrying other enchantments never matches. **Armour upgrades** take any piece of that armour at the tier below, and the upgraded piece comes back with its threads, enchantments and name. Encode these for the reagent JEI shows when you press **+**.

## Imbuement Chamber

An Imbuement Chamber holds one item and draws Source into it over time. Most recipes are that item alone, and the rest also need an item on each Arcane Pedestal touching the chamber. Those pedestal items are never used up.

- Put a Pattern Provider against any face of the chamber and fill it with Imbuement Patterns. Encode the reagent alone: a pattern that lists the pedestal items is refused, since they would leave the network for good.
- Add an Import Card. The result sits in the input slot, and nothing more can be pushed until it is taken out.
- Keep Source Jars within two blocks of the chamber.
- Place Arcane Pedestals touching the chamber and put the recipe's items on them yourself. They stay there for every craft, so one chamber serves the recipes that share its pedestal items.

Several addons register imbuement recipes that read their result off the item that went in, such as charging a charm or writing a spell onto a scroll. Those have no fixed output, so they stay manual. Addon recipes registered as plain imbuement recipes work with no extra support.

A push is refused when the chamber already holds an item, when the pedestals do not hold exactly this recipe's items, or when there is not enough Source nearby.

## Arcane Enchanting Matrix

One block that replaces the Enchanting Apparatus with its ring of pedestals and the Imbuement Chamber with its pedestals, paying for each craft from its own Source store. It runs Apparatus and Imbuement Patterns, or plain Processing Patterns of either, including enchantments and armour upgrades one pattern per level.

- **Source.** The Matrix holds up to 100,000 Source, shown in a gauge on the right of its screen, and a craft pays its full Source cost when it starts. Link Source Relays into it with a Dominion Wand. Source Jars within 10 blocks (`sourceJarRange`) are drawn from on their own. With Ars Énergistique installed, it draws Source stored in its ME network once the jars run dry (`meNetworkSource`). It only draws what its queued crafts still need, so a shared jar stays useful to other Ars machines.
- **Borrowed catalysts.** For an imbuement job the Matrix borrows one set of pedestal items from the ME network and shows them on the **Catalysts** shelf. That set serves every craft of the recipe and goes back to the network when no job has crafts of it left. With **Auto-Request Recipes** on, a missing pedestal item is crafted for you. The shelf holds two sets at once, and a third recipe waits until one comes back.
- **Cores.** The Ars Nouveau Core sets how fast it crafts and how much Source a craft costs. An Apparatus craft takes 210 ticks and an imbuement 100 ticks with no Core, and each Core tier multiplies both down. Higher tiers also take Source off every craft.
- It takes up 15 channels by default.
- **Crafting by hand.** Imbuement pedestal items come from the network or the input slots, never from your inventory, and Enchantments and Armour Upgrades are pattern only.

## Arcane Lectern

A Storage Lectern presents its linked chests to Ars Nouveau as one inventory. The Arcane Lectern presents an ME network the same way, so anything that reads a neighbouring inventory can read the network instead.

- Wire it into an ME network. It needs channels and power like any machine.
- Place it within `scribesTableRange` blocks (default 8) of a Scribes Table. Set a glyph recipe on the table as usual, and the Lectern sends the reagents the table is missing, all at once, and nothing between crafts.
- It is a read-only window. It exposes an ordinary inventory, which Scribes Tables, Wixie Cauldrons, Starbuncles, Amethyst Golems and Item Detectors all read, and addon machines built on those get it too.
- A Starbuncle in reach will haul network contents to wherever it was told to put things, so place the Lectern where you mean it to be read.
- `maximumItemTypes` (default 1,024) caps how many item types it offers, and a lower cap is cheaper on a very large network.

## Ritual Conductor

Almost every ritual is a world effect with no result for a pattern to name. The Conductor keeps a Ritual Brazier supplied and lit.

Wire it into an ME network and place it within four blocks (`brazierRange`) of a Ritual Brazier. Right-click it to open its screen, where everything is configured:

- The list on the left holds every ritual registered on the server, addon rituals included. Click one to conduct it and click again to stop. Hovering a row gives its description and its Source cost per run.
- **Repeat** sets how long the Conductor waits after a ritual ends before starting the next. Left-click the arrows to step by five seconds, right-click to step by a minute.
- **Weather** and **Time** hold the next run back until the world agrees (clear, rain, thunder, day, night). A running ritual is never interrupted.
- **Output** decides whether the Conductor collects what the ritual leaves behind.
- The twelve augment slots are ghost slots. Click one with an item to feed that item on every run, and click it empty-handed to clear it. Two slots with the same item feed two of them.

Once a second, the Conductor checks its Brazier. If the Brazier is empty and conditions are met, it draws one matching tablet from the network and sets the ritual. If the ritual is set and unlit, it feeds each augment in turn and lights it once the ritual will start. While running, it waits.

## Settings

The Ars Nouveau settings are in `config/notenoughpatterns/nep-ars_nouveau.toml`, with the master switch `allow_ars_nouveau_module`. Modules `enchantingApparatus` and `imbuementChamber` cover the real machines. Sections: `[arcaneLectern]` (`enabled`, `maximumItemTypes`, `idleMeNetworkDrain`, `scribesTableRange`), `[ritualConductor]` (`enabled`, `brazierRange`, `interval` of 20, `collectionRadius` of 4, `idleMeNetworkDrain`) and `[arcaneEnchantingMatrix]` (`enabled`, `craftTimePercent`, `enchantingApparatus`, `imbuementChamber`, `autoRequest`, `apparatusCraftTicks`, `imbuementCraftTicks`, `sourceJarRange`, `meNetworkSource`, `meNetworkDrain`, `idleMeNetworkDrain`, `meNetworkChannels`).
