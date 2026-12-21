---
title: Settings and optional mods
description: The grace period setting and the mods the card adds support for.
sidebar:
  order: 3
---

## Settings

**Import Card Grace (Ticks)** (`importCardGrace`) is in the server config. It sets how many ticks an Import Card keeps collecting a result the network has stopped waiting for. This is what returns items already sent to a machine when a job is cancelled partway through.

- Default: 200. Range: 0 to 24000.
- The clock restarts every time the card collects something, so a run of results still in flight all come back.
- 0 gives a cancelled job a single collection attempt and nothing more.

## Optional mods

- **Advanced AE** and **ExtendedAE**: the card fits their pattern providers, on both game versions.
- **Expanded AE**, **MEGA Cells**, **Applied Create** and **AE2 Draconic Fusion Autocrafter**: the card fits their pattern providers on 1.21.1.
- **Not Enough Patterns**: it ships the same card. With both installed, AE2 Import Card stands aside: it registers no item or recipe and applies none of its changes. Cards already installed in providers and imports still pending carry over when either mod is added or removed.
