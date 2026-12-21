---
title: More tech mods
description: Mekanism, Immersive Engineering, Ender IO, Hephaestus Forge and the other machine mods NEP drives on Minecraft 1.21.1.
sidebar:
  order: 8
---

:::note[Only on Minecraft 1.21.1]
Every integration on this page is 1.21.1 only. Minecraft 26.1.2 has only the Apothic Enchanting, Mystical Agriculture, Occultism and Oritech integrations.
:::

Each mod below loads its integration only when it is installed, and has its own file `config/notenoughpatterns/nep-<mod id>.toml` with an `allow_<mod id>_module` master switch. See [Settings](/not-enough-patterns/settings/). Where a mod has an Encoding Module for the Pattern Decoder, the section says so. Patterns are made with **+** on the recipe in JEI unless stated otherwise.

## Mekanism

A Pattern Provider against a Combiner, Metallurgic Infuser, Presser, CNC Stamper or Planting Station puts each input in its own slot or tank, whatever the side configuration. Infuse items such as redstone go to the infusion slot, and chemicals from Applied Mekanistics go into the machine's tank.

- **CNC Stamper.** The mold stays in the machine between crafts. Stamper patterns from JEI leave the mold out, and the idle Stamper swaps in the right mold from the provider's ME network and sends the old one back.
- **Metallurgic Infuser.** Patterns from JEI carry the infuse type either as a chemical or as the items that make it, such as redstone dust, whichever the ME network holds.

## Immersive Engineering

- **Metal Press.** A Provider against the press input puts one press of input on the conveyor and swaps the mold itself, taking the right mold from the ME network and sending the old one back once the press queue is empty.
- **Automated Workbench.** A Provider against the workbench input sets the blueprint, selects the pattern's recipe and fills the ingredient slots. It swaps blueprints through the network while the slots are empty.
- **Bottling Machine.** A Provider against the item input fills the tank with the pattern's fluid and puts the items on the conveyor in one push, after checking the whole pattern against a bottling recipe. It waits while the tank holds another fluid or the conveyor is full.
- **Arc Furnace.** A Provider against the item input checks the whole pattern against an arc furnace recipe and puts the main input in an input slot and each additive in an additive slot. It waits while the electrodes are missing, the furnace has no power or its slots are busy.

The Machine Hub scan treats an Immersive Engineering port that refuses inserts as an output and treats the parts of one multiblock as one machine. On the Mixer's output port it picks out the finished fluid and skips the recipe's inputs, so the Hub collects the Mixer's fluid itself.

## Ender IO

The Ender IO Encoding Module covers Soul Binding Patterns.

- **Slice'n'Splice.** A Provider places each input in its recipe slot, and a broken axe or shears is replaced from the ME network.
- **Painting Machine.** Painting patterns leave the paint out and name it on the result. The machine swaps its paint through the ME network when a pattern needs another one.
- **Soul Binder.** A Soul Binding Pattern carries the recipe's XP fluid and returns the empty vial, and any stored vial of that mob fits. It is made from JEI for Soul Binder recipes that need one mob.

## Hephaestus Forge

The Hephaestus Encoding Module covers casting table recipes. Melting, alloying, casting table and casting basin recipes transfer from JEI with fluid amounts and tool part materials kept.

- **Casting Table.** A Provider against a Seared Casting Table pours the recipe's fluid and swaps the cast itself. It takes the right cast from the ME network and sends the old one back while the table is idle. A Casting Pattern leaves the reusable cast out of its inputs.

## Create: The Factory Must Grow

Needs Create: The Factory Must Grow (mod id `tfmg`).

- **Blast furnace.** A Provider against the furnace's output block feeds the ore and flux of a pattern into a formed furnace at least 3 layers tall. You still supply the fuel, and the hot air for recipes that burn it through a Blast Furnace Hatch. The furnace refuses a pattern while it has no fuel, and waits while the hatch holds too little hot air.
- **Winding Machine.** Patterns carry only the workpiece. The machine keeps its spool, and an empty or too short spool is swapped for one from the ME network, with the old one sent back.
- **Coke Oven.** An Import Card picks up the coke the oven drops in front of it and drains the carbon dioxide tank, which only its top face reaches. Once the job's own carbon dioxide is taken, a full tank's surplus goes into the ME network or is voided, as the Coke Oven Surplus setting chooses. By default it is stored, and what does not fit is voided so the oven keeps running.

## Industrial Foregoing

A Provider against the Material Stonework Factory sets the factory's generator and four stage actions from the pattern's result and hands it the pattern's water, lava or generator item. A change of selection waits until nothing left inside would come out as something else.

## Irregular Implements

A Provider against the Imbuing Station puts the recipe's centre ingredient in the centre slot and the other three around it. It starts a new craft only once the station is empty, and an Import Card collects the result from any side. Irregular Implements shows imbuing recipes only in EMI, so NEP adds the JEI category itself. They encode with the water bottle as an exact potion ingredient.

## Just Dire Things

Goo Spread and Fluid Drop patterns encode from JEI, with each block resolved to its block item or a bucket of fluid, and the fluid drop catalyst taken as a consumed input. The Goo Transmutation Controller runs them in the world. Place it facing a goo block and it puts the block or fluid just past the goo and collects the result once it converts. A fluid drop also gets its catalyst thrown into the fluid. Dead goo is revived with one revive item for its tier from the Controller's revive slot or the ME network, and the goo's other five sides are left alone.

## Hostile Neural Networks

Loot Fabricator recipes transfer from JEI as one prediction, with its data model, to the chosen drop. A Provider against a Loot Fabricator selects the pattern's drop for that data model before inserting the predictions, and waits for the input slot to empty before switching drops.

## Excessive Utilities

A Provider against the QED puts each ingredient in the grid slot the recipe's shape gives it, so a pattern only needs the right items in any order. The QED takes a new craft only while its grid is empty and an Ender Flux Crystal is in range, and an Import Card collects the result.

## NauTec 2

The Laser and Acid Controller runs laser transformation and acid etching patterns. Place it facing a laser beam or an Etching Acid source. It holds the item there until NauTec transforms it and then collects the result. It refuses laser recipes the beam's purity would not run. When etching uses up the acid source it places a new one on one craft in three, at a cost of 1000 mB of Etching Acid from its ME network.

## Farmer's Delight

The Farmer's Delight Encoding Module covers cooking and cutting recipes. JEI encoding adds the pot's container and leaves out the cutting tool and chance results.

- **Cooking Pot.** A Provider pushes a whole recipe into a pot that is heated and empty, one ingredient per slot and the meal's container in its slot. Buckets or bottles the ingredients leave behind go back to the network.
- **Cutting Board.** The board cuts whatever the Provider pushes with a tool it keeps and replaces from the network when it breaks. Patterns list only the guaranteed results, and chance extras still roll and go to the network.

## Farming for Blockheads

The Farming for Blockheads Encoding Module covers Market trades. A Market Trade Pattern is encoded from a trade in JEI with the trade's recipe attached, and only trades the Market lists in the world can be encoded.

The Market Trader block runs Market Trade Patterns from a Pattern Provider with no Market nearby. It takes the payment, makes the trade and holds the result for an Import Card.

## Create Crafts & Additions

See the Tesla Coil sections on the [Create](/not-enough-patterns/create/) page.
