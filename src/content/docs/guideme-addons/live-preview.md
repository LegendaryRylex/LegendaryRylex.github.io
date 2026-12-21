---
title: Live preview
description: Edit a guide's pages on disk and see each save in game, for every guide at once.
sidebar:
  order: 11
---

Live preview reads a guide's pages straight from a folder on disk and reloads the open page each time you save a file there. GuideMe already does this for one guide with a Java argument, `-Dguideme.<namespace>.<path>.sources=<folder>`. Live preview does it for every guide in the pack from one client setting, and turns on and off while the game runs.

## Turning it on

Turn on **Live Preview** in GuideMe Addons' config screen, or set `live_preview = true` in `config/gmaddons-client.toml`. It takes effect within a second, with no restart.

A guide is watched straight away when its pages are in one of these folders:

- `kubejs/assets/<namespace>/<guide folder>/`
- `resourcepacks/<pack>/assets/<namespace>/<guide folder>/`, for an unzipped resource pack that is turned on, the top one first

The guide folder is where the guide's pages sit in its assets. For a guide defined with `guide.json` it is `guides/<namespace>/<path>`, so `modpack:guide` is read from `kubejs/assets/modpack/guides/modpack/guide/`.

A toast says how many guides it is watching when it turns on, and another says when it turns off. The log names each guide it watches and the folder: `Live preview on for guide modpack:guide from ...`. A folder made after live preview is on is picked up at the next F3+T.

## Other folders

**Live Preview Folders** (`live_preview_sources`) points a guide at any folder. Use it for a guide that isn't found on its own, such as a mod's guide while you work on its source. Each entry is `<guide id>=<folder>`:

```toml
live_preview_sources = ["ae2:guide=../AE2/guidebook"]
```

A relative folder starts at the game folder. The folder holds `index.md` and the guide's other pages, with translations in `_<language>` folders, the same layout as in the assets. An entry wins over a folder found on its own.

## How it behaves

- Saving a page reloads it in the open guide, and a new page shows up as soon as it is saved.
- Saving the guide's `theme.json` or an image in the folder reloads the open page and its navigation menu too.
- Pages from the folder replace the guide's own pages with the same id. Pages that are only in the guide's assets stay.
- Turning it off goes back to the guide's own pages straight away.
- F3+T keeps it on, and an open guide stays on its page.
- A guide already set up with the Java argument keeps it, and live preview leaves that guide alone.
