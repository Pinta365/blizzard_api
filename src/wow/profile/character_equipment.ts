import type { ApiContext } from "../../shared/index.ts";
import type { Character, KeyId, KeyNameId, LinkSelfHref, LocalizedString, TypeName } from "../../shared/index.ts";

export interface Rgba {
    r: number;
    g: number;
    b: number;
    a: number;
}

export interface EquippedItemWeapon {
    damage: {
        min_value: number;
        max_value: number;
        display_string: LocalizedString;
        damage_class: TypeName;
    };
    /** Absent for ammunition (arrows and bullets), which only adds damage. */
    attack_speed?: {
        value: number;
        display_string: LocalizedString;
    };
    /** Absent for ammunition (arrows and bullets), which only adds damage. */
    dps?: {
        value: number;
        display_string: LocalizedString;
    };
}

export interface characterEquipments extends LinkSelfHref {
    character: Character;
    equipped_items: {
        item: KeyId;
        description?: LocalizedString;
        limit_category?: string | null;
        modified_crafting_stat?: {
            id: number;
            type: string;
            name: string;
        }[];
        shield_block?: {
            value: number;
            display: {
                display_string: LocalizedString;
                color: Rgba;
            };
        };
        unique_equipped?: string | null;
        weapon?: EquippedItemWeapon;
        sockets?: {
            socket_type: TypeName;
            item: KeyNameId;
            display_string: LocalizedString;
            media: KeyId;
        }[];
        enchantments?: {
            display_string?: LocalizedString;
            source_item?: KeyNameId;
            /** The spell an on-use enchantment casts (seen on Classic, e.g. Synapse Springs). */
            spell?: {
                spell: KeyNameId;
                description: LocalizedString;
            };
            enchantment_id: number;
            /** Charges left on a temporary enchantment, such as a rogue poison (WoW: Forever). */
            charges?: number;
            enchantment_slot: {
                id: number;
                type?: string;
            };
        }[];
        slot: TypeName;
        /** Absent for the ammunition slot. */
        quantity?: number;
        context?: number;
        bonus_list?: number[];
        quality: TypeName;
        name: LocalizedString;
        modified_appearance_id?: number;
        media: KeyId;
        item_class: KeyNameId;
        item_subclass: KeyNameId;
        inventory_type: TypeName;
        binding?: TypeName | null;
        armor?: {
            value: number;
            display: {
                display_string: LocalizedString;
                color: Rgba;
            };
        };
        stats?: {
            type: TypeName;
            value: number;
            is_negated?: boolean;
            is_equip_bonus?: boolean;
            display: {
                display_string: LocalizedString;
                color: Rgba;
            };
        }[];
        spells?: {
            spell: KeyNameId;
            description: LocalizedString;
            display_color?: Rgba;
        }[];
        sell_price?: {
            value: number;
            display_strings: {
                header: LocalizedString;
                gold: string;
                silver: string;
                copper: string;
            };
        };
        requirements?: {
            level?: {
                value: number;
                display_string: LocalizedString;
            };
            playable_classes?: {
                links: KeyNameId[];
                display_string: LocalizedString;
            };
            faction?: {
                value: TypeName;
                display_string: LocalizedString;
            };
            reputation?: {
                faction: KeyNameId;
                min_reputation_level: number;
                display_string: LocalizedString;
            };
            skill?: {
                profession: KeyNameId;
                level: number;
                display_string: LocalizedString;
            };
            /** Present on items that require a known spell ("Requires Gnome Engineer"). */
            ability?: {
                spell: KeyNameId;
                display_string: LocalizedString;
            };
        };
        set?: {
            item_set: KeyNameId;
            items: {
                item: KeyNameId;
                is_equipped?: boolean;
            }[];
            effects: {
                display_string: LocalizedString;
                required_count: number;
                is_active?: boolean;
            }[];
            display_string: LocalizedString;
        };
        level?: {
            value: number;
            display_string: LocalizedString;
        };
        transmog?: {
            item: KeyNameId;
            display_string: LocalizedString;
            item_modified_appearance_id: number;
            second_item?: KeyNameId;
            second_item_modified_appearance_id?: number;
        };
        durability?: {
            value: number;
            display_string: LocalizedString;
        };
        is_subclass_hidden?: boolean;
        name_description?: {
            display_string: LocalizedString;
            color: Rgba;
        };
    }[];
    equipped_item_sets?: {
        item_set?: KeyNameId;
        items?: {
            item: KeyNameId;
            is_equipped?: boolean;
        }[];
        effects?: {
            display_string: LocalizedString;
            required_count: number;
            is_active?: boolean;
        }[];
        display_string?: LocalizedString;
    }[];
}
/**
 * Returns a summary of the items equipped by a character.
 *
 * @param realmSlug - The slug of the realm.
 * @param characterName - The lowercase name of the character.
 * @returns A promise that resolves to an object representing details about items equipped by a character.
 */
export async function characterEquipments(
    ctx: ApiContext,
    realmSlug: string,
    characterName: string,
): Promise<characterEquipments> {
    return await ctx.request({
        method: "GET",
        url: `/profile/wow/character/${realmSlug}/${characterName}/equipment`,
        namespace: "profile",
    }) as characterEquipments;
}
