---
title: Matrices
description: The one-block machines that replace a whole multiblock, their Cores and Modules, and the Matrix Assembler that builds them.
sidebar:
  order: 4
---

A Matrix is a late-game block that replaces an entire multiblock process for one mod. It stages the ingredients in its own buffers, runs the craft inside the block and hands the result back to the network. Each supported mod's page covers its Matrix in full. This page covers what they share.

![Magic matrices on one network](/media/not-enough-patterns/magic-all-01-matrices-one-network.webp)

| Matrix | Mod | Replaces |
|---|---|---|
| Assembly Matrix | Create | A whole sequenced assembly line, plus mixing, pressing and similar jobs |
| Atomic Empowering Matrix | Actually Additions | The Empowerer with its Display Stands, and the Atomic Reconstructor |
| Injector Fusion Matrix | Draconic Evolution | A Crafting Core with its Injectors |
| Pressure Matrix | PneumaticCraft | Pressure Chamber, Fluid Mixer, Thermopneumatic Processing Plant and PCB etching |
| Particle Collision Matrix | Oritech | The Particle Accelerator ring, plus Atomic Forge, Assembler, Foundry and Centrifuge recipes |
| Focused Spirit Matrix | Malum | Spirit Altar, Spirit Crucible and Runic Workbench |
| Arcane Enchanting Matrix | Ars Nouveau | Enchanting Apparatus and Imbuement Chamber |
| Infused Awakening Matrix | Mystical Agriculture | Infusion Altar and Awakening Altar |
| Bound Spirit Matrix | Occultism | Spirit fire, crusher spirits and crystallizer spirits |

Compact Crafting's Miniaturization Matrix is no longer a machine. It became a Miniaturization Controller with a quantum field upgrade (see [Compact Crafting](/not-enough-patterns/integrations/compact-crafting/)).

:::note[Only on Minecraft 1.21.1]
Minecraft 26.1.2 has the Infused Awakening Matrix, the Bound Spirit Matrix and the Particle Collision Matrix. The rest are 1.21.1 only, and so are the Cores, Modules and the Matrix Assembler described below.
:::

## Common behaviour

- The block is an open frame with a faceted core turning inside it. The core drifts while idle, spins up and brightens while a craft runs, and flares when it lands. A stalled Matrix dims and its frame goes dark.
- A Matrix is an ME machine. It joins the network through its own grid connection, draws a standing AE cost, takes up channels and returns finished items to the Provider on its own, so it needs no Import Card. Channel counts are on each Matrix's page and are config options. Anything above 8 channels needs an ME Controller and a dense cable.
- Put a Pattern Provider against any face. The same patterns that drive the real machines drive the Matrix.
- Input slots only accept what a pending craft still needs, so a hopper can top one up without clogging it. Each buffer slot holds up to 64 of any item, whatever it normally stacks to.
- A Comparator beside a Matrix reads the output buffer: nothing when empty, up to 15 when every slot is full.
- A recipe is only queued when it has a result the pattern can name. Only one recipe per result item can be queued at a time, and a second pattern for the same item a different way is refused until the first finishes.
- A pattern scaled to several crafts becomes that many jobs, run one after another.
- Most Matrices have an `autoRequest` option (**Auto-Request Recipes**) that lets the Matrix request missing ingredients from the network itself, crafting them where a pattern exists.

### Screen buttons

- **Clear Pending Recipes** drops every craft the Matrix still owes, cancels ingredients it has on request and cancels the crafting jobs waiting on it.
- **Empty Buffers** returns everything staged to your inventory. Cores and Modules stay where they are.
- **Guide** opens the machine's in-game guide page. It is always the rightmost button.
- The cross button at the top of a Sequenced Assembly Controller or Assembly Matrix drops a job that can never finish.

### Crafting by hand

You can start a recipe from your own inventory without a pattern. Open the Matrix, find the recipe in the recipe viewer and press its transfer button.

- It is all or nothing. Come up short and nothing moves, and the recipe marks missing ingredients in red.
- Holding Shift queues as many crafts as your inventory can pay for, up to 64, trimmed to what the buffers have room for.
- The result waits in the output buffer. Nothing goes to the network and no crafting job is created.
- Energy still comes from outside, so a hand-started craft needs the Matrix powered and on a network.

The `manualCrafting` option under `[machines]` in the general config turns this off.

## Cores

:::note[Only on Minecraft 1.21.1]
Cores and Modules do not exist on 26.1.2.
:::

A Core scales a Matrix's speed and cost. It goes in the Core tab beside the Matrix screen, above the Module tab, and clicking the tab folds it away. Mk I is the Inert Core, one item that fits every Matrix. It is crafted from an ME Singularity, a 64k ME Storage Component, Crafting Units and processors. From Mk II each Matrix has its own Core, named for its mod (Create Core Mk II, Create Core Mk III), and the first one is made from an Inert Core. The Draconic Evolution and Occultism Cores go up to Mk IV. With no Core the Matrix runs at its base speed, and pulling a Core puts it back to base. A Core is never consumed.

Higher tiers can also add effects. The Malum Core gives chances for restoration, chain focusing and fortune, and the Occultism Core tier decides how many items work in one go. See each Matrix's page.

The Oritech Particle Collision Matrix can use Oritech's own machine cores and addons instead of NEP Cores. Its page covers the `Upgrade System` option.

The `useCores` option under `[matrixProgression]` turns Cores off. Every Matrix then runs at its top tier and takes no Core, and Cores already seated stay in place, inert.

## Modules

A Module unlocks one recipe type on a Matrix. Every Module is made from a Blank Module, which does nothing on its own. A job with no Module seated is refused with `Refused: needs <Type> Module`. Modules are items you put in the Module tab of the Matrix screen:

| Matrix | Modules |
|---|---|
| Assembly Matrix | Mixing, Compacting, Pressing, Mechanical Crafting, Filling, Deploying, Heating, Superheating. Sequenced assembly needs none. |
| Pressure Matrix | Pressure Chamber, Fluid Mixer, Thermopneumatic, PCB Etching |
| Particle Collision Matrix | Atomic Forge, Assembler, Foundry, Centrifuge. Particle collision needs none. |
| Focused Spirit Matrix | Spirit Infusion, Spirit Focusing, Runeworking |
| Arcane Enchanting Matrix | Enchanting Apparatus, Imbuement |
| Infused Awakening Matrix | Infusion, Awakening |
| Bound Spirit Matrix | Spirit Fire, Crushing, Crystallizing |

In JEI, the Matrix Modules category lists the Modules each Matrix takes. Look up the uses of a Matrix or a Module to open it, and hover a Module to see the recipe type it unlocks. Matrices that are turned off are left out. Modules and Cores cannot be enchanted in an anvil.

Modules other than sequenced assembly and collision recipes carry the recipe id in the pattern, so encode them from the recipe viewer. A pattern made by hand has no recipe id and is refused with `Refused: pattern has no recipe id`.

The `useModules` option under `[matrixProgression]` turns Modules off, so every Matrix runs every recipe type it supports. Modules already seated stay in place, inert. Each Matrix also has a switch per recipe type in its mod's config file, so a pack can turn one type off and keep the rest, such as PCB etching on the Pressure Matrix.

## Matrix Assembler

:::note[Only on Minecraft 1.21.1]
The Matrix Assembler does not exist on 26.1.2. Matrices are crafted from their alternate recipes there.
:::

The Matrix Assembler is a 3x3x3 multiblock that builds Matrices and Cores. It is made from Assembler Casing, Assembler Glass, Assembler Frame, a Soldering Hatch and an Assembler Controller, with Assembler Ports in the bottom hatch slots and a Laser Etcher (Mk1 to Mk4).

- **Ports.** A Port is set to items, fluids or energy. Item Ports only fit in the three slots below the Controller, and at least one is required there. Fluid and energy Ports can go in any bottom hatch slot. Sneak-click a Port face to switch its automatic transfer: item Ports then pull from and push the output into neighbouring inventories, and fluid Ports pull from neighbouring tanks.
- **Recipe.** A Matrix recipe takes that Matrix's frame, an Inert Core and a Matrix Circuit, an amount of Matrix Solder fluid (250mB for the Arcane Enchanting Matrix), energy, time and a Laser Etcher of at least the recipe's tier. A higher Core tier takes the lower tier's Core plus mod-specific parts. The recipes show in the recipe viewer under Matrix Assembler.
- **Frames.** Each Matrix has its own Matrix Frame, named for its mod and made in one of that mod's machines from a Matrix Circuit. It is the Matrix's outer block with nothing inside, so it can also be placed as decoration.
- **Part slots.** The frame, Core and circuit slots below the grid only take items in the `nep:matrix_frame`, `nep:matrix_core` and `nep:matrix_circuit` item tags, so a pack's own part needs the matching tag to go in. Shift-clicking a frame or circuit sends it to its slot, and a Core goes to the Core slot while Matrix Assembly mode is on; Core tier upgrades take the lower Core in the grid instead.
- **Status.** The screen reads `Idle`, `Crafting <n>%`, `Laser Etcher tier too low`, `Missing <n> mB <fluid>`, `Not enough power`, `Output full` or `Structure incomplete`.
- **Settings.** In the `[matrixAssembler]` section: `enabled` (true), `energyCapacity` (2,000,000 FE), `maxEnergyInput` (100,000 FE/t), `fluidCapacity` (16,000mB per tank) and `craftTimePercent` (100, range 1 to 10,000). With `enabled` off, its blocks are hidden and Matrix items are crafted from their alternate recipes.

The Assembler's animated model needs GeckoLib. Without it the machine still works, but the model isn't drawn.
