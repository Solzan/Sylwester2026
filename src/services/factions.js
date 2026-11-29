//import { supabase } from "./supabase";

//export async function getFactions() {
//    const { data, error } = await supabase
//        .from("factions")
//        .select("*")
//        .eq("is_active", true)
//        .order("display_order");

//    if (error) throw error;
//    return data;
//}

//export async function getFactionBySlug(slug) {
//    const { data, error } = await supabase
//        .from("factions")
//        .select("*")
//        .eq("slug", slug)
//        .eq("is_active", true)
//        .single();

//    if (error) throw error;
//    return data;
//}



const factions = [
    {
        id: "faction-1",
        name: "Ateny",
        slug: "ateny",
        short_description: "Mądrość, wolność i dyplomacja.",
        description:
            "Ateny są miastem wiedzy, rozmowy i niezależnego myślenia. Ich siła tkwi w mądrości, umiejętności przekonywania i sztuce zawierania sojuszy.",
        values: "Mądrość, wolność, wiedza, dyplomacja",
        symbol: "⚖",
        color: "#b49355",
        image_path: null,
        display_order: 1,
        is_active: true
    },
    {
        id: "faction-2",
        name: "Sparta",
        slug: "sparta",
        short_description: "Siła, honor i dyscyplina.",
        description:
            "Sparta ceni siłę charakteru, lojalność i dyscyplinę. Jej mieszkańcy wierzą, że prawdziwa wartość człowieka ujawnia się w działaniu.",
        values: "Siła, honor, dyscyplina, lojalność",
        symbol: "⚔",
        color: "#8d3e36",
        image_path: null,
        display_order: 2,
        is_active: true
    },
    {
        id: "faction-3",
        name: "Troja",
        slug: "troja",
        short_description: "Duma, sprawiedliwość i odbudowa.",
        description:
            "Troja jest symbolem pamięci, dumy i walki o sprawiedliwość. Jej historia przypomina, że nawet po upadku można szukać nowego początku.",
        values: "Duma, sprawiedliwość, odbudowa, pamięć",
        symbol: "🏛",
        color: "#a87942",
        image_path: null,
        display_order: 3,
        is_active: true
    },
    {
        id: "faction-4",
        name: "Bogowie Olimpu",
        slug: "olimp",
        short_description: "Boska władza i porządek świata.",
        description:
            "Olimp jest siedzibą bogów, których decyzje wpływają na losy śmiertelników. Władza, porządek i boskie prawa stanowią fundament tej grupy.",
        values: "Władza, boskość, porządek, autorytet",
        symbol: "⚡",
        color: "#b99a5b",
        image_path: null,
        display_order: 4,
        is_active: true
    },
    {
        id: "faction-5",
        name: "Podziemia",
        slug: "podziemia",
        short_description: "Przeznaczenie, pamięć i sprawiedliwość.",
        description:
            "Podziemia są krainą zmarłych, pamięci i sprawiedliwości. To miejsce, w którym historia nie kończy się wraz z ostatnim oddechem.",
        values: "Przeznaczenie, pamięć, sprawiedliwość",
        symbol: "☠",
        color: "#77758b",
        image_path: null,
        display_order: 5,
        is_active: true
    }
];

export async function getFactions() {
    return factions
        .filter(faction => faction.is_active)
        .sort((a, b) => a.display_order - b.display_order);
}

export async function getFactionBySlug(slug) {
    const normalizedSlug = slug?.toLowerCase().trim();

    return factions.find(
        faction =>
            faction.slug.toLowerCase() === normalizedSlug &&
            faction.is_active
    ) || null;
}

export async function getFactionById(id) {
    return factions.find(
        faction => faction.id === id && faction.is_active
    ) || null;
}

export async function getFactionByName(name) {
    return factions.find(
        faction => faction.name === name && faction.is_active
    ) || null;
}

export default factions;
