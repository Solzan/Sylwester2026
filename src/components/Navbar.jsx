import { NavLink, Link } from "react-router-dom";
import { Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";

const links = [
    { to: "/", label: "Strona główna", end: true },
    { to: "/swiat", label: "Świat" },
    { to: "/grupy", label: "Grupy" },
    { to: "/postacie", label: "Postacie" },
    { to: "/test-przeznaczenia", label: "Test przeznaczenia" },
    { to: "/zasady", label: "Zasady" },
    { to: "/przygotowanie", label: "Przygotowanie" }
];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="navbar">
            <div className="nav-inner">
                <Link to="/" className="brand" onClick={() => setOpen(false)}>
                    <span>
                        MITOLOGICZNY
                        <small>SYLWESTER</small>
                    </span>
                </Link>

                <button
                    className="mobile-menu"
                    onClick={() => setOpen(!open)}
                    aria-label="Otwórz menu"
                >
                    {open ? <X /> : <Menu />}
                </button>

                <nav className={open ? "nav-links open" : "nav-links"}>
                    {links.map(link => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end={link.end}
                            onClick={() => setOpen(false)}
                        >
                            {link.label}
                        </NavLink>
                    ))}

                    <Link
                        to="/postacie"
                        className="nav-cta"
                        onClick={() => setOpen(false)}
                    >
                        Wybierz postać
                    </Link>
                </nav>
            </div>
        </header>
    );
}