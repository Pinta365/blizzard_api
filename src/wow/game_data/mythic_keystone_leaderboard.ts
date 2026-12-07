import type { ApiContext } from "../../shared/index.ts";
import type { KeyId, KeyNameId, LinkSelfHref, LocalizedString, NameId } from "../../shared/index.ts";

export interface MythicKeystoneLeaderboards extends LinkSelfHref {
    current_leaderboards?: KeyNameId[];
}

export interface MythicLeaderboardRating {
    color: {
        r: number;
        g: number;
        b: number;
        a: number;
    };
    rating: number;
}

export interface MythicKeystoneLeaderboard extends LinkSelfHref {
    map: NameId;
    period: number;
    period_start_timestamp: number;
    period_end_timestamp: number;
    connected_realm: {
        href: string;
    };
    leading_groups: {
        ranking: number;
        duration: number;
        completed_timestamp: number;
        keystone_level: number;
        mythic_rating?: MythicLeaderboardRating;
        members: {
            profile: {
                name: string;
                id: number;
                /** The character's URL slug. Absent in data from before December 2026, and in Classic. */
                slug?: string;
                realm: {
                    key: {
                        href: string;
                    };
                    id: number;
                    slug: string;
                };
            };
            faction: {
                type: string;
            };
            specialization: KeyId;
        }[];
    }[];
    keystone_affixes: {
        keystone_affix: KeyNameId;
        starting_level: number;
        max_level?: number;
    }[];
    map_challenge_mode_id: number;
    name: LocalizedString;
}

/**
 * Returns an index of Mythic Keystone Leaderboard dungeon instances for a connected realm.
 *
 * @param connectedRealmId - The unique identifier for the connected realm
 * @returns A promise that resolves to an object representing an index of Mythic Keystone Leaderboard dungeon instances for a connected realm.
 */
export async function mythicKeystoneLeaderboards(
    ctx: ApiContext,
    connectedRealmId: number,
): Promise<MythicKeystoneLeaderboards> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/connected-realm/${connectedRealmId}/mythic-leaderboard/index`,
        namespace: "dynamic",
    }) as MythicKeystoneLeaderboards;
}

/**
 * Returns a weekly Mythic Keystone Leaderboard by period.
 *
 * @param connectedRealmId - The unique identifier for the connected realm
 * @param dungeonId - The unique identifier for the dungeon
 * @param period - The unique identifier for the period
 * @returns A promise that resolves to an object representing details about a weekly Mythic Keystone Leaderboard by period.
 */
export async function mythicKeystoneLeaderboard(
    ctx: ApiContext,
    connectedRealmId: number,
    dungeonId: number,
    period: number,
): Promise<MythicKeystoneLeaderboard> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/connected-realm/${connectedRealmId}/mythic-leaderboard/${dungeonId}/period/${period}`,
        namespace: "dynamic",
    }) as MythicKeystoneLeaderboard;
}
