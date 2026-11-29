import { useEffect, useState } from "react";
import SectionTitle from "../components/SectionTitle";
import FactionCard from "../components/FactionCard";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { getFactions } from "../services/factions";

export default function Factions() {
  const [factions, setFactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getFactions()
      .then(setFactions)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page">
      <section className="page-hero">
        <div className="eyebrow">PIĘĆ DRÓG • JEDEN ŚWIAT</div>
        <h1>Grupy</h1>
        <p>Poznaj tych, którzy kształtują losy świata.</p>
      </section>

      <section className="section container">
        <SectionTitle
          eyebrow="WYBIERZ SWOJĄ DROGĘ"
          description="Przeczytaj opisy i zdecyduj, z kim chcesz zasiąść do Uczty."
          centered
        />

        {loading ? (
          <Loading />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : (
          <div className="faction-grid faction-grid-large">
            {factions.map(faction => (
              <FactionCard key={faction.id} faction={faction} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}