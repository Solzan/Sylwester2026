import { useEffect, useMemo, useState } from "react";
import SectionTitle from "../components/SectionTitle";
import CharacterCard from "../components/CharacterCard";
import CharacterFilters from "../components/CharacterFilters";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { getFactions } from "../services/factions";
import { getCharacters } from "../services/characters";

export default function Characters() {
    const [characters, setCharacters] = useState([]);
    const [factions, setFactions] = useState([]);
    const [selectedFaction, setSelectedFaction] = useState("");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function load() {
            try {
                const [characterData, factionData] = await Promise.all([
                    getCharacters(),
                    getFactions()
                ]);

                setCharacters(characterData);
                setFactions(factionData);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        load();
    }, []);

    const filteredCharacters = useMemo(() => {
        return characters.filter(character => {
            const matchesFaction =
                !selectedFaction ||
                character.faction_id === selectedFaction;

            const query = search.toLowerCase();

            const matchesSearch =
                !query ||
                character.name.toLowerCase().includes(query) ||
                (character.role || "").toLowerCase().includes(query) ||
                (character.short_description || "").toLowerCase().includes(query);

            return matchesFaction && matchesSearch;
        });
    }, [characters, selectedFaction, search]);

    return (
        <div className="page">
            <section className="page-hero">
                <div className="eyebrow">KSIĘGA POSTACI</div>
                <h1>Wybierz swoją postać</h1>
                <p>Każda historia zaczyna się od wyboru.</p>
            </section>

            <section className="section container">
                <SectionTitle
                    eyebrow="KATALOG BOHATERÓW"
                 
                    centered
                />

                {loading ? (
                    <Loading />
                ) : error ? (
                    <ErrorMessage message={error} />
                ) : (
                    <>
                        <CharacterFilters
                            factions={factions}
                            selectedFaction={selectedFaction}
                            onFactionChange={setSelectedFaction}
                            search={search}
                            onSearchChange={setSearch}
                        />

                        <div className="results-count">
                            Liczba postaci: {filteredCharacters.length}
                        </div>

                        {filteredCharacters.length === 0 ? (
                            <div className="empty-state">
                                Nie znaleziono postaci spełniających kryteria.
                            </div>
                        ) : (
                            <div className="character-grid">
                                {filteredCharacters.map(character => (
                                    <CharacterCard
                                        key={character.id}
                                        character={character}
                                    />
                                ))}
                            </div>
                        )}
                    </>
                )}
            </section>
        </div>
    );
}