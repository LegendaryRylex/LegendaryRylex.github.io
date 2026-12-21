---
title: Malum
description: Automate the Spirit Altar, Spirit Crucible and Runic Workbench, or run all three in the Focused Spirit Matrix.
sidebar:
  order: 9
---

:::note[Only on Minecraft 1.21.1]
Malum is not on 26.1.2.
:::

![Spirit Infusion with Malum](/media/not-enough-patterns/magic-malum-01-spirit-altar.webp)

NEP runs spirit infusion, spirit focusing and runeworking as ME autocrafting steps, on the real Spirit Altar, Spirit Crucible and Runic Workbench with their own spirits, pedestals, augments and accelerators, or on a Matrix that stands in for all three. The Malum Encoding Module covers all of them. None of the real machines needs an Import Card, because each hands the finished item straight back to the Provider that ordered it and only drops it on the floor when nothing around it will take it.

Malum keeps its void tier hidden until you uncover the Secrets of the Void. A recipe hidden that way is absent rather than locked. Any NEP item whose every recipe is hidden carries a tooltip line saying so, and the line goes once the revelation is uncovered.

## Spirit Altar

Put a Pattern Provider against any face of the altar and fill it with Spirit Infusion Patterns. The Provider hands over the whole craft in one push: the item goes into the altar, the recipe's spirits into its spirit slots and one extra ingredient onto each free pedestal. The altar starts itself, so no redstone pulse or right-click is needed.

- Recipes with extra ingredients need one free pedestal or stand per extra ingredient, within the altar's range of four blocks out and three up or down.
- The infusion runs at Malum's own pace, about fifteen seconds, cut by every Spirit Altar accelerator around it. It runs one craft at a time, so queued jobs arrive one after another. Use the Matrix for volume.
- Encode with **+** on a spirit infusion recipe. A plain Processing Pattern works when its inputs and output match exactly one recipe. Where two fit, NEP refuses rather than guessing.
- Recipes that carry the ingredient's own data over to the result only encode for a plain ingredient with no data of its own.

A push is refused and retried later when the altar already holds an item or spirits, when there are not enough free pedestals in range, or when the altar settled on a different recipe because two fit what was pushed.

## Spirit Crucible

Put the impetus for the node you want in the crucible by hand, then put a Pattern Provider against the crucible core, the block the multiblock is named for, and fill it with Spirit Focusing Patterns.

Focusing has no item input. The impetus in the crucible picks the recipe and a craft cracks it rather than consuming it, so a pattern's whole cost is spirits. One crucible focuses one node, and a crucible holding an Iron Impetus takes iron patterns only. Every augment, catalyzer and tuning fork you built around it applies as it does for a player, and fortune bonuses go back to the Provider with the node.

Encode with **+** on a spirit focusing recipe. A plain Processing Pattern works too, since the output alone names the recipe.

## Runic Workbench

A Runic Workbench takes the blank from the bench and the second ingredient from whatever you are holding when you click it. A Provider supplies both from the network.

- Put a Provider against any face of the workbench and fill it with Runeworking Patterns. Nothing goes on the bench by hand.
- The bench must be clear. A blank left on it blocks the Provider, because the pattern brings its own.
- Encode with **+** on a runeworking recipe.

## Focused Spirit Matrix

One block that channels spirits into anything Malum takes them for, with no altar, crucible or pedestals. It runs Spirit Infusion, Spirit Focusing and Runeworking Patterns, which are the same patterns the real machines take. It takes no FE, since infusion costs time, and its only running cost is the ME network drain.

The screen lays the split out left to right: the input buffer for the item and extra ingredients, the Core and Module column in the middle, and the spirit bank on the right.

### Spirit bank

The nine slots are one per spirit, always in the same place with Umbral in the middle. A slot takes its own spirit and nothing else.

- The bank is network storage. What it holds shows in your terminal and counts toward a craft.
- Spirits a queued craft owes stop counting the moment a pattern lands, so queueing can't spend the same shard twice.
- **Restock Spirits** keeps all nine slots topped up from the network, crafting a spirit where a pattern exists. The Matrix never restocks from its own bank. With it off, the bank is yours to fill.
- A spirit added by another mod has no slot, so it goes through the input buffer as an ordinary ingredient.

### Cores

A bare Matrix infuses in 90 ticks. Each Malum Core tier multiplies that time down, and the top tier runs an infusion in about 5 ticks. The same multiplier applies to runeworking and to focusing, where it scales the recipe's own time.

### Focusing in the Matrix

Focusing takes the recipe's spirits from the bank, with nothing in the input buffer. The Matrix Impetus slot picks the node. A Matrix Impetus carries double the durability of Malum's own impetuses, set by `Impetus Durability`, and changing that setting changes every impetus already made.

Higher Core tiers add three effects, with chances that rise by tier and none without a Core:

| Effect | What it does |
|---|---|
| Restoration | Chance a craft mends a hundredth of the impetus' durability |
| Chain focusing | Chance the next focusing craft starts all but finished, capped at 99% |
| Fortune | Chance the craft yields a second copy of its output |

Bonus output returns to the network. A chained craft still pays its own ingredients and durability and only skips the waiting.

Each focusing craft cracks the impetus as a real crucible would. Turn off `Consume Impetus Durability` and the impetus never wears, which leaves restoration nothing to mend. The craft that spends the last durability still finishes and leaves a Fractured Matrix Impetus in the slot. The Matrix refuses focusing work from then on. Take the fractured impetus to a Repair Pylon, where spirit repair makes it whole again as a new Matrix Impetus at the current `Impetus Durability`.

Two switches limit what a Matrix does: `Spirit Focusing Enabled` closes the impetus slot and refuses focusing patterns, and `Spirit Infusion Enabled` refuses infusion patterns. Neither affects the real altar or crucible.

### Crafting by hand

Hold a recipe's transfer button as described in [Matrices](/not-enough-patterns/matrices/). Spirits come out of your inventory and land in the bank, and the bank's own stock is not spent on a hand-started craft. Focusing by hand still cracks the Matrix's own impetus, so the impetus slot has to hold a whole one. A hand-started craft and a pattern for the same result can't queue together. Infusions that keep an item's data take the matching item out of your hand, so hold the tool you mean to infuse.

If nothing happens, check that the Matrix is on a powered ME network and has its channels (an ME Controller and a dense cable above 8 channels).

## Pure Spirit and Radiant Spirit

NEP adds two spirit types beyond Malum's eight. They stack in a Spirit Jar, feed a Spirit Altar or a Focused Spirit Matrix and can be requested by a pattern.

- **Pure Spirit.** What is left when something dies with nothing owed. It can't be infused or focused, only reaped: harvest the soul of a boss and one comes loose about one time in twenty. The entities that can drop one are in the `nep:pure_spirit_sources` entity tag, and the chance is the `Pure Spirit Drop Chance` setting in the Malum config section. A Pure Spirit dropped down a Weeping Well comes back as an Umbral Spirit.
- **Radiant Spirit.** Holds all eight arcana at once. Binding one takes a Stellar Mechanism, an Impurity Stabilizer, four Paracausal Flames, a heavy pour of all eight spirits and Pure Spirits. It is the last ingredient in a Matrix Catalyzer, where a Focused Spirit Matrix picks up chain focusing and its fortune roll.

## Rites

Carve a totem pole with a Pure Spirit like any other spirit shard and light the base as usual. Two rites read it.

| Rite | Totem | Spirits | Effect |
|---|---|---|---|
| Preservation | Runewood | Eldritch, Arcane, Sacred, Sacred, Pure | Every Focused Spirit Matrix and Spirit Crucible within eight blocks spends no impetus durability while the rite burns |
| Reaping | Soulwood | Eldritch, Arcane, Wicked, Wicked, Pure | Every second it sweeps eight blocks for monsters at or below a quarter of their health, sends a spark that strikes a fatal blow, and draws loose spirits into the nearest ME network with room |

Preservation holds wear off and does not mend an impetus that is already part worn. The sparks of the Rite of Reaping can be turned off in the config, and the blow then lands the moment the sweep finds the monster.

## Settings

The Malum settings are in `config/notenoughpatterns/nep-malum.toml`, with the master switch `allow_malum_module`. The three real-machine modules are `spiritInfusion`, `spiritFocusing` and `runeworking`. `pureSpiritDropChance` is a percentage (default 5, range 0 to 100). Under `riteOfReaping` are `reapingRiteKillRange` (8), `executionThresholdPercent` (25), `networkRange` (8), `sweepTicks` (20) and `sparks` (true).

The `[focusedSpiritMatrix]` section holds `enabled`, `craftTimePercent` (100), `spiritInfusion`, `runeworking`, `autoRequest`, `craftTicks` (90), `meNetworkDrain` (500), `idleMeNetworkDrain` (10), `meNetworkChannels` (15) and `spiritStock` (64, range 1 to 1024). Its `focusing` subsection holds `enabled`, `impetusDurability` (1,600) and `consumeImpetusDurability` (true).
