---
title: Settings
description: The config files, the per-mod module switches and the general options, with defaults and ranges.
sidebar:
  order: 13
---

Every option also shows in the in-game config screen with a tooltip. Machines and items turned off in the config leave JEI and read "Disabled in config" on their tooltip, and they come back as soon as you turn them on again.

## Files

:::note[Only on Minecraft 1.21.1]
The config is split across `config/notenoughpatterns/`:

- `nep-general.toml` for everything outside one integration.
- `nep-client.toml` for client settings.
- One `nep-<mod id>.toml` per integration, which only appears when that mod is installed.

Settings from an older `nep-server.toml` and `nep-client.toml` carry over on first launch, and the old files are renamed to `.migrated`. Per-world overrides in `serverconfig` need moving by hand.
:::

:::note[Only on Minecraft 26.1.2]
There is one server config, `nep-server.toml`, with a `[modules.<mod id>]` section for each integration and the general sections beside it. Its general sections are `patterns`, `machines`, `machineHub`, `patternDecoder`, `provider` and `debug`. The Matrix Assembler, Cores and Modules are not on 26.1.2, so `matrixProgression` and `matrixAssembler` are not in that file.
:::

## Module switches

Every integration has an `allow_<mod id>_module` master switch (for example `allow_create_module`). When it is off, every module of that mod is disabled regardless of its own toggle. Inside the mod's file, each machine or recipe type has its own `enabled` or named toggle. A disabled integration stops encoding patterns and stops providers pushing to those machines, and patterns already encoded resume working when it is switched back on.

Most Matrices and Controllers also have these options, named the same wherever they appear:

- `craftTimePercent`: length of a craft as a percentage of the base time (default 100, range 1 to 10,000).
- `autoRequest`: lets the machine request missing ingredients from the network (default true).
- `meNetworkDrain` and `idleMeNetworkDrain`: AE per tick while working and while idle. Matrices default to 500 and 10.
- `meNetworkChannels`: channels the machine takes up. Matrices default to 15, Controllers mostly to 7. The value is read when the machine joins a network, so a change needs a world reload. A value above 8 has to pass through dense cables, and 0 takes up no channels.

The mod-specific options are listed on each mod's page.

| Mod | 1.21.1 file | Master switch |
|---|---|---|
| Actually Additions | `nep-actuallyadditions.toml` | `allow_actuallyadditions_module` |
| Apothic Enchanting | `nep-apothic_enchanting.toml` | `allow_apothic_enchanting_module` |
| Ars Nouveau | `nep-ars_nouveau.toml` | `allow_ars_nouveau_module` |
| Compact Crafting | `nep-compactcrafting.toml` | `allow_compactcrafting_module` |
| Create | `nep-create.toml` | `allow_create_module` |
| Create Crafts & Additions | `nep-createaddition.toml` | `allow_createaddition_module` |
| Create: The Factory Must Grow | `nep-tfmg.toml` | `allow_tfmg_module` |
| Draconic Evolution | `nep-draconicevolution.toml` | `allow_draconicevolution_module` |
| Enchanted | `nep-enchanted.toml` | `allow_enchanted_module` |
| Ender IO | `nep-enderio.toml` | `allow_enderio_module` |
| Excessive Utilities | `nep-excessive_utilities.toml` | `allow_excessive_utilities_module` |
| Farmer's Delight | `nep-farmersdelight.toml` | `allow_farmersdelight_module` |
| Farming for Blockheads | `nep-farmingforblockheads.toml` | `allow_farmingforblockheads_module` |
| Hephaestus Forge | `nep-hephaestus.toml` | `allow_hephaestus_module` |
| Hostile Neural Networks | `nep-hostilenetworks.toml` | `allow_hostilenetworks_module` |
| Immersive Engineering | `nep-immersiveengineering.toml` | `allow_immersiveengineering_module` |
| Industrial Foregoing | `nep-industrialforegoing.toml` | `allow_industrialforegoing_module` |
| Iron's Spells 'n Spellbooks | `nep-irons_spellbooks.toml` | `allow_irons_spellbooks_module` |
| Irregular Implements | `nep-irregular_implements.toml` | `allow_irregular_implements_module` |
| Just Dire Things | `nep-justdirethings.toml` | `allow_justdirethings_module` |
| Malum | `nep-malum.toml` | `allow_malum_module` |
| Mekanism | `nep-mekanism.toml` | `allow_mekanism_module` |
| Mystical Agriculture | `nep-mysticalagriculture.toml` | `allow_mysticalagriculture_module` |
| NauTec 2 | `nep-nautec.toml` | `allow_nautec_module` |
| Occultism | `nep-occultism.toml` | `allow_occultism_module` |
| Oritech | `nep-oritech.toml` | `allow_oritech_module` |
| PneumaticCraft | `nep-pneumaticcraft.toml` | `allow_pneumaticcraft_module` |

## General options

These are in `nep-general.toml` on 1.21.1 and in `nep-server.toml` on 26.1.2.

### Patterns and machines

| Section | Option | Default | What it does |
|---|---|---|---|
| `[patterns]` | `processingPatternConversion` | true | Lets a NEP pattern be crafted back into a plain Processing Pattern, one pattern per crafting grid. Patterns that keep an ingredient, such as Deploying and Filling, are refused. |
| `[machines]` | `manualCrafting` | true | Lets you start a recipe from a machine's own screen with the recipe viewer's transfer button. When off, a machine only crafts what a pattern provider pushes. |
| `[provider]` | `importCardGrace` | 200 | Ticks an Import Card keeps collecting a result the network has stopped waiting for, range 0 to 24,000. At 0 a cancelled job gets a single collection attempt. |

### Machine Hub

Section `[machineHub]`.

| Option | Default | Range | What it does |
|---|---|---|---|
| `enabled` | true | | When off, a placed Hub keeps its links but offers no storage. |
| `linkRange` | 16 | 1 to 64 | Maximum distance in blocks between the Hub and a linked inventory. It also limits the scan. |
| `maximumLinks` | 24 | 1 to 64 | How many inventories one Hub may link, and how many a scan may propose. |
| `scanBudget` | 128 | 4 to 1,024 | How many blocks the scan may walk before it stops. |
| `casingDepth` | 3 | 0 to 8 | How many plain blocks in a row the scan may cross between machine parts. 0 follows machine parts only. |
| `scanWhitelist` | empty | | Blocks the scan always treats as machine parts, as `modid:block` ids or a mod id pattern such as `modid:*`. |
| `scanBlacklist` | empty | | Blocks the scan never walks through or proposes. It wins over the whitelist. The `nep:machine_hub/blocked` tag ships with common storage and terrain blocks. |
| `linkBlacklist` | empty | | Blocks a Hub never links, even from a Linker plan. The scan can still pass through them. |
| `meNetworkChannels` | 11 | 0 to 128 | Channels the Hub takes up. |
| `meNetworkChannelsPerLink` | 1 | 0 to 128 | Extra channels for each linked inventory. |

### Pattern Decoder

Section `[patternDecoder]`.

| Option | Default | Range | What it does |
|---|---|---|---|
| `requireDecoder` | false | | Makes NEP patterns depend on a Pattern Decoder with the mod's Encoding Module on the network. |
| `meNetworkChannels` | 1 | 0 to 128 | Channels a Decoder takes up. Read when the Decoder joins a network. |
| `idleMeNetworkDrain` | 5 | 0 to 1,000,000 | AE per tick a Decoder draws. Read when the Decoder joins a network. |
| `[patternDecoder.mods]` | true each | | One toggle per integration. Off means that mod's patterns encode as usual, without a module. |

### Matrices and the Assembler

:::note[Only on Minecraft 1.21.1]
These sections do not exist on 26.1.2.
:::

| Section | Option | Default | What it does |
|---|---|---|---|
| `[matrixProgression]` | `useCores` | true | Whether Matrices take Cores. Off means every Matrix runs at its top tier. |
| `[matrixProgression]` | `useModules` | true | Whether Matrices need Modules. Off means every Matrix runs every recipe type it supports. |
| `[matrixAssembler]` | `enabled` | true | Whether the Matrix Assembler exists. |
| `[matrixAssembler]` | `energyCapacity` | 2,000,000 | Internal energy buffer in FE, range 1,000 to 2,147,483,647. |
| `[matrixAssembler]` | `maxEnergyInput` | 100,000 | FE accepted per tick, range 1 to 2,147,483,647. |
| `[matrixAssembler]` | `fluidCapacity` | 16,000 | Capacity of each fluid tank in mB, range 1,000 to 1,000,000. |
| `[matrixAssembler]` | `craftTimePercent` | 100 | Craft length as a percentage of the recipe's time, range 1 to 10,000. |

### Debug

Section `[debug]`, option `verbose_logging` (default false). It logs diagnostics to the server log at INFO level, such as every pattern provider push to a machine and why it was accepted or rejected.

### Client

:::note[Only on Minecraft 1.21.1]
`nep-client.toml` holds `dark_guis` (default false), which gives every NEP screen darker panels and light text. It is the same switch as the NEP Dark GUIs pack in the Resource Packs screen.
:::
