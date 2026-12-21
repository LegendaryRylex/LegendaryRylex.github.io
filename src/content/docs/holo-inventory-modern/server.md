---
title: Server and pack settings
description: Range, stack limit, loot containers, the blacklist and the single-slot whitelist.
sidebar:
  order: 3
---

## Range and stack limit

The server reports contents only within **Maximum Range** of you, and no more than **Maximum Stacks** distinct stacks per container. Both are in the server config (see [Settings](/holo-inventory-modern/settings/)).

## Loot containers

Unopened loot chests and loot minecarts stay hidden by default. Turn on **Show Loot Containers** and looking at one generates its loot for the viewer, as opening it would.

## Blacklist

A blacklisted block never reports its contents. Three ways to fill it:

- The **Blacklisted Blocks** list in the server config, as block ids.
- The block tag `holoinventorymodern:holo_view_blacklist` in a datapack.
- `/holoinventorymodern blacklist add <block>`, `remove <block>` and `list` in game.

`nep:arcane_lectern` is on the list by default.

## Single-slot whitelist

Containers with one slot are hidden unless they are whitelisted. Three ways to fill it:

- The **Single Slot Whitelist** list in the server config, as block ids.
- The block tag `holoinventorymodern:holo_view_whitelist` in a datapack.
- `/holoinventorymodern whitelist add <block>`, `remove <block>` and `list` in game.

## Commands

The list commands need operator permission (level 2). A block that is on a list only through its tag cannot be removed with `remove`, and the command says so.
