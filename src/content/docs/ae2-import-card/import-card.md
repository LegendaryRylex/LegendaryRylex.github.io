---
title: The Import Card
description: Crafting, how the card collects results, cancelled jobs and the providers it works in.
sidebar:
  order: 2
---

Some machines finish a craft and keep the output in their own inventory instead of pushing it back into the network. Put an Import Card in the Pattern Provider that feeds such a machine and the Provider collects those results itself. The job completes without an extra import bus or pipe.

## Crafting

The Import Card is a shapeless recipe: one Advanced Card and one Crafting Unit. The recipe is not registered when Not Enough Patterns is installed, since that mod ships its own Import Card (see [Settings and optional mods](/ae2-import-card/settings/)).

## Using it

Open a Pattern Provider and put the card in its upgrade slot. Each Provider takes one card.

![Import Card in the Pattern Provider](/media/ae2-import-card/02-provider-gui.webp)

The card has no settings of its own. The card's page in the AE2 guide covers the same ground as this page.

## What it collects

The Provider remembers which pattern it dispatched, what it is still owed and which side it sent the pattern to.

- It collects only those results, from that side, up to the amount it is still waiting for.
- Ingredients staged in the same inventory for the next step are left alone.
- Other Providers' results are left alone. Two Providers working the same block never take each other's items.

Results are credited to the job that asked for them because the Provider that pushed is the Provider that collects.

## Cancelled jobs

When you cancel a job, the card keeps collecting for a short grace period, so results already in flight come back to the network. Each side collects its own, so a Provider feeding several machines gets one back from each.

The grace period is 200 ticks by default. It restarts every time the card collects something, and it starts only once the job has ended. While a job is running, the card waits for its results however long they take. See [Settings and optional mods](/ae2-import-card/settings/) to change the length.

## Where it works

The card fits AE2's own Pattern Provider, as a block and as a cable part. It also fits the providers other mods add. The card's tooltip lists the providers it works in.

![Supported pattern providers](/media/ae2-import-card/03-card-tooltip.webp)

- Advanced AE: the Advanced and Small Advanced Pattern Providers.
- ExtendedAE: the Extended Pattern Provider.

![ExtendedAE Pattern Provider](/media/ae2-import-card/04-extendedae-provider.webp)

:::note[Only on Minecraft 1.21.1]
The card also fits Expanded AE's Expanded Pattern Provider, MEGA Cells' MEGA Pattern Provider, Applied Create's Andesite and Brass Pattern Providers and the AE2 Draconic Fusion Autocrafter's ME Draconic Pattern Provider. The Draconic provider hands its jobs to a Fusion Crafting Core instead of an adjacent machine, so the card collects the finished result straight out of the core.
:::
