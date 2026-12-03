import { useState } from "react";
import { Link } from "react-router-dom";
import { getFactions } from "../services/factions";
import { useEffect } from "react";

const questions = [
    {
        question: "Co cenisz najbardziej?",
        answers: [
            { label: "Wiedzę i mądrość", faction: "ateny" },
            { label: "Siłę i dyscyplinę", faction: "sparta" },
            { label: "Honor i sprawiedliwość", faction: "troja" },
            { label: "Władzę i porządek", faction: "olimp" },
            { label: "Pamięć i równowagę", faction: "podziemia" }
        ]
    },
    {
        question: "Zdaj się na los",
        answers: [
            { label: "Próba losu", faction: "ateny" },
            { label: "Próba losu", faction: "podziemia" },
            { label: "Próba losu", faction: "troja" },
            { label: "Próba losu", faction: "olimp" },
            { label: "Ja się na los nigdy nie zdaje", faction: "sparta" }
        ]
    },
    {
        question: "Zeus zaprasza Cię na Olimp. Co robisz?",
        answers: [
            { label: "Pytam, czy mają tam dobrą bibliotekę.", faction: "ateny" },
            { label: "Pytam, gdzie jest sala treningowa.", faction: "sparta" },
            { label: "Sprawdzam, czy ktoś nie potrzebuje pomocy.", faction: "troja" },
            { label: "Od razu pytam o wolne miejsce na tronie.", faction: "olimp" },
            { label: "Najpierw sprawdzam, kto jeszcze dostał zaproszenie.", faction: "podziemia" }
        ]
    },
    {
        question: "Jak reagujesz na konflikt?",
        answers: [
            { label: "Szukam rozwiązania przez rozmowę", faction: "ateny" },
            { label: "Bronię tego, co słuszne", faction: "troja" },
            { label: "Staję do walki", faction: "sparta" },
            { label: "Czekam na właściwy moment", faction: "podziemia" },
            { label: "Przywracam porządek", faction: "olimp" }
        ]
    },
    {
        question: "Meduza staje na Twojej drodze. Co robisz?",
        answers: [
            { label: "Analizuję jej słabości. Każde stworzenie ma jakiś słaby punkt.", faction: "ateny" },
            { label: "Wyciągam broń. Nie po to trenowałem całe życie.", faction: "troja" },
            { label: "Próbuję odwrócić jej uwagę, by inni mogli uciec.", faction: "sparta" },
            { label: "Zastanawiam się, czy można ją przekonać do współpracy.", faction: "olimp" },
            { label: "Pytam, czy zna drogę do Hadesu. Wygląda na dobrze poinformowaną.", faction: "podziemia" }
        ]
    },

    {
        question: "Jaką rolę najchętniej przyjmujesz?",
        answers: [
            { label: "Doradcy", faction: "ateny" },
            { label: "Wojownika", faction: "sparta" },
            { label: "Obrońcy", faction: "troja" },
            { label: "Władcy", faction: "olimp" },
            { label: "Strażnika tajemnic", faction: "podziemia" }
        ]
    },
   
   
    {
        question: "Jak chciałbyś zapisać się w historii?",
        answers: [
            { label: "Jako ten, który wiedział więcej niż wszyscy pozostali.", faction: "ateny" },
            { label: "Jako ten, którego nikt nie zdołał pokonać.", faction: "sparta" },
            { label: "Jako ten, który nie zostawił nikogo w potrzebie.", faction: "troja" },
            { label: "Jako ten, który rozdawał karty.", faction: "olimp" },
            { label: "Jako legenda, o której nawet śmierć nie zapomniała.", faction: "podziemia" }
        ]
    }
];

export default function DestinyTest() {
    const [current, setCurrent] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [result, setResult] = useState(null);
    const [factions, setFactions] = useState([]);

    useEffect(() => {
        getFactions().then(setFactions).catch(console.error);
    }, []);

    function choose(faction) {
        const next = [...answers];
        next[current] = faction;
        setAnswers(next);
    }

function finish() {
    const scores = {};

    answers.forEach(faction => {
        scores[faction] = (scores[faction] || 0) + 1;
    });

    const winner = Object.entries(scores)
        .sort((a, b) => b[1] - a[1])[0]?.[0];

    // Jeśli wynik to podziemia, przypisz ateny
    const finalWinner = winner === "podziemia" ? "ateny" : winner;

    const faction = factions.find(item => item.slug === finalWinner);
    setResult(faction || null);
}

    function restart() {
        setCurrent(0);
        setAnswers([]);
        setResult(null);
    }

    if (result) {
        return (
            <div className="page">
                <section className="section container test-result">
                    <div className="eyebrow">WYROK PRZEZNACZENIA</div>
                    <h1>Twoja droga prowadzi do...</h1>
                    <div className="result-symbol">{result.symbol}</div>
                    <h2>{result.name}</h2>
                    <p>{result.short_description}</p>
                    <Link
                        to={`/grupy/${result.slug}`}
                        className="button button-gold"
                    >
                        Odkryj bohaterów tej grupy
                    </Link>
            
                    <Link to="/grupy" className="button button-outline-dark">
                        Wybierz inną grupę
                    </Link>
                </section>
            </div>
        );
    }

    const question = questions[current];
    const selected = answers[current];

    return (
        <div className="page">
            <section className="section container test-container">
                <h1>Jaką drogę wybierzesz?</h1>
                <p>Odpowiedz na pytania. Odkryj, która grupa jest Ci najbliższa.</p>

                <div className="test-progress">
                    <div style={{ width: `${((current + 1) / questions.length) * 100}%` }} />
                </div>

                <div className="test-counter">
                    Pytanie {current + 1} z {questions.length}
                </div>

                <h2>{question.question}</h2>

                <div className="test-answers">
                    {question.answers.map(answer => (
                        <button
                            key={answer.faction}
                            className={selected === answer.faction ? "test-answer selected" : "test-answer"}
                            onClick={() => choose(answer.faction)}
                        >
                            {answer.label}
                        </button>
                    ))}
                </div>

                <div className="test-navigation">
                    <button
                        className="button button-outline-dark"
                        disabled={current === 0}
                        onClick={() => setCurrent(current - 1)}
                    >
                        Wstecz
                    </button>

                    <button
                        className="button button-gold"
                        disabled={!selected}
                        onClick={() => {
                            if (current === questions.length - 1) finish();
                            else setCurrent(current + 1);
                        }}
                    >
                        {current === questions.length - 1 ? "Poznaj wynik" : "Dalej"}
                    </button>
                </div>
            </section>
        </div>
    );
}
