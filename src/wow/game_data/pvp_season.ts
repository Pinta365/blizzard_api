import type { ApiContext } from "../../shared/index.ts";
import type { Href, KeyId, KeyNameId, LinkSelfHref, TypeName } from "../../shared/index.ts";

export interface PvpSeasons extends LinkSelfHref {
    seasons: KeyId[];
    /** Absent when there is no active PvP season (between seasons). */
    current_season?: KeyId;
}

export interface PvpSeason extends LinkSelfHref {
    id: number;
    leaderboards: {
        href: string;
    };
    rewards: {
        href: string;
    };
    season_name: string | null;
    season_start_timestamp: number;
    season_end_timestamp?: number;
}

export interface PvpSeasonLeaderboards extends LinkSelfHref {
    season: KeyId;
    /** Brackets are addressed by `name`; only some (e.g. 2v2, 3v3) carry an `id`. */
    leaderboards: { key: Href; name: string; id?: number }[];
}

export interface PvpSeasonLeaderboard extends LinkSelfHref {
    season: KeyId;
    name: string;
    bracket: {
        id: number;
        type: string;
    };
    /**
     * Omitted when the bracket has no entries (e.g. an empty Classic bracket).
     */
    entries?: {
        character: {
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
        rank: number;
        rating: number;
        season_match_statistics: {
            played: number;
            won: number;
            lost: number;
        };
        tier: KeyId;
    }[];
}

export interface PvpSeasonRewards extends LinkSelfHref {
    season: KeyId;
    rewards: {
        bracket: {
            id: number;
            type: string;
        };
        achievement: KeyNameId;
        rating_cutoff: number;
        faction?: TypeName;
        specialization?: KeyNameId;
    }[];
}

/**
 * Returns an index of PvP seasons.
 *
 * @returns A promise that resolves to an object representing a list of PvP seasons.
 */
export async function pvpSeasons(ctx: ApiContext): Promise<PvpSeasons> {
    return await ctx.request({
        method: "GET",
        url: "/data/wow/pvp-season/index",
        namespace: "dynamic",
    }) as PvpSeasons;
}

/**
 * Returns a PvP season by ID.
 *
 * @param pvpSeasonId - The unique identifier for the PvP season.
 * @returns A promise that resolves to an object representing details about a PvP season.
 */
export async function pvpSeason(ctx: ApiContext, pvpSeasonId: number): Promise<PvpSeason> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/pvp-season/${pvpSeasonId}`,
        namespace: "dynamic",
    }) as PvpSeason;
}

/**
 * Returns an index of PvP leaderboards for a PvP season.
 *
 * @param pvpSeasonId - The unique identifier for the PvP season.
 * @returns A promise that resolves to an object representing details about the PvP leaderboards.
 */
export async function pvpSeasonLeaderboards(ctx: ApiContext, pvpSeasonId: number): Promise<PvpSeasonLeaderboards> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/pvp-season/${pvpSeasonId}/pvp-leaderboard/index`,
        namespace: "dynamic",
    }) as PvpSeasonLeaderboards;
}

/**
 * Returns the PvP leaderboard of a specific PvP bracket for a PvP season.
 *
 * @param pvpSeasonId - The unique identifier for the PvP season.
 * @param pvpBracket - The name of the PvP bracket (e.g. "2v2", "3v3", "rbg", "shuffle-overall"), as listed by
 * pvpSeasonLeaderboards().
 * @returns A promise that resolves to an object representing details about the PvP bracket.
 */
export async function pvpSeasonLeaderboard(
    ctx: ApiContext,
    pvpSeasonId: number,
    pvpBracket: string,
): Promise<PvpSeasonLeaderboard> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/pvp-season/${pvpSeasonId}/pvp-leaderboard/${pvpBracket}`,
        namespace: "dynamic",
    }) as PvpSeasonLeaderboard;
}

/**
 * Returns an index of PvP rewards for a PvP season.
 *
 * @param pvpSeasonId - The unique identifier for the PvP season.
 * @returns A promise that resolves to an object representing details about the PvP rewards.
 */
export async function pvpSeasonRewards(ctx: ApiContext, pvpSeasonId: number): Promise<PvpSeasonRewards> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/pvp-season/${pvpSeasonId}/pvp-reward/index`,
        namespace: "dynamic",
    }) as PvpSeasonRewards;
}
