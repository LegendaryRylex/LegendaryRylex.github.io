---
title: Getting started
description: How NEP patterns are encoded and run, the Import Card, the Pattern Decoder and pattern conversion.
sidebar:
  order: 2
---

## How it works

Every integration is one autocrafting step. A pattern provider feeds the machine, then collects the result and marks the step done.

Each machine's section in this wiki names the block to point the provider at. It is sometimes the machine itself, and sometimes the block it works over, such as a Depot or a Crafting Core.

Every NEP mod section in the in-game AE2 Guide (open the guide and look for Not Enough Patterns) has a page per machine with setup diagrams, pattern encoding, troubleshooting and its settings. A section only appears while its mod is installed.

## Encoding a pattern

Look a recipe up in JEI and press the **+** button at a Pattern Encoding Terminal. The blank pattern comes back as the right NEP pattern, with the ingredients already worked out.

JEI has to be installed for the **+** button to work, including when you browse recipes with EMI.

Most NEP patterns also have a hand-encoding route. Set the terminal to processing mode, fill in the ingredients and result, and encode. When they fit exactly one recipe of a supported machine, the pattern comes back as the NEP pattern. When more than one recipe fits, the terminal falls back to a plain Processing Pattern.

Wireless terminals encode NEP patterns too, through AE2WTLib. See [AE2 add-ons and other mods](/not-enough-patterns/ae2-integration/).

## Import Card

The Import Card goes into a pattern provider and lets it collect its own results. Most modded machines leave a finished item in an output buffer instead of pushing it back, and the card closes that loop.

The provider remembers which recipe it still owes and which side it sent that pattern to. It collects only those exact results from that exact side, up to the amount it is still waiting for. Anything else in the inventory stays put, including the ingredients the provider just staged for a job in progress. Two providers working the same block never take each other's items.

A cancelled job keeps being collected for a short grace period, so results already in flight return to the network. The grace restarts each time the card collects something and only starts once the job has ended. While a job is live, the card waits for its results however long they take. The length is the `importCardGrace` setting, 200 ticks by default. See [Settings](/not-enough-patterns/settings/).

Machines that are ME devices themselves (every Matrix and most Controllers) return their results on their own and need no card.

## Pattern Decoder

The Pattern Decoder is a network block that a server can make NEP patterns depend on. While **Require Decoder** is on, a Pattern Encoding Terminal only encodes a mod's NEP patterns when a Decoder on the same network holds that mod's Encoding Module. The option is off by default, and while it is off every NEP pattern encodes as usual and the Decoder does nothing. The Decoder and its modules can't be crafted and are hidden from the recipe viewer while the option is off.

Open a Decoder to see where your network stands. Each module has its own slot, and hovering a slot names its state:

- **Active Module**: the slot glows green. The module is in and the Decoder is online.
- **Inactive Module**: the module is missing, or the Decoder has no power or channel.
- **Disabled in Config**: a red cross over the slot. The server does not gate that mod.
- **Mod Not Installed**: a black slot with a red cross.

Place the Decoder anywhere on the same ME network as your terminal. By default it takes up 1 channel and draws 5 AE per tick, and it only counts while it is powered and has its channel. Each module only fits its own slot, and several Decoders on one network add their modules together. A wireless terminal encodes whatever the Decoders on its linked network unlock while it is in range.

Encoding never fails because of a missing module. The terminal writes a plain AE2 Processing Pattern with the same ingredients and result, and tells you once per session, per mod, which module would have made it a NEP pattern. Patterns you already encoded keep working whether or not a Decoder is around.

Encoding Modules exist for Actually Additions, Apothic Enchanting, Ars Nouveau, Compact Crafting, Create, Draconic Evolution, Farmer's Delight, Farming for Blockheads, Hephaestus Forge, Ender IO, Malum, Mystical Agriculture, Occultism, Oritech and PneumaticCraft. On Minecraft 26.1.2 the Decoder covers the four integrations that version has.

## Pattern conversion

A NEP pattern can be crafted back into a plain AE2 Processing Pattern with the same ingredients and result. Put the pattern alone in a crafting grid and the Processing Pattern comes out. The option is `processingPatternConversion` and it is on by default.

You need it when:

- A pack has moved a recipe onto a machine that wants ordinary items in and items out.
- You are feeding the craft to something else, such as a packager or another mod's autocrafting block.
- An integration is switched off in the config and you still want the recipe automated.

The Processing Pattern carries the ingredients added together per item, and the result. Grid shape and ordering are dropped. It also remembers which recipe it came from. Put it in the pattern slot of a Pattern Encoding Terminal and press **Encode**, and you get the NEP pattern back without looking the recipe up again. Mechanical Crafting patterns are matched by their result instead, which works whenever a single recipe makes that result.

A pattern that keeps one of its ingredients will not convert. Deploying and Filling patterns hold a tool the machine gives back, and a Processing Pattern can't say so. Everything else converts, including every Matrix pattern.
