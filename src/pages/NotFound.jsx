import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <div className="page">
            <section className="section container not-found">
                <div className="eyebrow">NIEZNANA ŚCIEŻKA</div>
                <h1>Ta droga nie prowadzi do celu.</h1>
                <p>Nie znaleziono strony, której szukasz.</p>
                <Link to="/" className="button button-gold">
                    Wróć na początek
                </Link>
            </section>
        </div>
    );
}