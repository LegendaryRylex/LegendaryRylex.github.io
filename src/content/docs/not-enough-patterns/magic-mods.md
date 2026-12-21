---
title: More magic mods
description: Mystical Agriculture, Occultism, Apothic Enchanting, Enchanted and Iron's Spells 'n Spellbooks.
sidebar:
  order: 11
---

Mystical Agriculture, Occultism and Apothic Enchanting are on both Minecraft versions. Enchanted and Iron's Spells 'n Spellbooks are 1.21.1 only. Each mod's settings are in `config/notenoughpatterns/nep-<mod id>.toml` on 1.21.1, with an `allow_<mod id>_module` master switch, and under `modules.<mod id>` in `nep-server.toml` on 26.1.2. See [Settings](/not-enough-patterns/settings/).

## Mystical Agriculture

![Infusion with Mystical Agriculture](/media/not-enough-patterns/magic-mysticalagriculture-01-infusion-altar.webp)

The Mystical Agriculture Encoding Module covers Infusion and Awakening patterns. Both altars hand the finished item to an Import Card, and the Infused Awakening Matrix replaces both.

### Infusion Altar

An Infusion Altar takes nine items at once: one in the altar and one on each of its eight pedestals. The Provider hands over the whole craft in one push, and the altar starts itself.

- Build the altar and its eight pedestals as Mystical Agriculture wants, since the pedestals are part of the machine.
- Put a Pattern Provider against any face of the altar and fill it with Infusion Patterns, and add an Import Card to the Provider, since the altar leaves its result in its own output slot.
- Infusion runs one craft at a time. Use the Matrix for volume.
- Encode with **+** on an infusion recipe. A plain Processing Pattern works when its inputs and output match exactly one recipe.

A push is refused and retried when the altar already holds an input or its output slot still holds a finished item.

### Awakening Altar

An Awakening Altar wants nine items across three kinds of block: the centre item in the altar, four ingredients on the Awakening Pedestals and four stacks of essence in the Essence Vessels. All nine arrive in one push.

- Build the altar with its four Awakening Pedestals and four Essence Vessels in Mystical Agriculture's ring.
- Put a Provider against any face and fill it with Awakening Patterns, and add an Import Card.
- The four essences are ingredients in the pattern, so the network sources them and the push fills the vessels. A vessel holds 40, which is one craft of the priciest recipe.
- The vessels must be empty when a pattern arrives. Essence left in them by hand blocks the push.
- Gear recipes carry the old item's data to the new one, but a request through the ME system gets a fresh, unenchanted item.

### Infused Awakening Matrix

One block that runs both altars with no pedestals, vessels or ring. It takes Infusion and Awakening Patterns, needs no Import Card, and takes no FE, since both processes cost time. Its only running cost is the ME network drain.

Four essence tanks replace the Essence Vessels. A tank is an item slot drawn as a bar. It takes one essence kind at a time, holds a stack and is free for any other essence once empty, so the same four tanks serve every awakening recipe. A tank holds 40 by default, and `essenceTankCapacity` raises it up to 512.

| Getting essence in | How |
|---|---|
| Automatically | With Auto-Request on, the Matrix pulls or requests what a queued craft needs |
| By hand | Drop essence into the input buffer, and it moves into a tank on its own |
| From a pipe or bus | Insert into any face like any other ingredient |

Full tanks never refuse a pattern. Essence a tank can't take waits in the input buffer and moves across when a craft drains a tank.

Settings in `[infusedAwakeningMatrix]`: `enabled`, `craftTimePercent` (100), `infusion`, `awakening`, `autoRequest`, `craftTicks` (20), `essenceTankCapacity` (40, range 40 to 512), `meNetworkDrain` (500), `idleMeNetworkDrain` (10) and `meNetworkChannels` (15).

## Occultism

![Rituals with Occultism](/media/not-enough-patterns/magic-occultism-01-ritual-pentacle.webp)

NEP puts Occultism's spirit work into ME autocrafting: spirit fire, crushing and crystallizing inside one Matrix, real working spirits fed from a Pattern Provider, and crafting and summoning rituals run on your own pentacle. The Occultism Encoding Module covers ritual patterns.

### Bound Spirit Matrix

One block that does the work of spirit fire, a crusher spirit and a crystallizer spirit.

- You bind it in a ritual on Occultism's afrit crafting pentacle, started with a bound Book of Binding for an afrit. The bowls hold an ME Molecular Assembler, four Matrix Circuitry, a Dimensional Matrix and two Spirit Attuned Crystals. The recipe viewer shows the ritual in full.
- Put a Pattern Provider on any face and fill it with plain Processing Patterns: one input item and the exact item the recipe makes. A crushing recipe that makes "any iron dust" makes one particular dust, and that is the one the pattern must name.
- It runs on ME network power alone and needs no FE or Import Card.
- Each recipe type (spirit fire, crushing, crystallizing) has its own switch. A disabled type's patterns are turned away, queued jobs of it stall and the recipe viewer refuses it.

Spirit fire takes 20 ticks per craft (`spiritFireCraftTicks`). What the Matrix is allowed to run depends on the Minecraft version.

:::note[Only on Minecraft 1.21.1]
The Matrix has no book slots. It has one slot for a Core and three for modules, and Spirit-Infused Books are not used in it.

- A Core scales the Matrix's stats and never decides which recipes it runs. The Foliot, Djinni, Afrit and Marid tiers each multiply the craft time down, and the higher tiers work several items in one go. Pulling the Core puts the Matrix back to base speed.
- Crushing and crystallizing run every recipe Occultism has for them at any Core tier.
- A Spirit Fire Module, a Crushing Module and a Crystallizing Module each unlock their recipe type while they sit in a module slot. Without the module, patterns of that type are turned away. The Use Modules setting turns this check off.
:::

:::note[Only on Minecraft 26.1.2]
The Matrix has no Core or module slots. It has two book slots on the right, the top one for a crusher book and the bottom one for a crystallizer book. Each takes one Spirit-Infused Book.

- Spirit fire needs no book.
- Crushing and crystallizing patterns are turned away without a book for that job.
- The book's spirit tier decides which recipes run, at that spirit's speed and output, as Occultism's own tier settings define them. A tier that works several items at once finishes that many queued crafts in one craft's time.
- Swapping in a weaker book leaves a queued craft it can no longer run waiting until a strong enough book is back.
:::

### Spirit-Infused Books

A spirit bound into a book for good. There are eight: a crusher and a crystallizer for each of the foliot, djinni, afrit and marid. Each has its own ritual, run on the crafting pentacle for that spirit's tier and started with a bound Book of Binding for that tier, which the ritual consumes. The bowls hold the same offerings Occultism's own ritual for summoning that spirit asks for, plus one empty Book of Binding. A book is a one-time cost and is never used up.

The cover keeps the colour of its spirit's Book of Binding, and the mark shows the job: an orange hammer for a crusher, a blue crystal for a crystallizer. On 26.1.2, shift-click a book in a Matrix screen to put it in the slot for its job. On both versions a Ritual Controller takes a book in its own slot, where only the tier counts, so a book of either job works.

### Ritual Controller

The Controller runs Occultism's crafting and summoning rituals on a pentacle you drew. It lays the ingredients into the sacrificial bowls, starts the ritual at the golden bowl and sends the result back to the Provider that ordered it.

- You bind it in a ritual on Occultism's foliot crafting pentacle, started with a bound Book of Binding for a foliot. The bowls hold an ME Pattern Provider, a Golden Sacrificial Bowl, an Engineering Processor, a Spirit Attuned Gem and two iesnium ingots.
- Draw the pentacle as Occultism's book describes, with enough sacrificial bowls for the rituals you want.
- Place the Controller within 4 blocks (`bowlRange`) of the golden bowl. The nearest golden bowl it can see is the one it drives.
- Put a Spirit-Infused Book in the book slot on the right. Any job will do, because only the spirit's tier matters.
- Put a Pattern Provider against the Controller and fill it with Ritual Patterns. It is an ME machine and takes up 7 channels by default.
- Keep every sacrificial bowl in the pentacle empty. The Controller only starts a ritual when it can lay out all the ingredients itself.

| Spirit | Pentacles | Speed |
|---|---|---|
| Foliot | Foliot crafting, summoning and possession | Normal |
| Djinni | Up to djinni, and Osorin's Unbound Calling | Faster |
| Afrit | Up to afrit, unbound afrit included | Faster still |
| Marid | Every pentacle, Ronaza's Contact included | Fastest |

Each tier above foliot adds 50 percent to the ritual's pace (`tierSpeedPercent`). A pattern for a stronger pentacle than the book allows is refused. The ritual still spends its own Book of Binding, which is one of the pattern's ingredients.

Encode with **+** on a ritual in JEI. Crafting, spirit-named, miner spirit and upgrade rituals encode, and so do summoning, possession and wild spirit rituals. A summoning pattern's output is the ritual's Flame of Automation, named after the ritual. The creature appears at the golden bowl and the flame returns to the network as proof the summoning ran. A Book of Calling the ritual hands out goes into ME storage. Familiar rituals and rituals that ask you to use an item during the ritual stay out.

### Spirit Provider

A bowl that hands a Pattern Provider's ingredients to your own working spirits and catches what they make before it reaches the ground.

- Place it where a crusher, crystallizer, smelter or trader spirit's work area covers it, and put a Pattern Provider against it, filled with plain Processing Patterns for that spirit's recipes.
- It only serves a spirit whose work area covers it, and only takes a pattern when a spirit nearby can work every one of its inputs.
- It sets out one stack at a time in its bowl. A spirit picks it up as it would a thrown item, and the result is taken back when the spirit finishes. A stack nobody collects within 30 seconds is taken back and set out again.
- It holds up to 8 crafts (`queueLimit`) and turns patterns away while full.
- Another mod's item collector in reach can grab a stack before the spirit does, and that craft never finishes. The Provider recognises a result by the item that went in, so two crafts from the same input at once share results.

## Apothic Enchanting

![Enchantment Infusion with Apothic Enchanting](/media/not-enough-patterns/magic-apothic_enchanting-01-enchanting-table.webp)

Apothic Enchanting's infusion recipes need the enchanting table to sit inside a window of Eterna, Quanta and Arcana. The Enchanting Table of the Raven is the one table whose stats are set in its GUI instead of gathered from shelves, so NEP dials it to whatever the recipe asks for internally without touching player-set values. The Apothic Enchanting Encoding Module covers it.

- Put a Pattern Provider against any face of the table. No bookshelves are needed, because the ring around it does nothing for an automated craft.
- No Import Card is needed. The craft finishes in one tick and the result goes straight to the Provider. Without one, any other inventory touching the table takes it, and with none the table drops it on top of itself.
- Only the Table of the Raven takes patterns.

Infusion encodes as an Enchanting Pattern. In a Pattern Encoding Terminal, pick an infusion recipe from JEI's Enchanting category and the input, the lapis and the experience fill in. The pattern carries the recipe's id, so a table runs exactly the recipe you encoded. A plain Processing Pattern with the same three inputs also works and is matched by its inputs.

Only infusion automates. Ordinary enchanting hands you three offers drawn from your enchantment seed, so it makes no fixed result. A recipe that makes more of its own ingredient, such as the built-in Echo Shard infusion that turns one shard into four, can't be requested, because AE2's crafting planner hides the item you asked for from its own calculation.

Infusion recipes are always the third offer, so they cost 3 lapis. The experience differs per recipe, and a pattern pays it in a stored form. Where a mod adds a fluid form of experience, the pattern asks for the first fluid carrying the `#c:experience` tag, charged by the millibucket. It falls back to Bottles o' Enchanting when no such fluid is loaded. Either payment runs a craft.

Settings in `[infusion]`: `enabled`, `experiencePerBottle` (70, range 1 to 1,000), `preferExperienceFluid` (true) and `millibucketsPerExperience` (20, range 1 to 1,000).

## Enchanted

:::note[Only on Minecraft 1.21.1]
Enchanted is not on 26.1.2.
:::

- **Distillery.** A Provider puts the clay jars in the jar slot and the other ingredients in the two top slots in one push, so the three-stack distilling recipes work.
- **Kettle Controller.** Place it facing a Kettle over a lit heat source. It fills the Kettle with water, adds the ingredients in recipe order once it boils, and bottles or collects the result. It takes water and glass bottles from the pattern or its ME network, and waits for altar power before a brew that needs it.

## Iron's Spells 'n Spellbooks

:::note[Only on Minecraft 1.21.1]
Iron's Spells 'n Spellbooks is not on 26.1.2.
:::

Alchemist Cauldron patterns come from JEI. Brews and potion mixes encode the reagent and the base fluid, with the brewed fluid and any byproduct as results. A Provider against the cauldron loads one brew at a time and waits while another craft's fluid or reagent is still inside. A pattern carries one kind of item and at most one fluid, and a potion mix takes one reagent per pattern. A brewed result stays in the cauldron for an Import Card. Fill and bottling patterns, such as an ink vial to 250 mB of ink, run at once in an empty cauldron and send everything to the ME network. Scroll recycling can fail and still use up the scroll, so it takes no pattern.
