import type { ApiContext } from "../../shared/index.ts";
import type { Character, Href, KeyId, KeyNameId, LinkSelfHref, LocalizedString, TypeName } from "../../shared/index.ts";

export interface GuildCrestRgba {
    r: number;
    g: number;
    b: number;
    a: number;
}
export interface CrestAsset {
    id?: number;
    media?: KeyId;
    color: {
        id: number;
        rgba?: GuildCrestRgba;
    };
}

export interface GuildReference {
    key: Href;
    name: string;
    id: number;
    /** The guild's URL slug. Absent in data from before December 2026, and in Classic. */
    slug?: string;
    realm: {
        key: Href;
        name: LocalizedString;
        id: number;
        slug: string;
    };
    faction: TypeName;
}

export interface Guild extends LinkSelfHref {
    key?: Href;
    id: number;
    name: string;
    /** The guild's URL slug. Absent in data from before December 2026, and in Classic. */
    slug?: string;
    faction: TypeName;
    achievement_points?: number;
    member_count?: number;
    realm: {
        key: Href;
        name: LocalizedString;
        id: number;
        slug: string;
    };
    crest?: {
        emblem: CrestAsset;
        border: CrestAsset;
        background: CrestAsset;
    };
    roster?: Href;
    achievements?: Href;
    created_timestamp?: number;
    activity?: Href;
    name_search: string;
}

export interface GuildActivity extends LinkSelfHref {
    guild: GuildReference;
    activities?: {
        character_achievement?: {
            character: Character;
            achievement: KeyNameId;
        };
        encounter_completed?: {
            encounter: KeyNameId;
            mode: TypeName;
        };
        activity: {
            type: string;
        };
        timestamp: number;
    }[];
}

export interface Critiera {
    id: number;
    amount?: number;
    is_completed: boolean;
    child_criteria?: Critiera[];
}

export interface GuildAchievements extends LinkSelfHref {
    guild: GuildReference;
    total_quantity: number;
    total_points: number;
    achievements: {
        id: number;
        achievement: KeyNameId;
        criteria?: Critiera;
        completed_timestamp?: number;
    }[];
    category_progress?: {
        category: KeyNameId;
        quantity: number;
        points: number;
    }[];
    recent_events?: {
        achievement: KeyNameId;
        timestamp: number;
    }[];
}

export interface GuildRosterMemberCharacter {
    key: Href;
    name: string;
    id: number;
    /** The character's URL slug. Absent in data from before December 2026, and in Classic. */
    slug?: string;
    realm: {
        key: Href;
        id: number;
        slug: string;
    };
    level: number;
    playable_class: KeyId;
    playable_race: KeyId;
    faction: {
        type: string;
    };
}

export interface GuildRoster extends LinkSelfHref {
    guild: GuildReference;
    members: {
        character: GuildRosterMemberCharacter;
        rank: number;
    }[];
}

/**
 * Returns a single guild by its name and realm.
 *
 * @param realmSlug - The slug of the realm.
 * @param nameSlug - The slug of the guild.
 * @returns A promise that resolves to an object representing a single guild by its name and realm.
 */
export async function guild(ctx: ApiContext, realmSlug: string, nameSlug: string): Promise<Guild> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/guild/${realmSlug}/${nameSlug}`,
        namespace: "profile",
    }) as Guild;
}

/**
 * Returns a single guild's activity by name and realm.
 *
 * @param realmSlug - The slug of the realm.
 * @param nameSlug - The slug of the guild.
 * @returns A promise that resolves to an object representing a single guild's activity by its name and realm.
 */
export async function guildActivity(ctx: ApiContext, realmSlug: string, nameSlug: string): Promise<GuildActivity> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/guild/${realmSlug}/${nameSlug}/activity`,
        namespace: "profile",
    }) as GuildActivity;
}

/**
 * Returns a single guild's achievements by name and realm.
 *
 * @param realmSlug - The slug of the realm.
 * @param nameSlug - The slug of the guild.
 * @returns A promise that resolves to an object representing a single guild's achievements by its name and realm.
 */
export async function guildAchievements(
    ctx: ApiContext,
    realmSlug: string,
    nameSlug: string,
): Promise<GuildAchievements> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/guild/${realmSlug}/${nameSlug}/achievements`,
        namespace: "profile",
    }) as GuildAchievements;
}

/**
 * Returns a single guild's roster by its name and realm.
 *
 * @param realmSlug - The slug of the realm.
 * @param nameSlug - The slug of the guild.
 * @returns A promise that resolves to an object representing a single guild's roster by its name and realm.
 */
export async function guildRoster(ctx: ApiContext, realmSlug: string, nameSlug: string): Promise<GuildRoster> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/guild/${realmSlug}/${nameSlug}/roster`,
        namespace: "profile",
    }) as GuildRoster;
}
