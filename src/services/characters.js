
import { supabase } from "./supabase";
import factions from "./factions";

const CHARACTER_COLUMNS = `
    id,
    faction_id,
    name,
    slug,
    role,
    short_description,
    public_description,
    image_path,
    mortality,
    is_leader,
    is_active,
    display_order,
    created_at
`;

// Pobieranie ID zajętych postaci.
async function getReservedCharacters() {
    const { data, error } = await supabase.rpc(
        "get_reserved_character_ids"
    );

    if (error) throw error;

    return data ?? [];
}

// Pobieranie grup z lokalnego pliku.
function getFactionById(id) {
    return factions.find(item => item.id === id) || null;
}

// Łączenie danych postaci z grupą.
function enrichCharacter(character, reservedIds = new Set()) {
    const faction = getFactionById(character.faction_id);

    return {
        ...character,
        is_reserved: reservedIds.has(character.id),

        faction_name: faction?.name ?? "",
        faction_slug: faction?.slug ?? "",
        faction_color: faction?.color ?? "#b49355",
        faction_symbol: faction?.symbol ?? "",

        factions: faction
    };
}

async function fetchCharacters(query) {
    try {
        const [charactersResult, reservations] = await Promise.all([
            query,
            getReservedCharacters()
        ]);

        const { data, error } = charactersResult;

        if (error) throw error;

        const rows = Array.isArray(data)
            ? data
            : data
                ? [data]
                : [];

        const reservationMap = new Map(
            reservations.map(item => [
                item.character_id,
                {
                    first_name: item.first_name,
                    last_initial: item.last_name?.trim()?.charAt(0).toUpperCase() ?? ""
                }
            ])
        );

        return rows.map(character => {
            const faction = getFactionById(character.faction_id);
            const reservation = reservationMap.get(character.id);

            return {
                ...character,
                is_reserved: !!reservation,
                reserved_by: reservation
                    ? `${reservation.first_name} ${reservation.last_initial}.`
                    : null,

                faction_name: faction?.name ?? "",
                faction_slug: faction?.slug ?? "",
                faction_color: faction?.color ?? "#b49355",
                faction_symbol: faction?.symbol ?? "",
                factions: faction
            };
        });
    } catch (error) {
        throw error;
    }
}

// Wszystkie aktywne postacie.
export async function getCharacters() {
    const query = supabase
        .from("characters")
        .select(CHARACTER_COLUMNS)
        .eq("is_active", true)
        .order("display_order", { ascending: true });

    return fetchCharacters(query);
}

// Postacie wybranej grupy.
export async function getCharactersByFaction(factionId) {
    const query = supabase
        .from("characters")
        .select(CHARACTER_COLUMNS)
        .eq("faction_id", factionId)
        .eq("is_active", true)
        .order("display_order", { ascending: true });

    return fetchCharacters(query);
}

// Postacie według sluga grupy.
export async function getCharactersByFactionSlug(factionSlug) {
    const faction = factions.find(
        item => item.slug === factionSlug
    );

    if (!faction) return [];

    return getCharactersByFaction(faction.id);
}

// Jedna postać według sluga.
export async function getCharacterBySlug(slug) {
    const query = supabase
        .from("characters")
        .select(CHARACTER_COLUMNS)
        .eq("slug", slug)
        .eq("is_active", true)
        .single();

    const results = await fetchCharacters(query);

    return results[0] ?? null;
}

// Jedna postać według UUID.
export async function getCharacterById(id) {
    const query = supabase
        .from("characters")
        .select(CHARACTER_COLUMNS)
        .eq("id", id)
        .eq("is_active", true)
        .single();

    const results = await fetchCharacters(query);

    return results[0] ?? null;
}

// Brak relacji między postaciami.
export async function getCharacterRelationships() {
    return [];
}

// Sprawdzenie dostępności.
export async function isCharacterAvailable(characterId) {
    const reservedIds = await getReservedCharacterIds();

    return !reservedIds.has(characterId);
}

// Lokalna rezerwacja.
export function markCharacterAsReserved(characterId) {
    locallyReservedIds.add(characterId);
}

// Sprawdzenie rezerwacji.
export async function isCharacterReserved(characterId) {
    const reservedIds = await getReservedCharacterIds();

    return reservedIds.has(characterId);
}
