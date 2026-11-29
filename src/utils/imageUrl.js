import { supabase } from "../services/supabase";

export function getImageUrl(path) {
    if (!path) return "/images/placeholder-character.jpg";

    if (path.startsWith("http://") || path.startsWith("https://")) {
        return path;
    }

    const { data } = supabase.storage
        .from("characters")
        .getPublicUrl(path);

    return data.publicUrl;
}