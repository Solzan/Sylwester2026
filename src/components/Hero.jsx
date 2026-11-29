
import { Link } from "react-router-dom";
import GoldenParticles from "../components/GoldenParticles";

export default function Hero() {
    return (
        <section className="hero">
            <div className="hero-overlay" />

            <GoldenParticles />

            <div className="hero-content">
                <div className="eyebrow">
                    MITOLOGICZNY SYLWESTROWY LARP
                </div>

                <h1>
                    TABLICA
                    <span>PRZEZNACZENIA</span>
                </h1>

                <div className="hero-divider">
                    <span />
                    ✦
                    <span />
                </div>

                <p>
                    Wielka sława czeka na tych, którzy odważą się
                    przekroczyć granicę między legendą a rzeczywistością.
                </p>

                <div className="hero-actions">
                    <Link to="/test-przeznaczenia" className="button button-gold">
                        Odkryj swoje przeznaczenie
                    </Link>

                    <Link to="/postacie" className="button button-outline">
                        Poznaj bohaterów
                    </Link>
                </div>
            </div>

            <div className="hero-bottom">
                <span>LOS JEST ZAPISANY NA KAMIENIU</span>
                <span>WYBÓR NALEŻY DO CIEBIE</span>
            </div>
        </section>
    );
}
