import type { ApiContext } from "../../shared/index.ts";
import { search } from "../search.ts";
import type {
    Asset,
    KeyId,
    KeyNameId,
    LinkSelfHref,
    LocalizedName,
    LocalizedString,
    NamedRef,
    NameId,
    TypeName,
} from "../../shared/index.ts";
import type { Search, SearchParameters } from "../search.ts";

export interface JournalExpansions extends LinkSelfHref {
    tiers: KeyNameId[];
}

export interface JournalExpansion extends LinkSelfHref {
    id: number;
    name: LocalizedString;
    dungeons: KeyNameId[];
    raids: KeyNameId[];
    world_bosses: NamedRef[];
}

export interface JournalEncounters extends LinkSelfHref {
    encounters: KeyNameId[];
}

export interface EncounterSection {
    id: number;
    title: string;
    body_text?: string;
    sections?: EncounterSection[];
    spell?: KeyNameId;
    creature_display?: KeyId;
}

export interface JournalEncounter extends LinkSelfHref {
    id: number;
    name: LocalizedName;
    description: LocalizedName;
    creatures: {
        id: number;
        name: LocalizedString;
        creature_display: KeyId;
    }[];
    items: {
        id: number;
        item: KeyNameId;
    }[];
    sections: EncounterSection[];
    instance: KeyNameId;
    category: {
        type: string;
    };
    modes: TypeName[];
}

export interface JournalInstances extends LinkSelfHref {
    instances: KeyNameId[];
}

export interface JournalInstance extends LinkSelfHref {
    id: number;
    name: LocalizedString;
    map: NameId;
    area?: NameId;
    description: LocalizedString;
    encounters: KeyNameId[];
    expansion: KeyNameId;
    location?: NameId;
    modes: {
        mode: TypeName;
        players: number;
        is_tracked: boolean;
    }[];
    media: KeyId;
    minimum_level: number;
    order_index: number;
    category: {
        type: string;
    };
}

export interface JournalInstanceMedia extends LinkSelfHref {
    assets: Asset[];
}

/**
 * Returns an index of journal expansions.
 *
 * @returns A promise that resolves to an object representing a list of journal expansions.
 */
export async function journalExpansions(ctx: ApiContext): Promise<JournalExpansions> {
    return await ctx.request({
        method: "GET",
        url: "/data/wow/journal-expansion/index",
        namespace: "static",
    }) as JournalExpansions;
}

/**
 * Returns a journal expansion by ID.
 *
 * @param journalExpansionId - The unique identifier for the journal expansion.
 * @returns A promise that resolves to an object representing details about a journal expansion.
 */
export async function journalExpansion(ctx: ApiContext, journalExpansionId: number): Promise<JournalExpansion> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/journal-expansion/${journalExpansionId}`,
        namespace: "static",
    }) as JournalExpansion;
}

/**
 * Returns an index of journal encounters.
 *
 * @returns A promise that resolves to an object representing a list of journal expansions.
 */
export async function journalEncounters(ctx: ApiContext): Promise<JournalEncounters> {
    return await ctx.request({
        method: "GET",
        url: "/data/wow/journal-encounter/index",
        namespace: "static",
    }) as JournalEncounters;
}

/**
 * Returns a journal encounter by ID.
 *
 * @param journalEncounterId - The unique identifier for the journal encounter.
 * @returns A promise that resolves to an object representing details about a journal encounter.
 */
export async function journalEncounter(ctx: ApiContext, journalEncounterId: number): Promise<JournalEncounter> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/journal-encounter/${journalEncounterId}`,
        namespace: "static",
    }) as JournalEncounter;
}

/**
 * Performs a search of journal encounters.
 *
 * @param SearchParameters - Object containing search parameters.
 * @returns A promise that resolves to an object representing details about a journal encounter search.
 */
export async function searchJournalEncounter(ctx: ApiContext, searchParameters: SearchParameters): Promise<Search> {
    return await search(ctx, "/journal-encounter", "static", searchParameters) as Search;
}

/**
 * Returns an index of journal instances.
 *
 * @returns A promise that resolves to an object representing a list of journal instances.
 */
export async function journalInstances(ctx: ApiContext): Promise<JournalInstances> {
    return await ctx.request({
        method: "GET",
        url: "/data/wow/journal-instance/index",
        namespace: "static",
    }) as JournalInstances;
}

/**
 * Returns a journal instances by ID.
 *
 * @param journalInstanceId - The unique identifier for the journal instances.
 * @returns A promise that resolves to an object representing details about a journal instances.
 */
export async function journalInstance(ctx: ApiContext, journalInstanceId: number): Promise<JournalInstance> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/journal-instance/${journalInstanceId}`,
        namespace: "static",
    }) as JournalInstance;
}

/**
 * Returns media for a journal instance by ID.
 *
 * @param journalInstanceId - The unique identifier for the journal instance
 * @returns A promise that resolves to an object representing media details about a journal instance.
 */
export async function journalInstanceMedia(ctx: ApiContext, journalInstanceId: number): Promise<JournalInstanceMedia> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/media/journal-instance/${journalInstanceId}`,
        namespace: "static",
    }) as JournalInstanceMedia;
}
