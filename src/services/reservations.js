
import { supabase } from "./supabase";

import {
    getCharacterById,
    getCharacterBySlug
} from "./characters";


function validateReservation(data) {
    if (!data.first_name?.trim()) {
        throw new Error("Podaj imiê.");
    }

    if (!data.last_name?.trim()) {
        throw new Error("Podaj nazwisko.");
    }

    if (!data.email?.trim()) {
        throw new Error("Podaj adres e-mail.");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(data.email.trim())) {
        throw new Error("Podaj poprawny adres e-mail.");
    }

    if (!data.character_id && !data.character_slug) {
        throw new Error("Nie wybrano postaci.");
    }

    if (data.accepted_rules !== true) {
        throw new Error("Musisz zaakceptowaæ regulamin.");
    }
}


export async function reserveCharacter(data) {
    validateReservation(data);

    const character = data.character_id
        ? await getCharacterById(data.character_id)
        : await getCharacterBySlug(data.character_slug);

    if (!character) {
        throw new Error("Nie znaleziono wybranej postaci.");
    }

    const reservationData = {
        character_id: character.id,
        first_name: data.first_name.trim(),
        last_name: data.last_name.trim(),
        email: data.email.trim().toLowerCase(),
        accepted_rules: true
    };

    const { error } = await supabase
        .from("character_reservations")
        .insert(reservationData);

    if (error) {
        if (
            error.code === "23505" ||
            error.message?.includes("unique_character_reservation")
        ) {
            throw new Error("Ta postaæ zosta³a ju¿ zarezerwowana.");
        }

        if (error.code === "23514") {
            throw new Error("Nie spe³niono wymagañ rezerwacji.");
        }

        throw error;
    }

    return {
        ...reservationData,
        character: {
            id: character.id,
            name: character.name,
            slug: character.slug,
            faction_name: character.faction_name
        }
    };
}
