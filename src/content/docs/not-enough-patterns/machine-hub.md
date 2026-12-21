---
title: Machine Hub
description: Present a multiblock's separate hatches and ports to a pattern provider as one inventory, and set it up with the Linker.
sidebar:
  order: 3
---

The Machine Hub stands in front of a machine whose inventories are spread over several blocks. Link its hatches, ports and buffers to the Hub, put a Pattern Provider against the Hub, and the whole machine looks like one inventory to your network.

![Machine Hub](/media/not-enough-patterns/core-01-machine-hub.webp)

## What it solves

A pattern provider pushes a whole pattern into one inventory and never splits a recipe across two. A multiblock built from an item hatch here, a fluid hatch there and an output hatch somewhere else has no single place for a recipe that wants three items and a bucket. The Hub is that place. It takes the whole pattern and hands each ingredient to whichever linked inventory will take it.

## Setting one up

1. Place the Hub touching the machine, and put a Pattern Provider against the Hub.
2. Open the Hub and press **Scan**. It walks outward through the machine, links everything that holds items or fluids, and guesses whether each one takes ingredients or gives results.
3. Check the guesses. Each row has an arrow you click to cycle its role (shift-click to cycle back), a gear that opens the link's settings, and a cross that un-links it. Twelve rows show at a time.

Scanning again keeps what you configured for a machine it finds a second time. A link you remove with the cross stays out of later scans until you press **Un-link everything** or link that block again with the Linker. The `?` at the top right of the screen opens the in-game guide page. Every NEP machine has it in the same corner.

The scan spreads from block to touching block, so it only finds parts of the machine the Hub is up against. It crosses freely through machine parts, meaning modded blocks that carry a block entity, once that block's mod has shown the scan a part of the machine. A formed multiblock the Hub can tell apart from its neighbours ends the walk at its edge. A vanilla block entity only counts when it holds something and stands directly against the Hub. Chests, barrels and shulker boxes are never picked up by a scan, so link those with the Linker if you mean to.

Everything else is casing. The scan steps through casing for a short run at a time (`Casing Depth`), only when it belongs to a mod the scan already trusts or the run starts against the Hub itself. The scan turns back at anything on an ME network, so the Provider feeding the Hub is never picked up. Reach is capped by `Link Range` and total work by `Scan Budget`.

## Linker

Use the Linker when the scan gets something wrong, or when the machine sits among inventories you do not want touched.

- Use it in the air, or sneak and use it on a block, to cycle its role between input, output and both. The action bar shows the current role.
- Use it on each block you want, then use it on the Hub to apply the whole plan at once. That replaces every link the Hub had.
- Sneak and use it in the air to clear the plan.
- Use it on an already planned block to take that block back out.
- If the Linker is set up for another machine, use it on the Hub first to switch it back.

Look at a linked Hub, or use it, to see its links. Green lines run to inputs, red lines to outputs and yellow lines to everything else.

The Linker also sets up several NEP Controllers, such as the Sequenced Assembly Controller, the Pressure Chamber Controller and the Particle Collision Controller. Each of those sections says which blocks to tag.

Sneak and use a wrench on a Hub to take it back once it is set up. The Hub goes into your inventory with every link and every setting, and placing it again restores each link still in range. Breaking the Hub instead gives you a plain one with nothing remembered.

## Input and output

- **Input** inventories receive ingredients. Nothing is ever taken back out of one, so a provider can't undo its own delivery halfway through a craft.
- **Output** inventories are never pushed into. The Hub empties them into your network a few times a second, through whatever it stands against, which is normally the Provider feeding it. No Import Card or Storage Bus is needed.
- **Input and output** is for a machine that keeps ingredients and results in the same inventory, such as a furnace-shaped block. Give such a link a return filter that names only what the machine produces, or the Hub hands the ingredients straight back.

The Hub takes nothing out of a machine before the network has agreed to take it. A network with no room leaves results in the machine, and the Hub's screen says so in red, as it does when no network is against it. Every linked inventory is readable through the Hub, which is what Blocking Mode reads to decide the machine is busy.

## Link settings

The gear on a row opens that link. It turns gold once a link carries anything other than defaults.

- **Role**: the same setting as the arrow on the row.
- **Face**: which side of the machine the Hub reaches through. **Any** (the default) uses the block's un-sided inventory and ignores per-face slot rules. A named face gets exactly what a pipe on that side would get.
- **Priority**: which link fills first when several would accept the same thing. Higher goes first, and ties keep list order. Hold Shift to step by ten.
- **Insert filter** and **return filter**: what may be pushed into the link and what may be pulled out. Each holds nine entries and has its own **Allow** or **Deny** mode. An empty filter allows everything in either mode.

Set a filter slot by clicking it with something on your cursor. Click it empty-handed, or right-click it, to clear it. With JEI you can drag an item or fluid straight from the ingredient list. A filter a link's role never uses is greyed out and refuses a drag.

## What it does not do

The Hub moves items and fluids and nothing else. It does not know recipes, check that the structure is built, supply power or wait for a craft to finish.

It is a real device on the ME network, so it needs power and channels. By default it takes up 11 channels plus 1 for each linked inventory (`meNetworkChannels` and `meNetworkChannelsPerLink`). Anything above 8 needs a dense cable with an ME Controller behind it. A Hub that can't claim all of its channels goes offline and offers no storage, and its screen says so.

It can't invent an inventory either. A machine whose parts expose nothing has nothing to link.

For machines NEP drives directly, such as the Immersive Engineering Arc Furnace, the Hub hands each pattern that machine takes to it whole and sends any other pattern to the Hub's remaining inputs as raw items and fluids.

## Related settings

The `[machineHub]` section of the general config holds `enabled`, `linkRange`, `maximumLinks`, `scanBudget`, `casingDepth`, `scanWhitelist`, `scanBlacklist`, `linkBlacklist` and the two channel options. See [Settings](/not-enough-patterns/settings/).

The block tags `nep:machine_hub/parts`, `nep:machine_hub/blocked` and `nep:machine_hub/unlinkable` do the same as the whitelist, blacklist and link blacklist from a datapack.
