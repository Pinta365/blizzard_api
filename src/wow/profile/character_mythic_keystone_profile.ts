import type { ApiContext } from "../../shared/index.ts";
import type { Character, Href, KeyId, KeyNameId, LinkSelfHref } from "../../shared/index.ts";

export interface MythicRating {
    color: {
        r: number;
        g: number;
        b: number;
        a: number;
    };
    rating: number;
}

export interface MythicKeystoneMemberCharacter {
    name: string;
    id: number;
    /** The character's URL slug. Absent in data from before December 2026, and in Classic. */
    slug?: string;
    realm: {
        key: Href;
        id: number;
        slug: string;
    };
}

export interface MythicKeystoneBestRun {
    completed_timestamp: number;
    duration: number;
    keystone_level: number;
    keystone_affixes: KeyNameId[];
    members: {
        character: MythicKeystoneMemberCharacter;
        specialization: KeyNameId;
        race: KeyNameId;
        equipped_item_level: number;
    }[];
    dungeon: KeyNameId;
    is_completed_within_time: boolean;
    mythic_rating: MythicRating;
    map_rating: MythicRating;
}

export interface CharacterMythicKeystoneProfile extends LinkSelfHref {
    current_period: {
        period: KeyId;
        best_runs?: MythicKeystoneBestRun[];
    };
    seasons: KeyId[];
    character: Character;
    /** Absent until the character has earned a rating in the current season. */
    current_mythic_rating?: MythicRating;
}

export interface CharacterMythicKeystoneSeasonDetails extends LinkSelfHref {
    season: KeyId;
    best_runs: MythicKeystoneBestRun[];
    character: Character;
    /** Absent for seasons in which the character earned no rating. */
    mythic_rating?: MythicRating;
}

/**
 * Returns the Mythic Keystone profile index for a character.
 *
 * @param realmSlug - The slug of the realm.
 * @param characterName - The lowercase name of the character.
 * @returns A promise that resolves to an object representing a Mythic Keystone profile.
 */
export async function characterMythicKeystoneProfile(
    ctx: ApiContext,
    realmSlug: string,
    characterName: string,
): Promise<CharacterMythicKeystoneProfile> {
    return await ctx.request({
        method: "GET",
        url: `/profile/wow/character/${realmSlug}/${characterName}/mythic-keystone-profile`,
        namespace: "profile",
    }) as CharacterMythicKeystoneProfile;
}

/**
 * Returns the Mythic Keystone season details for a character.
 *
 * Returns a 404 Not Found for characters that have not yet completed a Mythic Keystone dungeon for the specified season.
 *
 * @param realmSlug - The slug of the realm.
 * @param characterName - The lowercase name of the character.
 * @param seasonId - The lowercase name of the character.
 * @returns A promise that resolves to an object representing a Mythic Keystone season details.
 */
export async function characterMythicKeystoneSeasonDetails(
    ctx: ApiContext,
    realmSlug: string,
    characterName: string,
    seasonId: number,
): Promise<CharacterMythicKeystoneSeasonDetails> {
    return await ctx.request({
        method: "GET",
        url: `/profile/wow/character/${realmSlug}/${characterName}/mythic-keystone-profile/season/${seasonId}`,
        namespace: "profile",
    }) as CharacterMythicKeystoneSeasonDetails;
}
