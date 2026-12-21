---
title: Upgrading
description: Changes that may need code changes, per version.
---

## From 0.8 to 0.9

- In locales other than English, entries without a translation return `name: null` (see [Regions and locales](01-clients.md#regions-and-locales)). The `name` of references (`KeyNameId`, `NamedRef`, `KeyName`, `NameId`) and the observed fields of game data entries (for example `Mount.name`, `Item.name`, `Spell.name`, `Quest.title`, `Achievement.name` and `description`, `Realm.name`) are now `LocalizedName` (`string | null`). Code that uses them as strings must handle `null`.
- `Spell.description` is `null` for spells without a description, in every locale.
- 0.9.1: `Item.preview_item.weapon.attack_speed` and `dps` are optional, because ammunition has neither. `Item.preview_item.spells[].description` can be `null`.
- 0.9.1: Retail characters and guilds have an optional `slug`, and `CharacterStatistics` has optional `movement_speed`, `stagger`, `speed.value` and `avoidance.value`. The API only returns the new character statistics for characters that have logged in since December 2, 2026. Classic does not return these fields.
- 0.9.2: `CharacterEquipment.equipped_items[].requirements` has an optional `ability`, for items that require a known spell, such as Gnome Engineer.
- 0.9.3: StarCraft II `Sc2LadderTeamMember.favoriteRace`, `Sc2LadderTeam.mmr` and `Sc2LegacyLadder.ladderMembers[].favoriteRaceP1` are optional, because the API leaves them out for some ladder entries.

## From 0.7 to 0.8

- New `wowForever` client for WoW: Forever (see the [Forever notes](../02-forever/_index.md)).
- Retail `Item.preview_item.stats`, `requirements` and `durability` are optional: the API omits them for items without them, such as companion pets.
- 0.8.3: `Item.preview_item.binding` and `requirements.level` are optional, because recipe items have neither.
- 0.8.8: `ForeverCharacterProfile.average_item_level` and `equipped_item_level` are optional.

## From 0.6 to 0.7

- More response fields that only some characters, players or brackets have are now optional. Among them: `active_spec`, `guild_crest`, `current_mythic_rating`, `PvpSeasons.current_season`, `PvpSeasonLeaderboard.entries` (omitted for empty brackets), StarCraft II `clanName`/`clanTag`, and the Diablo III hero `followers`, `legendaryPowers` and `seasonCreated`.

## From 0.5 to 0.6

- A locale is always sent: when `locale` is not set, the region's main locale is used. Localized fields are therefore always strings, and the types say so. Before, omitting `locale` returned an object with every locale.
- Response types were checked against live responses and corrected. Fields that only some characters have are now optional.
- The Classic clients return `Classic*` types (e.g. `ClassicCharacterProfile`, from `/wow-classic`) where fields that only Retail returns are optional. The Retail types keep those fields required.
- `hearthstone.metadata(type)` is typed per type: `metadata("sets")` returns `MetadataSet[]`.

## From 0.4 to 0.5

- `wowClassic` now targets Classic **progression**. For Classic Era realms, use `wowClassicEra`.
- `mythicRaidLeaderboard(raid, faction)` takes a raid slug and `"alliance"` or `"horde"`, e.g. `("uldir", "alliance")`.
- `pvpSeasonLeaderboard(seasonId, bracket)` takes a bracket name, e.g. `"3v3"` or `"shuffle-overall"`.
- `wow`, `hearthstone` and the other namespaces are plain objects. Import types from the game entry points (see [Types and links](02-types-and-links.md)).
- Some types were renamed to remove duplicates. For example, entries of the character collections are now `CollectedMount`, `CollectedPet`, `CollectedToy` and `CollectedHeirloom`.
