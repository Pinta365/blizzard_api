---
title: Characters and guilds
description: Realmless character names, when characters appear in the API, media, and guilds.
---

*Last checked 2026-12-01.*

## Names

Characters have a first name and a surname, unique across the region. The API looks them up by `{name}-{surname}` in lowercase, without a realm:

```ts
const profile = await client.wowForever.characterProfile("Anduin", "Wrynn");
const gear = await client.wowForever.characterEquipments("Anduin", "Wrynn");
```

The library builds the slug and URL-encodes it, so names with accents work as they are (`"Pröudmoore"`). Every slug seen so far follows the rule, including names like `sédexus-shimizu`.

The profile has `surname` and `ruleset` instead of `realm`. `active_spec` is absent. `active_title` is there only when the character has chosen a title. `average_item_level` and `equipped_item_level` are missing on some characters, even with items equipped, so the types make them optional.

## When characters appear

A character only appears in the API **from level 10, and only after logging out** at that level. Before that, every character endpoint returns 404, while the account summary (with a user token) already lists the character.

The profile updates on logout, usually within seconds. All values are a snapshot of that moment: the level, gear and [statistics](04-character-statistics.md) as they were when the character logged out.

The account summary is cached separately. It can show an older level than the profile, from minutes to many hours behind.

A character's endpoints also return 404 when the player has turned off **Community Sites and Apps** in their Battle.net account settings (Privacy, Game Data & Profile), even though the character still shows in guild rosters. This was reported on the API forum.

## Hunter pets

`characterHunterPets` lists a hunter's pets: name, level, creature, slot and which one `is_active`. For other classes it returns 404.

```ts
const { hunter_pets } = await client.wowForever.characterHunterPets("Anduin", "Wrynn");
```

## Character media

`characterMedia` returns the usual assets: `avatar`, `avatar-sd`, `main-raw` and `main-sd-raw`, served from `render.worldofwarcraft.com/forever-{region}/`.

Media appears well after the profile. It can return 404 for many hours, in some cases more than a day, after the character is first served. If the profile works and media doesn't, try again later.

## Guilds

Guilds are realmless too: one slug per region, the guild name in lowercase with spaces as hyphens.

```ts
const guild = await client.wowForever.guild("my-guild");
const roster = await client.wowForever.guildRoster("my-guild");
```

A guild has a `ruleset` instead of a realm. The roster lists every member, including characters below level 10, with `name`, `surname`, `slug`, `level`, class, race and faction.

Some guilds have a `crest` (seen from mid-November); others don't yet. The achievement totals are absent, and `guildActivity` is empty, so far.

## Collections

The character collection endpoints leave out `mounts`, `pets` and `toys` when the character has none; the types make them optional.

## Level 60 characters

Checked on 13 level 60 characters, on Normal and PvP, in EU and US:

- **Specializations**: two specialization groups (dual specialization), one of them `is_active`, with talent points spread over several trees.
- **Equipment**: ammunition is equipped in an `AMMO` slot. It has a `weapon` with only `damage` (no `attack_speed` or `dps`) and no `quantity`.
- **Professions**: a primary profession can have a `specialization`, such as `{ name: "Gnomish Engineer" }`.
- **PvP summary**: `pvp_map_statistics` lists battlegrounds played, won and lost, once the character has played one. `pvp_rank` is 0.
- **Encounters**: `characterEncounterRaids` and `characterEncounterDungeons` are empty, even at level 60.
- **Titles** appear on some characters (one or two each); most have none yet. A chosen title is the profile's `active_title`.
- **PvP ranks**: some characters have a `pvp_rank` above 0.
- **Poisons**: a weapon enchantment from a rogue poison has `charges`. Its `display_string` contains raw game text, e.g. `Instant Poison VI (85 |4Charge:Charges;)`.
