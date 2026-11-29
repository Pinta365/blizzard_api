/**
 * This module provides interfaces and API function definitions for fetching World of Warcraft achievement data using the Blizzard API.
 *
 * @author Pinta <https://github.com/Pinta365>
 */

import type { ApiContext } from "../../shared/index.ts";

import type {
    Asset,
    KeyId,
    KeyNameId,
    LinkSelfHref,
    LocalizedName,
    LocalizedString,
    NamedRef,
} from "../../shared/index.ts";

export interface AchievementCategories extends LinkSelfHref {
    categories: KeyNameId[];
    root_categories: NamedRef[];
    guild_categories: NamedRef[];
}

export interface AggregatesByFaction {
    alliance: {
        quantity: number;
        points: number;
    };
    horde: {
        quantity: number;
        points: number;
    };
}

export interface AchievementCategory extends LinkSelfHref {
    id: number;
    name: LocalizedName;
    achievements?: KeyNameId[];
    parent_category?: KeyNameId;
    /** Absent when the category has no subcategories. */
    subcategories?: KeyNameId[];
    is_guild_category: boolean;
    aggregates_by_faction: AggregatesByFaction;
    display_order: number;
}

export interface Achievements extends LinkSelfHref {
    achievements: KeyNameId[];
}

export interface Achievement extends LinkSelfHref {
    id: number;
    category: KeyNameId;
    name: LocalizedName;
    description: LocalizedName;
    points: number;
    is_account_wide: boolean;
    criteria?: {
        id: number;
        description: LocalizedString;
        amount: number;
    };
    next_achievement?: KeyNameId;
    /** Absent when the achievement grants no reward. */
    reward_description?: LocalizedString;
    media: KeyId;
    display_order: number;
}

export interface AchievementMedia extends LinkSelfHref {
    assets: Asset[];
    id: number;
}

/**
 * Fetches and returns an index of achievement categories.
 *
 * @returns A promise that resolves to an object representing the index of achievement categories.
 */
export async function achievementCategories(ctx: ApiContext): Promise<AchievementCategories> {
    return await ctx.request({
        method: "GET",
        url: "/data/wow/achievement-category/index",
        namespace: "static",
    }) as AchievementCategories;
}

/**
 * Fetches and returns details of a specific achievement category identified by its ID.
 *
 * @param achievementCategoryId - The unique identifier of the achievement category to retrieve.
 * @returns A promise that resolves to an object representing the achievement category details.
 */
export async function achievementCategory(
    ctx: ApiContext,
    achievementCategoryId: number,
): Promise<AchievementCategory> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/achievement-category/${achievementCategoryId}`,
        namespace: "static",
    }) as AchievementCategory;
}

/**
 * Fetches and returns an index of achievements.
 *
 * @returns A promise that resolves to an object representing the index of achievements.
 */
export async function achievements(ctx: ApiContext): Promise<Achievements> {
    return await ctx.request({
        method: "GET",
        url: "/data/wow/achievement/index",
        namespace: "static",
    }) as Achievements;
}

/**
 * Fetches and returns details of a specific achievement identified by its ID.
 *
 * @param achievementId - The unique identifier of the achievement to retrieve.
 * @returns A promise that resolves to an object representing the achievement details.
 */
export async function achievement(ctx: ApiContext, achievementId: number): Promise<Achievement> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/achievement/${achievementId}`,
        namespace: "static",
    }) as Achievement;
}

/**
 * Fetches and returns media details for a specific achievement identified by its ID.
 *
 * @param achievementId - The unique identifier of the achievement to retrieve media details for.
 * @returns A promise that resolves to an object representing the achievement media details.
 */
export async function achievementMedia(ctx: ApiContext, achievementId: number): Promise<AchievementMedia> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/media/achievement/${achievementId}`,
        namespace: "static",
    }) as AchievementMedia;
}
