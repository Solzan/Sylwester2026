import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import SectionTitle from "../components/SectionTitle";
import FactionCard from "../components/FactionCard";
import CharacterCard from "../components/CharacterCard";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { getFactions } from "../services/factions";
import { getCharacters } from "../services/characters";

export default function Home() {
    const [factions, setFactions] = useState([]);
    const [characters, setCharacters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function load() {
            try {
                const [factionData, characterData] = await Promise.all([
                    getFactions(),
                    getCharacters()
                ]);

                setFactions(factionData);
                setCharacters(characterData.slice(0, 3));
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        load();
    }, []);

    return (
        <>
            <Hero />

            <section className="section container intro-section">
                <SectionTitle
                    title="WEJŚCIE DO MITU"
                    centered
                />

                <p className="intro-text">
                    Olimp otwiera swe bramy, a przy wspólnych stołach zasiądą przedstawiciele odległych krain i wielkich cywilizacji. Przyjmij zaproszenie na ucztę bogów, poznaj niezwykłych gości i stań się częścią wydarzenia, które może odmienić los całego świata. Twoje miejsce przy stole już czeka.
                </p>

                <div className="center-action">
                    <Link to="/swiat" className="button button-outline-dark">
                        Czytaj pełną historię świata
                    </Link>
                </div>
            </section>

            <section className="section section-dark">
                <div className="container">
                    <SectionTitle
                        eyebrow="PIĘĆ DRÓG"
                        title="Wybierz swoją grupę"
                        description="Każda ma własne wartości, ambicje i spojrzenie na świat."
                        centered
                    />

                    {loading ? (
                        <Loading />
                    ) : error ? (
                        <ErrorMessage message={error} />
                    ) : (
                        <div className="faction-grid">
                            {factions.map(faction => (
                                <FactionCard key={faction.id} faction={faction} />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <section className="section container">
                <SectionTitle
                    eyebrow="BOHATEROWIE UCZTY"
                    title="Poznaj postacie"
                    description="Wybierz postać, której historia stanie się częścią Twojej opowieści."
                    centered
                />

                {loading ? (
                    <Loading />
                ) : error ? (
                    <ErrorMessage message={error} />
                ) : (
                    <div className="character-grid">
                        {characters.map(character => (
                            <CharacterCard key={character.id} character={character} />
                        ))}
                    </div>
                )}

                <div className="center-action">
                    <Link to="/postacie" className="button button-gold">
                        Zobacz wszystkie postacie
                    </Link>
                </div>
            </section>


            <section className="destiny-banner">
                <div className="container">
                    <div className="eyebrow">ZANIM PRZEKROCZYSZ PRÓG</div>

                    <h2>Poznaj prawa tego świata</h2>

                    <p>
                        Każdy mit rządzi się własnymi prawami.
                        Poznaj zasady, odkryj granice gry
                        i przygotuj się na historię, którą wspólnie stworzymy.
                    </p>

                    <Link to="/zasady" className="button button-gold">
                        Poznaj reguły
                    </Link>
                </div>
            </section>

        </>
    );
}