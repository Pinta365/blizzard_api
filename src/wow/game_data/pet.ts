import type { ApiContext } from "../../shared/index.ts";
import type {
    Asset,
    KeyId,
    KeyNameId,
    LinkSelfHref,
    LocalizedName,
    LocalizedString,
    TypeName,
} from "../../shared/index.ts";

export interface Pets extends LinkSelfHref {
    pets: KeyNameId[];
}

export interface Pet extends LinkSelfHref {
    id: number;
    name: LocalizedName;
    battle_pet_type: {
        id: number;
        type: string;
        name: LocalizedString;
    };
    description: LocalizedName;
    is_capturable: boolean;
    is_tradable: boolean;
    is_battlepet: boolean;
    is_alliance_only: boolean;
    is_horde_only: boolean;
    abilities: {
        ability: KeyNameId;
        slot: number;
        required_level: number;
    }[];
    source: TypeName;
    icon: string;
    creature: KeyNameId;
    is_random_creature_display: boolean;
    should_exclude_if_uncollected: boolean;
    media: KeyId;
}

export interface PetMedia extends LinkSelfHref {
    assets: Asset[];
    id: number;
}

export interface PetAbilities extends LinkSelfHref {
    abilities: KeyNameId[];
}

export interface PetAbility extends LinkSelfHref {
    id: number;
    name: LocalizedName;
    battle_pet_type: {
        id: number;
        type: string;
        name: LocalizedString;
    };
    rounds: number;
    media: KeyId;
}

export interface PetAbilityMedia extends LinkSelfHref {
    assets: Asset[];
    id: number;
}

/**
 * Returns an index of battle pets.
 *
 * @returns A promise that resolves to an object representing a list of the index of battle pets.
 */
export async function pets(ctx: ApiContext): Promise<Pets> {
    return await ctx.request({
        method: "GET",
        url: "/data/wow/pet/index",
        namespace: "static",
    }) as Pets;
}

/**
 * Returns a battle pet by ID.
 *
 * @param petId - The unique identifier for the battle pet
 * @returns A promise that resolves to an object representing details about a battle pet.
 */
export async function pet(ctx: ApiContext, petId: number): Promise<Pet> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/pet/${petId}`,
        namespace: "static",
    }) as Pet;
}

/**
 * Returns media for a battle pet by ID.
 *
 * @param petId - The unique identifier for the battle pet
 * @returns A promise that resolves to an object representing media details about a battle pet.
 */
export async function petMedia(ctx: ApiContext, petId: number): Promise<PetMedia> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/media/pet/${petId}`,
        namespace: "static",
    }) as PetMedia;
}

/**
 * Returns an index of pet abilities.
 *
 * @returns A promise that resolves to an object representing a list of the index of pet abilities.
 */
export async function petAbilities(ctx: ApiContext): Promise<PetAbilities> {
    return await ctx.request({
        method: "GET",
        url: "/data/wow/pet-ability/index",
        namespace: "static",
    }) as PetAbilities;
}

/**
 * Returns a pet ability by ID.
 *
 * @param petAbilityId - The unique identifier for the battle pet ability
 * @returns A promise that resolves to an object representing details about a battle pet ability.
 */
export async function petAbility(ctx: ApiContext, petAbilityId: number): Promise<PetAbility> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/pet-ability/${petAbilityId}`,
        namespace: "static",
    }) as PetAbility;
}

/**
 * Returns media for a battle pet by ID.
 *
 * @param petAbilityId - The unique identifier for the battle pet
 * @returns A promise that resolves to an object representing media details about a battle pet.
 */
export async function petAbilityMedia(ctx: ApiContext, petAbilityId: number): Promise<PetAbilityMedia> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/media/pet-ability/${petAbilityId}`,
        namespace: "static",
    }) as PetAbilityMedia;
}
