import type { ApiContext } from "../../shared/index.ts";
import type {
    Character,
    KeyId,
    KeyNameId,
    LinkSelfHref,
    LocalizedName,
    LocalizedString,
    TypeName,
} from "../../shared/index.ts";

export interface CharacterAppearanceSummary extends LinkSelfHref {
    character: Character;
    playable_race: KeyNameId;
    playable_class: KeyNameId;
    /** Absent for characters below level 10, which have no specialization. */
    active_spec?: KeyNameId;
    gender: TypeName;
    faction: TypeName;
    /** Absent when the character is not in a guild. */
    guild_crest?: {
        emblem: {
            id: number;
            media: KeyId;
            color: {
                id: number;
                rgba?: {
                    r: number;
                    g: number;
                    b: number;
                    a: number;
                };
            };
        };
        border: {
            id: number;
            media: KeyId;
            color: {
                id: number;
                rgba?: {
                    r: number;
                    g: number;
                    b: number;
                    a: number;
                };
            };
        };
        background: {
            color: {
                id: number;
                rgba?: {
                    r: number;
                    g: number;
                    b: number;
                    a: number;
                };
            };
        };
    };
    items: {
        id: number;
        slot: TypeName;
        enchant: number;
        item_appearance_modifier_id?: number;
        internal_slot_id: number;
        subclass?: number;
        secondary_id?: number;
        secondary_item_appearance_modifier_id?: number;
        secondary_subclass?: number;
    }[];
    customizations: {
        option: {
            /** Absent for some options that have no localized name. */
            name?: LocalizedString;
            id: number;
        };
        choice: {
            name?: LocalizedName;
            id: number;
            display_order: number;
        };
    }[];
}

/**
 * Returns a summary of a character's appearance settings.
 *
 * @param realmSlug - The slug of the realm.
 * @param characterName - The lowercase name of the character.
 * @returns A promise that resolves to an object representing details about a character's appearance settings.
 */
export async function characterAppearanceSummary(
    ctx: ApiContext,
    realmSlug: string,
    characterName: string,
): Promise<CharacterAppearanceSummary> {
    return await ctx.request({
        method: "GET",
        url: `/profile/wow/character/${realmSlug}/${characterName}/appearance`,
        namespace: "profile",
    }) as CharacterAppearanceSummary;
}
