
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Crown, ArrowLeft } from "lucide-react";
import {
    getCharacterBySlug,
    getCharacterRelationships
} from "../services/characters";
import ReservationForm from "../components/ReservationForm";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

export default function CharacterDetails() {
    const { slug } = useParams();
    const navigate = useNavigate();

    const [character, setCharacter] = useState(null);
    const [relationships, setRelationships] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function load() {
            try {
                setLoading(true);
                setError("");

                const data = await getCharacterBySlug(slug);
                setCharacter(data);

                const relationData = await getCharacterRelationships(data.id);
                setRelationships(relationData);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        load();
    }, [slug]);

    if (loading) return <Loading />;
    if (error) return <ErrorMessage message={error} />;
    if (!character) return null;

    function handleSuccess(reservation) {
        navigate("/rezerwacja/sukces", {
            state: { reservation }
        });
    }

    return (
        <div className="page">
            <section className="section container">
                <Link to="/postacie" className="back-link">
                    <ArrowLeft size={16} /> Wróć do postaci
                </Link>

                <div className="character-detail">

                    {/* KOLUMNA 1 — REZERWACJA */}
                    <aside className="character-detail-reservation">
                        <ReservationForm
                            character={character}
                            onSuccess={handleSuccess}
                        />
                    </aside>

                    {/* KOLUMNA 2 — OPIS POSTACI */}
                    <div className="character-detail-content">
                        <div
                            className="eyebrow"
                            style={{ color: character.factions?.color }}
                        >
                            {character.factions?.name}
                        </div>

                        <h1>{character.name}</h1>

                        {character.is_leader && (
                            <div className="leader-detail">
                                <Crown size={17} /> Lider grupy
                            </div>
                        )}

                        {character.role && (
                            <div className="character-role">
                                {character.role}
                            </div>
                        )}

                        <div className="character-meta">
                            {character.mortality === "immortal"
                                ? "Nieśmiertelny"
                                : character.mortality === "mortal"
                                    ? "Śmiertelny"
                                    : "Nieokreślona śmiertelność"}
                        </div>

                        <p className="character-long-description">
                            {character.public_description}
                        </p>
                    </div>

                </div>
            </section>

            {relationships.length > 0 && (
                <section className="section section-light">
                    <div className="container">
                        <h2>Relacje</h2>

                        <div className="relationship-list">
                            {relationships.map(relation => (
                                <article
                                    key={relation.id}
                                    className="relationship-card"
                                >
                                    <h3>
                                        {relation.related_character?.name}
                                    </h3>
                                    <p>{relation.description}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
}
