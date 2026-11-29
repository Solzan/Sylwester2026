import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-grid">
                <div>
                    <div className="footer-brand">TABLICA PRZEZNACZENIA</div>
                    <p>
                        Nie każda legenda zaczyna się od bohatera.
                    </p>
                </div>

                <div>
                    <h4>O świecie</h4>
                    <Link to="/swiat">Historia świata</Link>
                    <Link to="/Grupy">Frakcje</Link>
                    <Link to="/postacie">Postacie</Link>                    
					<Link to="/test-przeznaczenia">Test przeznaczenia</Link>

                </div>

                <div>
                    <h4>Dla uczestników</h4>
                    <Link to="/zasady">Zasady i regulamin</Link>
                    <Link to="/przygotowanie">Przygotowanie</Link>
				    <Link to="/o_nas">O nas</Link>

                </div>
            </div>

            <div className="footer-bottom">
                © {new Date().getFullYear()} Tablica Przeznaczenia
            </div>
        </footer>
    );
}