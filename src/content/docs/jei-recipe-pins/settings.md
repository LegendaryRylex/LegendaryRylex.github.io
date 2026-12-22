---
title: Keybinds and settings
description: Every key the mod adds, the client settings and what each optional mod adds.
sidebar:
  order: 5
---

## Keybinds

All keys are in Controls under JEI Recipe Pins, and all start unbound.

| Key | Action |
| --- | --- |
| Show/Hide Pinned Recipes | Hides or shows every pin. Works in a screen and in the world. |
| Edit Pinned Recipes Layout | Opens the layout editor. Only while no screen is open. |
| Reset Pinned Recipe Layout | Moves every pin back to the top left. Only while no screen is open. |

## Settings

The options are in `config/jeirecipepins-client.toml` and on the mod's configuration screen. They group under Display, Pins and Highlight, and are the same on 1.21.1 and 26.1.2.

### Display

- **Show In World** (`show_in_world`): draws pinned recipes over the world while no screen is open. Default on.
- **In-World Scale** (`in_world_scale`): the size of pins over the world relative to their size inside a screen. Default 1.0, range 0.25 to 2.0.
- **Top Gap** (`top_gap`): pixels kept free above the first pin. Default 24, range 0 to 200.
- **Left Gap** (`left_gap`): pixels kept free to the left of pins. Default 4, range 0 to 200.

### Pins

- **Maximum Pins** (`max_pins`): how many recipes can be pinned at once. Pinning one more unpins the oldest. Default 3, range 1 to 10.
- **Per World** (`per_world`): keeps a separate set of pins for every world and server instead of one shared set. Default on.

### Highlight

- **Container Slots** (`container_slots`): tints the slots of an open container that hold an input of a pinned recipe. Default on.
- **Missing Inputs** (`missing_inputs`): tints the inputs of a pinned recipe that are neither in your inventory nor in the open container. Default on.

## Optional mods

JEI is required.

- **Applied Energistics 2**: Network stock counts towards pinned inputs, and matching ME terminal entries are highlighted.
- **Integrated Terminals**: The storage terminal's grid is tinted, and items in its network count as found.
- **FTB Library**: Pins move clear of its sidebar buttons.
- **NEI Features for JEI**: Its item keys work on pinned ingredients, and the show/hide button sits after its buttons. 1.21.1 only.
