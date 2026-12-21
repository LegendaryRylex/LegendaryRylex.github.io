---
title: Create
description: Automate Mechanical Crafters, Deployers, Spouts and Sequenced Assembly lines, or run a whole assembly in one Assembly Matrix.
sidebar:
  order: 5
---

:::note[Only on Minecraft 1.21.1]
The Create integration is not on 26.1.2.
:::

NEP runs Create's machines as ME autocrafting steps. The Create Encoding Module covers all of them when a server requires the [Pattern Decoder](/not-enough-patterns/getting-started/).

![Create belt line](/media/not-enough-patterns/tech-create-01-belt-line.webp)

| Process | Setup | Pattern |
|---|---|---|
| Deploying | Deployer over a Depot | Andesite Crafting Pattern |
| Filling | Spout over a Depot | Andesite Crafting Pattern |
| Mechanical Crafting | Crafter array | Mechanical Crafting Pattern |
| Sequenced Assembly | Belt line with a Sequenced Assembly Controller | Sequenced Assembly Pattern |
| Sequenced Assembly | A single Assembly Matrix, no line | Sequenced Assembly Pattern |

## Mechanical Crafting

Build the array as Create wants it: one connected group of Mechanical Crafters whose arrows lead to a single output. Put the Pattern Provider on any crafter in the array, not on the block the output drops into. The array needs rotational speed, since the Provider only stages ingredients. No Import Card is needed.

- Look the recipe up in JEI and press **+** at a Pattern Encoding Terminal. The pattern comes back as a Mechanical Crafting Pattern with the grid arranged. This also covers vanilla recipes run in a crafter, without a Molecular Assembler.
- Encoding by hand in processing mode works when the ingredients and result match a Mechanical Crafting recipe. NEP arranges the grid for you, up to 9x9, and places a recipe smaller than the array near the output crafter.
- A plain Processing Pattern is not accepted by the array, so re-encode any you already had.
- Vanilla recipes in a crafter need NEP's `allowRegularCrafting` option (on by default) and Create's own `allowRegularCraftingInCrafter` setting.

To capture a pattern from an array you built, fill it with the recipe (using Crafter Slot Covers for empty cells), then sneak and right-click any crafter in it while holding a Blank Pattern. If it fails, the hotbar message names the reason: **Invalid Mechanical Crafter arrangement**, **Every chained Mechanical Crafter needs an ingredient or a slot cover**, or **No matching recipe for this arrangement**.

If nothing happens, check that the array is turning, that every crafter is empty, that it still forms one connected group feeding a single output, and that enough cells are uncovered for the recipe. Turn on Verbose Logging to have the array log each refused pattern and why.

## Deploying

The Depot is the crafting machine. The Pattern Provider goes on the Depot, with a Deployer two blocks above it facing down and spinning. The recipes covered are `create:deploying`, `create:item_application` and `create:sandpaper_polishing`.

Encode from JEI with **+**. The result is an Andesite Crafting Pattern naming the exact recipe, with the base item and the deployed item as inputs. A plain Processing Pattern with the same inputs and result also works, and the Depot searches the recipe list for a match.

- **Reusable tools are returned.** When the recipe keeps its deployed item, that slot is marked retained. The network lends the tool for the craft and gets it back, and the Provider hands it straight to the Deployer.
- **Worn tools come back used.** A tool a Deployer wears down, such as sand paper, loses one durability point per craft. The pattern asks for it back one point worse, so the network lends a part-used one and gets that same one back. A tool on its last point breaks and nothing comes back. The Deployer has to be empty when the pattern arrives.
- **Sanding.** The **+** on Create's Sandpaper Polishing entry gives an Andesite Crafting Pattern holding the base item and one sheet. Either Sand Paper or Red Sand Paper satisfies it, and any damage level counts.
- **Stripping logs.** The `logStripping` option (on by default) adds a recipe for every log an axe can strip and lists it under Deploying. The axe is lent and returned undamaged. A log that a loaded recipe already applies an axe to is left alone, so a pack can replace stripping with its own recipe.

If nothing happens, check that the Deployer faces down and is spinning, that the Depot is empty, and that the recipe is a single, guaranteed-output one.

## Filling

The Pattern Provider goes on the Depot, with a Spout two blocks above it and its tank empty. The pattern is an Andesite Crafting Pattern naming the `create:filling` recipe, with the base item and the fluid at the exact amount the recipe uses. A different amount never matches.

A plain Processing Pattern with the same inputs and result still works, and is the only option for Create's generic bucket and bottle filling, which has no recipe to name.

## Sequenced Assembly Controller

The Controller is a black box around a whole belt line: one pattern goes in, one finished item comes out. It feeds every station, injects the base item and recirculates the part until it is done.

Build the line as normal Create. It does not need to be a closed loop, because the Controller carries parts back to the start.

- An input belt at the head of the line.
- Stations over that belt. Deployers face down, and every station needs rotational power. With Create: New Age installed its Energisers count as stations too, and they need Forge Energy as well as rotation. With Create Crafts & Additions installed, a Tesla Coil hanging over the belt counts as a station for charging steps.
- A Depot at the end as the output. This is mandatory.
- The Pattern Provider goes on the Controller, not on the Depot. Results go straight back to the Provider, so no import bus is needed.

Use the Linker on the Controller to teach it the layout. The modes are **Set Input** (the belt at the head), **Set Output** (the Depot at the end) and **Set Machine** (each station, in recipe step order). Sneak and use cycles the mode. Tag stations in step order, because each Deployer gets the tool for its own step by that order. Everything must be within the Controller's link range (16 blocks by default).

The pattern is a Sequenced Assembly Pattern, made with **+** from JEI. It names the exact recipe and its inputs are the base item plus every deployed item and fluid, summed over every loop. A plain Processing Pattern is not accepted. Encoding by hand in processing mode works when the totals fit exactly one recipe.

Other behaviour:

- **By hand.** Place the base item and every deployed tool in the Controller's input grid and it runs the line. Finished items gather in its output slots. Keep this to recipes with a single, certain result.
- **Chance recipes.** The Controller keeps the line running until the real result appears, puts junk into network storage as ordinary stock and requests fresh ingredients. If the network runs dry, the Controller halts and its face turns red. Hover the status line to see which materials are missing. **Output blocked** means the finished item fits neither the output buffer nor network storage, and a Comparator beside the Controller reads full at the same time.
- **Crafting by hand.** Open the Controller, find the recipe in the recipe viewer and press its transfer button. A recipe with a fluid step can't be started this way.
- **Troubleshooting.** Hold the finished item and use it on the Controller for a report of what the recipe needs against what your line has. A red bar under a station in the Controller's screen marks that station as the problem. The Controller takes up 7 channels by default.

## Assembly Matrix

One block that replaces an entire sequenced assembly line, with no belt, Deployers or Depot. It runs the whole recipe internally.

- **Power.** Rotational power on either end of the axis it was placed along. The four side faces transmit nothing. A wrench turns it without disturbing its contents, and sneak with a wrench picks it up. An ME connection supplies its AE: 10 AE/t idle and 500 AE/t while assembling by default.
- **Create: New Age.** Recipes with an energising step cost Forge Energy. The Matrix has an internal FE buffer (1,000,000 FE) that charges at up to 100,000 FE/t from any face. Short of FE, it draws on the ME network's own power down to the last tenth the network keeps in reserve.
- **Pattern Provider** on any face. Every craft begins with a pattern pushed to the Matrix, and a Matrix that owes the network nothing refuses items at every face.

Speed scales with stress. Below 32 RPM it does nothing and costs no stress.

| Shaft speed | Stress drawn | Time per item |
|---|---|---|
| Under 32 RPM | none | does not run |
| 32 RPM | 8,192 SU | 9 seconds |
| 64 RPM | 49,152 SU | 1.5 seconds |
| 128 RPM | 131,072 SU | 0.6 seconds |
| 256 RPM | 294,912 SU | 0.25 seconds |

A recipe runs the moment everything it consumes is inside the Matrix at once: the base item once, plus every deployed item and fluid multiplied by the loop count. Four internal tanks hold up to four different fluids, 64,000mB each. The network fills them from the pattern, and a fluid claims exactly one tank.

- **Filling and Deploying.** The Matrix takes Filling and Deploying patterns on their own and runs them without a Spout or Deployer. Tools a recipe keeps work if the pattern hands the Matrix the tool. Recipes whose tool a Deployer wears down are refused, so build the Depot and Deployer for those.
- **Other jobs.** Mixing, compacting, pressing and mechanical crafting run behind their own Modules, with Heating and Superheating Modules for heated basins. See [Matrices](/not-enough-patterns/matrices/).
- **Chance recipes.** Each attempt costs a full set of ingredients, junk goes to network storage and the Matrix requests a fresh set until the real result appears. **Guaranteed Results** (off by default, in the server config) makes every craft yield the primary result.
- **Helping a job.** A job underway accepts hoppers, pipes and items by hand, only up to what it is still short of.

If nothing happens, open the Matrix. Its status line names the problem: too slow, overstressed, no network power, not enough free channels, idle with items inside, missing materials, needs energy, or output blocked.

## Create Crafts & Additions

A Pattern Provider against a Depot with a Tesla Coil hanging two blocks above it puts a charging recipe's input on the Depot. The job waits while the coil faces away, has no stored energy or the Depot still holds items. Charging steps also run in the Sequenced Assembly Controller, with the coil over the belt.

## Settings

The Create settings are in `config/notenoughpatterns/nep-create.toml`. The master switch is `allow_create_module`, and the Filling module is `filling`.

| Section | Option | Default |
|---|---|---|
| `[deploying]` | `enabled`, `logStripping` | true, true |
| `[mechanicalCrafting]` | `enabled`, `allowRegularCrafting` | true, true |
| `[sequencedAssembly]` | `enabled`, `linkRange` (1 to 128), `autoRequest`, `tankCapacity` (1,000 to 1,000,000), `haltGrace` (ticks), `reclaimGrace` (ticks), `meNetworkChannels` | true, 16, true, 64,000, 100, 200, 7 |
| `[sequencedAssemblyMatrix]` | `enabled`, `craftTimePercent`, `guaranteedResults`, `autoRequest`, `meNetworkDrain`, `idleMeNetworkDrain`, `stressUnits`, `stressUnitsMinimum`, `minimumSpeed`, `craftTicks`, `tankCapacity`, `energyCapacity`, `chargeRate`, `meNetworkCharge`, `meNetworkChannels` | true, 100, false, true, 500, 10, 294,912, 8,192, 32, 5, 64,000, 1,000,000, 100,000, true, 15 |
