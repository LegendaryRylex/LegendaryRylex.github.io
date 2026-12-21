---
title: Tech machines
description: Actually Additions, Compact Crafting, Draconic Evolution and Oritech, each as real machines or as a single Matrix.
sidebar:
  order: 6
---

These four mods each have a real-machine route and a Matrix or Controller route. Every Matrix here is an ME machine, so none of them needs an Import Card. See [Matrices](/not-enough-patterns/matrices/) for what Matrices share.

## Actually Additions

:::note[Only on Minecraft 1.21.1]
Actually Additions is not on 26.1.2.
:::

![Empowering with Actually Additions](/media/not-enough-patterns/tech-actuallyadditions-01-empowerer.webp)

Two processes are covered: empowering, and Atomic Reconstructor recipes. The Actually Additions Encoding Module covers both.

### Empowering

A Pattern Provider against an Empowerer stages every item at once: the base item goes into the Empowerer and one item onto each of the four Display Stands.

- Build the Empowerer as Actually Additions wants it, with four Display Stands three blocks away on each horizontal axis at the same height.
- Put the Provider against any face of the Empowerer and fill it with Empowering Patterns.
- Keep the four stands powered. They are the only energy source for the craft.
- Add an Import Card if you want the finished item returned to the network, otherwise it stays in the Empowerer.

Encode with **+** on an empowering recipe in JEI. Which stand gets which modifier does not matter. One pattern is one craft, and a pattern scaled to two or more crafts is refused.

If nothing happens, check that all four stands are in place and empty, that the stands have power (a stand that runs dry pauses the craft with its items still in it), and that the pattern was encoded from JEI. A processing pattern that never matched an empowering recipe is remembered as unusable until the next `/reload`.

### Atomic Reconstruction

An Atomic Reconstruction Pattern is one item in and one item out, encoded with **+** on a laser recipe. Scaling it up runs that many crafts. Only a recipe id known to Actually Additions encodes this way.

The same pattern runs in the Atomic Empowering Matrix, or pushes its ingredients out like a plain Processing Pattern to feed a real Reconstructor. The real Reconstructor has no item buffer, so aim the Provider at a dropper facing the beam and bring the drops back with a Ranged Collector or a hopper into an ME Interface. A Provider face holding the Matrix always uses the Matrix.

### Atomic Empowering Matrix

One block that runs empowering with no Display Stands, and Atomic Reconstructor recipes with no laser.

- Put a Pattern Provider on any face and fill it with Empowering and Atomic Reconstruction Patterns.
- Feed it FE on any face. Short of FE it draws on the ME network's own power down to the last tenth, which the `meNetworkCharge` option controls.
- An empowering craft costs what all four stands would have paid together, and a reconstruction craft costs what the laser would have charged. `energyCostPercent` scales both (default 100).
- Time is set per craft type: `empoweringCraftTicks` (20) and `atomicReconstructionCraftTicks` (4). The recipe's own duration is never used.
- Each craft type has its own switch, and patterns of a disabled type are refused.
- It takes up 15 channels by default, and the buffer is 320,000 FE with a charge rate of 40,000 FE/t.

Three Actually Additions Cores speed it up and cut its cost.

## Compact Crafting

:::note[Only on Minecraft 1.21.1]
Compact Crafting is not on 26.1.2.
:::

![Miniaturization with Compact Crafting](/media/not-enough-patterns/tech-compactcrafting-01-miniaturization-field.webp)

The Miniaturization Controller automates miniaturization crafting. It drives a projector field you built, or runs the craft by itself with a quantum field upgrade.

- Build the projector field as usual, then place the Controller so it touches one of the four projectors on any face. That contact binds it, and the projector's block state gives the field's size and facing. There is no field size ceiling, because the field is real.
- Put a Pattern Provider against any other face and fill it with Miniaturization Patterns. It needs no Import Card.
- It refuses patterns while it has no field and no quantum field upgrade.
- Never wire redstone into the Controller. A signal reaching a projector switches the whole field off and cancels the craft.

On a craft, the Controller places the recipe's blocks into the field a block a tick, stacked from the bottom up. Once the field matches the recipe, it drops the catalyst in as a loose item, the field runs the recipe's crafting time, and the Controller pulls the result back in. If the field refuses the layout, the blocks are taken back and the ingredients return to the buffer.

Upgrade slots sit in the tab to the left of the screen, one slot per kind. Each kind can be switched off in the config.

| Upgrade | Effect |
|---|---|
| Miniaturization Speed Upgrade | Multiplies the craft time by 0.8 per upgrade, compounding, up to 4 |
| Miniaturization Placer Upgrade | Multiplies the blocks placed per tick by 2.0 per upgrade, compounding, up to 4 |
| Miniaturization Quantum Field Upgrade | Crafts without a field |

Speed and placer upgrades are made in Compact Crafting's own miniaturization field, and the quantum field upgrade is made in the Matrix Assembler. A quantum craft takes the recipe's crafting time scaled by the Miniaturization Matrix craft time option, and speed upgrades shorten it too. Recipes above the maximum field size in the config are refused while the quantum upgrade is seated. With the quantum field switched off in the config, the screen reads **Quantum field is switched off in config**.

The old Miniaturization Matrix is gone as a machine. A placed one turns into a Controller with a quantum upgrade when it next has nothing left to craft, and its patterns work on the Controller unchanged.

## Draconic Evolution

:::note[Only on Minecraft 1.21.1]
Draconic Evolution is not on 26.1.2.
:::

![Fusion Crafting with Draconic Evolution](/media/not-enough-patterns/tech-draconicevolution-01-fusion-core.webp)

Fusion Crafting is automated either on a real Crafting Core or in one block.

### Crafting Core

The Provider goes on the Crafting Core, not an Injector. The network stages the catalyst in the core, loads every Injector and starts the craft.

- Build the multiblock as Draconic Evolution wants it, with Injectors in straight cardinal lines facing the core, at least the minimum distance away and within injector range.
- Injectors still need power. The network loads them with items and does not charge them.
- Add an Import Card to the Provider so the finished item leaves the core.
- It has to be an ordinary AE2 Pattern Provider or cable Pattern Provider touching the core. Another mod's fusion-specific provider loads the Injectors through its own routing and never offers the pattern to NEP. Two providers aimed at one core take turns and get in each other's way.
- Every Injector that holds an ingredient must be at least the recipe's tier, and there must be enough of them. Lower-tier Injectors may sit in the multiblock while empty.
- Anything left in an Injector or the catalyst slot that the next pattern can't use is emptied into the Provider before the push. A cancelled craft gives everything back to the Provider too.

The pattern is a Fusion Crafting Pattern, made with **+** from JEI. It names the exact recipe, with the catalyst and every ingredient the recipe consumes as inputs. A plain Processing Pattern with the same inputs also works.

Gear upgrades carry the old item's energy, modules and enchantments onto the new one. The network spends an item it already has wherever the recipe accepts one, so a charged capacitor in storage is upgraded in place. Ingredients a recipe keeps are borrowed: the core loads them for the craft and returns them to the Provider afterwards, and one is enough for a job of any size.

### Injector Fusion Matrix

One block that runs a whole fusion craft with no Crafting Core, Injectors or alignment.

- Put a Pattern Provider on any face and fill it with Fusion Crafting Patterns.
- Feed it FE on any face, or Draconic Evolution's OP, which counts the same. It replaces the Injectors.
- With nothing feeding it, a charging craft draws on the ME network's power down to the last tenth. The `meNetworkCharge` option turns that off.

A craft has two phases shown on the bar. **Charging** pulls energy in at up to 10,000,000 FE/t by default until the recipe's full cost is banked. **Fusing** spends it over `craftTicks` (20 by default). A recipe costs what Draconic Evolution says it costs, scaled by `energyCostPercent` (default 100). Four Draconic Evolution Cores raise its speed.

## Oritech

Oritech's other machines take items through ordinary inventories, so plain Processing Patterns already drive them. NEP adds the Particle Accelerator's collision recipes. The Oritech Encoding Module covers it.

A Particle Collision Pattern has the two colliding items as ingredients and always promises a single result. A collision needs one particle sped up before the other is released, which a Pattern Provider can't time. Run these patterns through the Controller or the Matrix.

### Particle Collision Controller

The Controller runs collisions on a ring you built.

- Build the ring as Oritech's guide describes, with two Accelerator Controllers feeding particles into the same ring.
- Use the Linker on the Controller to set it up for Particle Collision, then use it on the two Accelerator Controllers. The first you link launches the fast particle and the second the slow one. Both must be within the Controller's link range. Use the Linker on the Controller to sync, and sneak and use it on the Controller to drop its links.
- Put a Pattern Provider against the Controller. It is an ME machine and needs no Import Card.

A collision below the recipe's speed destroys both items, and a particle that goes too fast for a bend is lost. The Controller therefore remembers the fastest particle it has seen in the linked ring and only takes patterns that need no more. A freshly linked ring reads **Unmeasured** and refuses every pattern. Drop a cheap item into either Accelerator Controller by hand and let it fly out, and the Controller records its speed. If a particle is lost mid-job, the record drops below that recipe. Linking new Accelerator Controllers starts the record over.

With Oritech Things installed, a linked Accelerator Magnetic Field carries the particle through every bend, so the ring has no top speed. While the field has energy and no redstone signal, the Controller takes every pattern and the readout shows **Magnetic field**. The fast particle then launches from the controller the field is linked to. A particle lost while the field holds caps the field at that speed, shown as **Field, top**. Skip the measuring particle on a field ring, or the Controller reads **Accelerator busy** until a redstone signal on the field lets it out.

### Particle Collision Matrix

One block that replaces the whole ring, paying in FE what the motors would have spent. You make it by colliding a Particle Collision Controller with a Particle Collision Core.

- Put a Pattern Provider on any face and feed FE on any face. Short of FE it draws on the ME network's power.
- A craft costs what Oritech's motors would have spent pushing a particle to the recipe's collision speed, so cost grows with the square of the speed. `Energy Cost (%)` scales it.
- A craft takes at least `Craft Ticks`. One that costs more than the buffer holds still finishes, paying a buffer's worth each tick.
- The Matrix makes what the recipe names, and anything past the one item the job wanted goes into the network.
- A pattern scaled to several crafts becomes that many jobs, unless Auxiliary Processing Chambers run several at once.

Four more Oritech machines' recipes run behind Modules: Atomic Forge, Assembler, Foundry and Centrifuge. The Centrifuge Module covers fluid recipes, and the fluid waits in a small tank inside the Matrix. Encode these from the recipe viewer, since the pattern needs the recipe id.

The `Upgrade System` option picks one way to upgrade the Matrix, and the two never stack:

- **NEP Cores** (default): the Core sets craft time, energy cost, buffer size and how many collisions run at once. Oritech's machine core and addon blocks do nothing.
- **Oritech addons**: the Matrix keeps Oritech's machine core slot and addon blocks and takes no NEP Core and no Modules. Speed, Efficiency, Capacitor, Power Bank Addon Extender, Acceptor, Auxiliary Processing Chamber, Heart of the Machine and Synergy Matrix addons work as on Oritech machines, placed against the top or the four sides, as do Oritech Things' tiered versions. A strip on the screen lists what is attached and what each contributes.

:::note[Only on Minecraft 1.21.1]
The `Upgrade System` option, NEP Cores, Modules and the Atomic Forge, Assembler, Foundry and Centrifuge recipes are 1.21.1 only. On 26.1.2 the Matrix runs particle collision and is upgraded with Oritech's machine core and addons.
:::
