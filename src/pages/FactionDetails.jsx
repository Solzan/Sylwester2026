import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getFactionBySlug } from "../services/factions";
import { getCharactersByFaction } from "../services/characters";
import CharacterCard from "../components/CharacterCard";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { getImageUrl } from "../utils/imageUrl";

export default function FactionDetails() {
    const { slug } = useParams();

    const [faction, setFaction] = useState(null);
    const [characters, setCharacters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function load() {
            try {

                const factionData = await getFactionBySlug(slug);
                const characterData = await getCharactersByFaction(factionData.id);

                setFaction(factionData);
                setCharacters(characterData);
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
    if (!faction) return null;

    return (
        <div className="page">
            <section
                className="faction-detail-hero"
                style={{ "--faction-color": faction.color }}
            >
                {faction.image_path && (
                    <img src={getImageUrl(faction.image_path)} alt="" />
                )}

                <div className="faction-detail-overlay" />

                <div className="faction-detail-content">
                    <div className="faction-symbol">{faction.symbol}</div>
                    <h1>{faction.name}</h1>
                    <p>{faction.description}</p>
                </div>
            </section>

            <section className="section section-light">
                <div className="container">

                    {characters.length === 0 ? (
                        <p>Postacie tej grupy zostaną przedstawione wkrótce.</p>
                    ) : (
                        <div className="character-grid">
                            {characters.map(character => (
                                <CharacterCard key={character.id} character={character} />
                            ))}
                        </div>
                    )}

                    <Link to="/postacie" className="text-link">
                        Zobacz wszystkie postacie →
                    </Link>
                </div>
            </section>
        </div>
    );
}