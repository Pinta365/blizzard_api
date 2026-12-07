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

export interface ItemClasses extends LinkSelfHref {
    item_classes: KeyNameId[];
}

export interface ItemClass extends LinkSelfHref {
    id: number;
    name: LocalizedString;
    item_subclasses: KeyNameId[];
}

export interface ItemSets extends LinkSelfHref {
    item_sets: KeyNameId[];
}

export interface ItemSet extends LinkSelfHref {
    id: number;
    name: LocalizedString;
    items: KeyNameId[];
    effects: {
        display_string: LocalizedString;
        required_count: number;
    }[];
}

export interface ItemSubclass extends LinkSelfHref {
    id: number;
    item_class: NamedRef;
    display_name: LocalizedName;
    verbose_name?: string;
    hide_subclass_in_tooltips?: boolean;
}

/** An item as its tooltip shows it. */
export interface ItemPreview {
    item: KeyId;
    context?: number;
    bonus_list?: number[];
    quality: TypeName;
    name: LocalizedString;
    media: KeyId;
    item_class: KeyNameId;
    item_subclass: KeyNameId;
    inventory_type: TypeName;
    /** Absent for items that don't bind, such as recipes. */
    binding?: TypeName;
    /** Absent for items that are not unique-equipped. */
    unique_equipped?: string;
    /** Absent for non-weapon items. */
    weapon?: {
        damage: {
            min_value: number;
            max_value: number;
            display_string: LocalizedString;
            damage_class: TypeName;
        };
        additional_damage?: {
            min_value: number;
            max_value: number;
            display_string: LocalizedString;
            damage_class: TypeName;
        }[];
        /** Absent for ammunition. */
        attack_speed?: {
            value: number;
            display_string: LocalizedString;
        };
        /** Absent for ammunition. */
        dps?: {
            value: number;
            display_string: LocalizedString;
        };
    };
    /** Absent for non-armor items. */
    armor?: {
        value: number;
        display: {
            display_string: LocalizedString;
            color: {
                r: number;
                g: number;
                b: number;
                a: number;
            };
        };
    };
    /** Absent for items without stats, such as non-equippable items. */
    stats?: {
        type: TypeName;
        value: number;
        is_negated?: boolean;
        /** Present on "Equip:" bonus stats, such as spell power. */
        is_equip_bonus?: boolean;
        display: {
            display_string: LocalizedString;
            color: {
                r: number;
                g: number;
                b: number;
                a: number;
            };
        };
    }[];
    /** Absent for items without spells. */
    spells?: {
        spell: KeyNameId;
        /** `null` for spells without a description. */
        description: LocalizedString | null;
        display_color?: {
            r: number;
            g: number;
            b: number;
            a: number;
        };
    }[];
    /** Absent for items without requirements. */
    requirements?: {
        /** Absent for items without a level requirement, such as recipes. */
        level?: {
            value: number;
            display_string: LocalizedString;
        };
        /** Present on items that require a profession, such as recipes. */
        skill?: {
            profession: KeyNameId;
            level: number;
            display_string: LocalizedString;
        };
        /** Present on class-restricted items. */
        playable_classes?: {
            links: KeyNameId[];
            display_string: LocalizedString;
        };
        /** Present on race-restricted items. */
        playable_races?: {
            links: KeyNameId[];
            display_string: LocalizedString;
        };
        /** Present on items that require a reputation ("Requires Timbermaw Hold - Honored"). */
        reputation?: {
            faction: KeyNameId;
            min_reputation_level: number;
            display_string: LocalizedString;
        };
        /** Present on items that require a known spell ("Requires Armorsmith"). */
        ability?: {
            spell: KeyNameId;
            display_string: LocalizedString;
        };
        /** Present on Alliance-only and Horde-only items. */
        faction?: {
            value: TypeName;
            display_string: LocalizedString;
        };
        /** Present on items that only work during a holiday ("Requires Hallow's End"). */
        holiday?: {
            display_string: LocalizedString;
        };
        /** Present on items that only work in certain areas. */
        areas?: NameId[];
        /** Present on items that only work on one map. */
        map?: NameId;
    };
    level?: {
        value: number;
        display_string: LocalizedString;
    };
    /** Absent for items without durability, such as non-equippable items. */
    durability?: {
        value: number;
        display_string: LocalizedString;
    };
    /** Present on some items, such as recipes ("Teaches you how to make..."). */
    description?: LocalizedString;
    /** Present on recipes: the item it makes and its reagents. */
    recipe?: ItemRecipe;
    /** Present on items that start a quest when used ("This Item Begins a Quest"). */
    item_starts_quest?: {
        quest: KeyNameId;
        display_string: LocalizedString;
    };
    /** Present on some items, such as companion pets. */
    is_subclass_hidden?: boolean;
    /** Present on items that belong to an item set. */
    set?: ItemPreviewSet;
    /** Present on crafted items whose stats can be chosen. */
    modified_crafting_stat?: {
        id: number;
        type: string;
        name: LocalizedString;
    }[];
    modified_appearance_id?: number;
    /** Present on shields. */
    shield_block?: {
        value: number;
        display: {
            display_string: LocalizedString;
            color: {
                r: number;
                g: number;
                b: number;
                a: number;
            };
        };
    };
    /** Present on items with gem sockets. */
    sockets?: {
        socket_type: TypeName;
    }[];
    socket_bonus?: LocalizedString;
    /** Present on gems and artifact relics. */
    gem_properties?: {
        /** Absent for artifact relics. */
        effect?: LocalizedString;
        /** Present on artifact relics. */
        relic_type?: LocalizedString;
    };
    /** Present on bags. */
    container_slots?: {
        value: number;
        display_string: LocalizedString;
    };
    /** Present on items with a limited number of uses. */
    charges?: {
        value: number;
        display_string: LocalizedString;
    };
    /** Present on items that expire. */
    expiration_time_left?: {
        value: number;
        display_string: LocalizedString;
    };
    /** The label under the item's name. */
    name_description?: {
        display_string: LocalizedString;
        color: {
            r: number;
            g: number;
            b: number;
            a: number;
        };
    };
    /** Tooltip line on items that can only be carried in limited numbers. */
    limit_category?: LocalizedString;
    /** Tooltip line on conjured items. */
    conjured?: LocalizedString;
    /** Tooltip line on crafting reagents. */
    crafting_reagent?: LocalizedString;
    /** Tooltip line on toys. */
    toy?: LocalizedString;
    /** Tooltip line on legacy items. */
    legacy?: LocalizedString;
    sell_price?: {
        value: number;
        display_strings: {
            header: LocalizedString;
            gold: string;
            silver: string;
            copper: string;
        };
    };
}

/** The item set an item belongs to, as its tooltip shows it. */
export interface ItemPreviewSet {
    item_set: KeyNameId;
    items: {
        item: KeyNameId;
    }[];
    /** Absent on some legacy sets. */
    effects?: {
        display_string: LocalizedString;
        required_count: number;
    }[];
    /** Present on sets whose bonuses require a profession. */
    requirements?: {
        skill?: {
            profession: KeyNameId;
            level: number;
            display_string: LocalizedString;
        };
    };
    /** Tooltip line on legacy sets. */
    legacy?: LocalizedString;
    display_string: LocalizedString;
}

/** What a recipe makes: the crafted item and its reagents. */
export interface ItemRecipe {
    item: ItemPreview;
    reagents: {
        reagent: KeyNameId;
        quantity: number;
    }[];
    reagents_display_string: LocalizedString;
}

export interface Item extends LinkSelfHref {
    id: number;
    name: LocalizedName;
    quality: TypeName;
    level: number;
    required_level: number;
    media: KeyId;
    item_class: KeyNameId;
    item_subclass: KeyNameId;
    inventory_type: TypeName;
    purchase_price: number;
    sell_price: number;
    max_count: number;
    is_equippable: boolean;
    is_stackable: boolean;
    /** Present on some items, such as recipes ("Teaches you how to make..."). */
    description?: LocalizedString;
    preview_item: ItemPreview;
    purchase_quantity: number;
    appearances?: KeyId[];
    /** Present on reagents used in modified crafting. */
    modified_crafting?: {
        id: number;
        category: KeyNameId;
        description?: LocalizedString;
        bonus_list?: {
            id: number;
        }[];
    };
}

export interface ItemMedia extends LinkSelfHref {
    assets: Asset[];
    id: number;
}

/**
 * Returns an index of item classes.
 *
 * @returns A promise that resolves to an object representing a list of item classes.
 */
export async function itemClasses(ctx: ApiContext): Promise<ItemClasses> {
    return await ctx.request({
        method: "GET",
        url: "/data/wow/item-class/index",
        namespace: "static",
    }) as ItemClasses;
}

/**
 * Returns an item class by ID.
 *
 * @param itemClassId - The unique identifier for the item class by ID.
 * @returns A promise that resolves to an object representing details about an item class by ID.
 */
export async function itemClass(ctx: ApiContext, itemClassId: number): Promise<ItemClass> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/item-class/${itemClassId}`,
        namespace: "static",
    }) as ItemClass;
}

/**
 * Returns an index of item sets.
 *
 * @returns A promise that resolves to an object representing a list of item sets.
 */
export async function itemSets(ctx: ApiContext): Promise<ItemSets> {
    return await ctx.request({
        method: "GET",
        url: "/data/wow/item-set/index",
        namespace: "static",
    }) as ItemSets;
}

/**
 * Returns an item set by ID.
 *
 * @param itemSetId - The unique identifier for the item set by ID.
 * @returns A promise that resolves to an object representing details about an item set by ID.
 */
export async function itemSet(ctx: ApiContext, itemSetId: number): Promise<ItemSet> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/item-set/${itemSetId}`,
        namespace: "static",
    }) as ItemSet;
}

/**
 * Returns an item subclass by ID.
 *
 * @param itemClassId - The unique identifier for the item class by ID.
 * @param itemSubclassId - The unique identifier for the item subclass by ID.
 * @returns A promise that resolves to an object representing details about an item set by ID.
 */
export async function itemSubclass(
    ctx: ApiContext,
    itemClassId: number,
    itemSubclassId: number,
): Promise<ItemSubclass> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/item-class/${itemClassId}/item-subclass/${itemSubclassId}`,
        namespace: "static",
    }) as ItemSubclass;
}

/**
 * Returns an item by ID.
 *
 * @param itemId - The unique identifier for the item by ID.
 * @returns A promise that resolves to an object representing details about an item by ID.
 */
export async function item(ctx: ApiContext, itemId: number): Promise<Item> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/item/${itemId}`,
        namespace: "static",
    }) as Item;
}

/**
 * Returns media details about a specific item Id
 *
 * @param itemId - The unique identifier for the item
 * @returns A promise that resolves to an object representing media details about an item.
 */
export async function itemMedia(ctx: ApiContext, itemId: number): Promise<ItemMedia> {
    return await ctx.request({
        method: "GET",
        url: `/data/wow/media/item/${itemId}`,
        namespace: "static",
    }) as ItemMedia;
}

/**
 * Performs a search of items.
 *
 * @param SearchParameters - Object containing search parameters.
 * @returns A promise that resolves to an object representing details about an item search.
 */
export async function searchItem(ctx: ApiContext, searchParameters: SearchParameters): Promise<Search> {
    return await search(ctx, "/item", "static", searchParameters) as Search;
}
