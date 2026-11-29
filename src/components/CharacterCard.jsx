import { Link } from "react-router-dom";
import { Crown, UserRound } from "lucide-react";
import { getImageUrl } from "../utils/imageUrl";

export default function CharacterCard({ character }) {
    return (
        <article className={`character-card ${character.is_reserved ? "is-reserved" : ""}`}>
            <Link
                to={`/postacie/${character.slug}`}
                className="character-image-wrap"
            >
                {character.image_path ? (
                    <img
                        src={getImageUrl(character.image_path)}
                        alt={character.name}
                        className="character-image"
                        loading="lazy"
                    />
                ) : (
                    <div className="character-placeholder">
                        <UserRound size={50} />
                    </div>
                )}

                {character.is_leader && (
                    <span className="leader-label">
                        <Crown size={14} /> LIDER
                    </span>
                )}

                {character.is_reserved && (
                    <span className="reserved-label">
                        ZAJĘTA
                    </span>
                )}
            </Link>

            <div className="character-card-body">
                <div
                    className="character-faction"
                    style={{ color: character.factions?.color }}
                >
                    {character.factions?.name}
                </div>

                <h3>{character.name}</h3>

                {character.role && (
                    <div className="character-role">
                        {character.role}
                    </div>
                )}

                <p>
                    {character.short_description || character.public_description}
                </p>

                {character.is_reserved && (
                    <div className="character-reserved">
                        <span className="character-reserved-label">
                            Postać zarezerwowana przez
                        </span>
                        <span className="character-reserved-name">
                            {character.reserved_by}
                        </span>
                    </div>
                )}

                <div className="character-card-bottom">
                    <span className="mortality">
                        {character.mortality === "immortal"
                            ? "Nieśmiertelny"
                            : character.mortality === "mortal"
                                ? "Śmiertelny"
                                : "Nieokreślony"}
                    </span>

                    <Link to={`/postacie/${character.slug}`}>
                        Poznaj postać →
                    </Link>
                </div>
            </div>
        </article>
    );
}