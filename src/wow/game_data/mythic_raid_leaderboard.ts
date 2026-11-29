import type { ApiContext } from "../../shared/index.ts";
import type { Href, LinkSelfHref, LocalizedName } from "../../shared/index.ts";

export interface MythicRaidLeaderboard extends LinkSelfHref {
    slug: string;
    criteria_type: string;
    entries: {
        guild: {
            name: string;
            id: number;
            realm: {
                name: LocalizedName;
                id: number;
                slug: string;
            };
        };
        faction: {
            type: string;
        };
        timestamp: number;
        region: string;
        rank: number;
    }[];
    journal_instance: {
        key: Href;
        name: string | null;
        id: number;
    };
}
/**
 * Returns the leaderboard for a given raid and faction.
 *
 * @param raid - The slug of the raid (e.g. "uldir", "nyalotha-the-waking-city").
 * @param faction - The faction, "alliance" or "horde".
 * @returns A promise that resolves to an object representing the leaderboard for a given raid and faction.
 */
export async function mythicRaidLeaderboard(
    ctx: ApiContext,
    raid: string,
    faction: "alliance" | "horde",
): Promise<MythicRaidLeaderboard> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/leaderboard/hall-of-fame/${raid}/${faction}`,
        namespace: "dynamic",
    }) as MythicRaidLeaderboard;
}
