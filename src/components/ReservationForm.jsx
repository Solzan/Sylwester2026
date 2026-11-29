import { useState } from "react";
import { reserveCharacter } from "../services/reservations";

export default function ReservationForm({
    character,
    onSuccess
}) {
    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        acceptedRules: false
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    function update(name, value) {
        setForm(previous => ({
            ...previous,
            [name]: value
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        if (!form.acceptedRules) {
            setError("Musisz zaakceptować regulamin.");
            return;
        }

        setLoading(true);

        try {
            const reservation = await reserveCharacter({
                character_id: character.id,
                first_name: form.firstName,
                last_name: form.lastName,
                email: form.email,
                accepted_rules: form.acceptedRules
            });

            onSuccess(reservation);
        } catch (err) {
            setError(err.message || "Nie udało się zarezerwować postaci.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <form className="reservation-form" onSubmit={handleSubmit}>
            <h3>Zarezerwuj postać</h3>

            <p>
                Wybrana postać:
                <strong> {character.name}</strong>
            </p>

            <label>
                Imię
                <input
                    required
                    value={form.firstName}
                    onChange={e => update("firstName", e.target.value)}
                    autoComplete="given-name"
                />
            </label>

            <label>
                Nazwisko
                <input
                    required
                    value={form.lastName}
                    onChange={e => update("lastName", e.target.value)}
                    autoComplete="family-name"
                />
            </label>

            <label>
                Adres e-mail
                <input
                    required
                    type="email"
                    value={form.email}
                    onChange={e => update("email", e.target.value)}
                    autoComplete="email"
                />
            </label>

            <label className="checkbox-label">
                <input
                    type="checkbox"
                    checked={form.acceptedRules}
                    onChange={e => update("acceptedRules", e.target.checked)}
                />
                <span>
                    Akceptuję regulamin i zasady uczestnictwa.
                </span>
            </label>

            {error && <div className="form-error">{error}</div>}

            <button
                type="submit"
                className="button button-gold button-full"
                disabled={loading}
            >
                {loading ? "Rezerwowanie..." : "Potwierdzam rezerwację"}
            </button>

            <small>
                Po potwierdzeniu rezerwacji nie będzie możliwości
                samodzielnej zmiany postaci.
            </small>
        </form>
    );
}