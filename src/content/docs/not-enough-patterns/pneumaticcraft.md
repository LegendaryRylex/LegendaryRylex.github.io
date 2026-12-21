---
title: PneumaticCraft
description: Patterns for PneumaticCraft's fluid machines, two Controllers for the bigger setups, and the Pressure Matrix.
sidebar:
  order: 7
---

:::note[Only on Minecraft 1.21.1]
PneumaticCraft is not on 26.1.2.
:::

NEP encodes PneumaticCraft's fluid machines as patterns and lets a Pattern Provider push them straight into the machine. Each push goes to the right tank or slot, and a machine only takes a pattern when it will run that exact recipe. The PneumaticCraft Encoding Module covers all of it.

| Process | Setup | Pattern |
|---|---|---|
| Thermopneumatic Processing | Pattern Provider on the plant | Thermopneumatic Pattern |
| Fluid Mixing | Pattern Provider on the mixer | Fluid Mixing Pattern |
| Refining | Pattern Provider on the Refinery Controller | Refining Pattern |
| Pressure Chamber | Pressure Chamber Controller | Pressure Chamber Pattern |
| Assembly Line | Pattern Provider on the Assembly Controller | Assembly Line Pattern |
| Amadron | Amadron Controller | Amadron Pattern |
| PCB etching | Pressure Matrix | Etching Pattern |

Encode each with **+** on the recipe in the matching JEI category. The pattern names that one recipe. A plain Processing Pattern with the same inputs and outputs works for every machine here except the Amadron Controller and PCB etching.

## Thermopneumatic Processing Plant

The plant picks its recipe from whatever sits in its input tank and slot, so a stray item can start the wrong recipe. NEP checks the plant before it hands over a craft.

- Put a Pattern Provider against any face of the plant, and an Import Card in the Provider to bring results back.
- The plant still needs its own pressure and heat.
- The fluid goes into the input tank and the item into the input slot, together or not at all. The plant waits while its tank holds a different fluid or its slot a different item.
- A pattern for a recipe the plant would never run on those inputs is turned away. This happens when a pack adds a second recipe that takes the same fluid and item.
- When a recipe makes both a fluid and an item, the pattern lists both as outputs.

## Fluid Mixer

The mixer has two input tanks, and NEP puts each of a recipe's fluids into its own tank.

- Put a Pattern Provider against any face of the mixer, with an Import Card in it.
- The mixer still needs pressure from tubes.
- Each fluid goes into the tank that already holds it, or an empty one. Both go in together or not at all, and the mixer waits while either tank holds a fluid the recipe doesn't use.

## Refinery

A Refinery runs the recipe that fits the number of Refinery Outputs stacked on it, and NEP only hands it a pattern for the recipe that height runs.

- Put the Pattern Provider against the Refinery Controller, and stack as many Refinery Outputs as the recipe has output fluids.
- The Refinery still needs heat.
- Each output fluid collects in its own Refinery Output. The Controller only holds the input, so an Import Card can't reach the results. Drain each Output with an Import Bus or anything else that pulls fluid.
- The Refinery waits while its tank holds a different fluid, and holds back a pattern until the stack is the right height.

## Pressure Chamber Controller

The Controller runs Pressure Chamber patterns on a chamber you built. It feeds a whole recipe through the import Interface, waits for the chamber to press it and takes the results out through the export Interface.

- Build the chamber as PneumaticCraft's manual describes, with two Pressure Chamber Interfaces in its walls, one in import mode and one in export mode.
- Use the Linker on the Controller to set it up for Pressure Chamber, then use it on any wall or Valve of the chamber. Use it on the Controller again to sync. The chamber must be within the link range, 64 blocks by default.
- Put a Pattern Provider against the Controller. It is an ME machine and returns finished items itself.
- The chamber still needs air at the recipe's pressure.
- Keep the export Interface's outer face clear, because an Interface pushes into whatever it faces and the Controller then never sees the results.

The Controller batches as many crafts as fit in one stack of each ingredient, feeds one stack at a time and waits for the doors to cycle. Enchanting and disenchanting in the chamber have no fixed result, so they can't be encoded. The screen shows the chamber's pressure and the pressure the recipe needs. **Clear Pending Recipes** drops every craft the Controller still owes.

## Assembly Controller

An Assembly Controller takes patterns straight from a Pattern Provider. Each push puts one craft's input on the Assembly Platform, and the line runs it as if the import IO Unit had brought it.

- Build the line as PneumaticCraft's manual describes, with both IO Units, and install the program for the recipes you want in the Assembly Controller.
- Put a Pattern Provider against the Assembly Controller. The import IO Unit needs no chest.
- The export IO Unit drops each result into an inventory beside it, diagonals included. A Provider that touches both the Assembly Controller and the export IO Unit does both jobs.
- With an Import Card in the Provider, the Provider collects each result straight off the Platform as soon as the drill or laser finishes. The export IO Unit still has to exist, since the Assembly Controller reports a problem without it.
- Each push carries one craft and waits until the Platform is empty and every arm and IO Unit is idle. Nothing is pushed while the Assembly Controller reports a problem, such as a missing machine or less than 3.5 bar of air.

## Amadron Controller

The Controller places Amadron orders from patterns. A drone collects the payment from the Controller and a second drone delivers the goods back into it.

- Place it where drones can fly to it. It needs no link and no Amadron Tablet. Orders go out in the name of whoever placed it.
- Put a Pattern Provider against it. It is an ME machine and takes up 7 channels by default.
- Pick a trade in JEI's Amadron category and press **+** to get an Amadron Pattern naming that one offer. Only item-for-item trades encode.
- It orders as many units of a queued trade as its buffer can pay for, up to 36 stacks and never more than the trade has in stock. Keep the chunk loaded until the goods arrive.
- The Controller shows **Offer gone** when Amadron no longer lists the trade, **Out of stock** when the trade has none left, and **Waiting on the drone** when the goods are late.

## Pressure Matrix

One block that runs Pressure Chamber, Fluid Mixer and Thermopneumatic Processing Plant recipes and PCB etching. It needs no chamber, mixer, plant, UV Light Box or Etching Tank, only air from a neighbouring block and heat from any PneumaticCraft heat source.

You make it in a Pressure Chamber at 4 bar from a Pressure Chamber Controller, four Matrix Circuitry, a Molecular Assembler, two Pneumatic Cylinders, two Printed Circuit Boards, a Fluid Mixer, a UV Light Box, an Etching Tank and a Thermopneumatic Processing Plant.

- Put a Pattern Provider on any face and fill it with Pressure Chamber, Fluid Mixing, Thermopneumatic and Etching Patterns. It needs no Import Card.
- Feed it air through another face: a pressure tube, a machine that holds air, or Applied Pneumatics' ME Pressure Interface. It has no air tank of its own. A tube that ends at the Matrix leaks from its open end, so run the tube past it or put an air-holding machine against it.

The Matrix reads every air handler touching it and uses the one with the most pressure. A craft only moves forward while that handler holds the recipe's pressure, and a vacuum recipe needs the pressure below the recipe's. Air is spent as the craft runs:

- A Pressure Chamber recipe uses 1000mL per bar it needs (`chamberAirPerBar`).
- A Fluid Mixer recipe uses what a Fluid Mixer would at that pressure.
- Etching a board uses 2000mL (`pcbAir`) and needs at least 1 bar.

One run takes up to 64 crafts of the same recipe. A Pressure Chamber run takes 20 ticks (`craftTicks`) and its air cost grows with the batch. A Fluid Mixer run takes the recipe's own processing time for every craft in it. Two input tanks hold Fluid Mixer fluids and Etching Acid, and two output tanks hold Fluid Mixer results, 16,000mB each by default.

The Matrix is a heat exchanger. Any PneumaticCraft heat source touching it warms it, and it cools toward its surroundings otherwise. The screen shows its temperature in degrees Celsius.

- A board takes about 2.5 minutes to etch when the Matrix is cold and about 30 seconds when it is hot. Working cools the Matrix. Up to 25 boards etch side by side (`etchingSlots`).
- Thermopneumatic recipes wait while the Matrix is too cold or too hot, and run up to 2.5 times as fast above the recipe's minimum.
- Fluid Mixer recipes ignore temperature.

An Empty PCB goes in with 100mB of Etching Acid, and an Unassembled PCB comes out. Encode it from the recipe viewer's Etching Tank category. The Matrix exposes each board to 90% (`uvExposure`) before etching it, and PneumaticCraft's own rule decides whether it comes out whole. At 90%, 91 boards in 100 come out whole, and at 100% none fail.

Pressure Chamber Patterns can carry fluids in place of filled buckets, such as Molten Plastic in and Etching Acid out, which the Matrix runs from its tanks. A plain Processing Pattern encoded with the fluids converts to one, and the `pressureChamberFluids` setting (off by default) makes JEI encode them that way. A Pressure Chamber Controller still takes only the bucket kind.

## Settings

The PneumaticCraft settings are in `config/notenoughpatterns/nep-pneumaticcraft.toml`, with the master switch `allow_pneumaticcraft_module`. Each machine has a toggle (`thermoPlant`, `fluidMixer`, `refinery`, `assemblyLine`, `pressureChamber`, `amadron`, `pressureMatrix`), and the Matrix has switches per recipe type (`pressureChamber`, `fluidMixer`, `pcbEtching`, `thermoPlant`) plus `thermoPlantUsesHeat`, `etchingUsesHeat` and `mixerRecipeTime`.
