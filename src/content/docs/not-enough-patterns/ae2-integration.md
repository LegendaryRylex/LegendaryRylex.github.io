---
title: AE2 add-ons and other mods
description: The pattern providers, terminals, recipe viewers and other mods NEP works with.
sidebar:
  order: 12
---

Everything here is optional. NEP only needs Applied Energistics 2.

## Pattern providers

The Import Card slots into AE2's own Pattern Provider, in block and cable form, and into these providers from other mods:

- Advanced AE: Advanced Pattern Provider and Small Advanced Pattern Provider.
- ExtendedAE: Extended Pattern Provider.
- Expanded AE: Expanded Pattern Provider.
- MEGA Cells: MEGA Pattern Provider.
- Applied Create: Andesite and Brass Pattern Providers.
- AE2 Draconic Fusion Autocrafter: ME Draconic Pattern Provider.

:::note[Only on Minecraft 1.21.1]
Expanded AE, MEGA Cells, Applied Create and the AE2 Draconic Fusion Autocrafter support is 1.21.1 only. Advanced AE and ExtendedAE are on both versions.
:::

The ME Draconic Pattern Provider hands its jobs to a Fusion Crafting Core rather than an adjacent machine, so the card has nothing to collect from it. For fusion crafting that returns its own results, use the [Injector Fusion Matrix](/not-enough-patterns/integrations/draconic-evolution/) instead. A Fusion Crafting Pattern inside such a provider is also out of NEP's hands.

ExtendedAE's pattern view hotkey opens NEP pattern types.

## Terminals

- **AE2WTLib.** Wireless terminals encode NEP patterns, and a wireless terminal counts as part of the network it is linked to for the [Pattern Decoder](/not-enough-patterns/getting-started/). Both versions.
- **AE2 Lightning Tech.** The Tianshu Pattern Encoding Terminal, its wireless form included, encodes NEP pattern types as AE2's own terminal does. 1.21.1 only.
- **AE2 Thunderbolt.** NEP supports its channel and network calculations. Both versions. On 1.21.1, Thunderbolt 1.x and 2.x both work.

## Recipe viewers

NEP encodes from JEI. EMI support is partial: you still need JEI installed for the **+** button on a machine's recipe to work. The Pattern Encoding Terminal also warns you in the JEI transfer button when the recipe would become a NEP pattern but no Pattern Decoder on the network holds the mod's Encoding Module. The warning names the module, and you can still encode the plain Processing Pattern.

Machines and items turned off in the config leave JEI and read "Disabled in config" on their tooltip, and they return as soon as you turn them on again.

## Other mods

- **Jade.** Shows status, active outputs, missing materials, stress draw and craft progress on NEP machines. 1.21.1 only.
- **Ars Énergistique.** Lets the Arcane Enchanting Matrix draw Source stored in the ME network. 1.21.1 only.
- **Sable.** Every NEP block works aboard a Sable sub-level, which is what Create: Aeronautics builds its ships from. Screens stay open while the deck moves, the Linker draws its Sequenced Assembly overlay on the ship, and assembling a ship around a machine no longer duplicates what it held. Links have to stay on one sub-level, so a Controller can't drive a machine on a different ship or on the ground below. NEP reaches Sable through Sable Companion, which Sable ships with itself, so nothing changes on installs without it. 1.21.1 only.
- **Create: New Age.** Its Energisers count as stations on a Sequenced Assembly line, and Energising steps cost Forge Energy in the Assembly Matrix. See [Create](/not-enough-patterns/integrations/create/).
- **Oritech Things.** Its Accelerator Magnetic Field and tiered addons work with the Particle Collision Controller and Matrix. See [Oritech](/not-enough-patterns/integrations/oritech/).

## In-game guide

NEP adds a section to the AE2 Guide with a page for every machine, covering setup diagrams, pattern encoding, troubleshooting and settings. Open the guide and look for Not Enough Patterns. Each page carries a banner when its module is disabled.
