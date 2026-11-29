import SectionTitle from "../components/SectionTitle";

const checklist = [
    "Zrób test na grupę i wybierz postać, którą chcesz zagrać", 
    "Przeczytaj informacje tajne twej postaci ( będą wysłane Ci na mail)",
    "Zapoznaj się z regulaminem i zasadami gry.",
    "Przygotuj strój pasujący do świata i postaci.",
    "Sprawdź informacje organizacyjne dotyczące miejsca i czasu.",
    "Zabierz wodę i rzeczy osobiste potrzebne podczas wydarzenia.",
    "Weź dobry humor."
];

export default function Preparation() {
    return (
        <div className="page">
            <section className="page-hero">
                <div className="eyebrow">PRZED UCZTĄ</div>
                <h1>Przygotuj się do gry</h1>
            </section>

            <section className="section container narrow">
                <SectionTitle
                    eyebrow="Witaj w świecie LARP"
                    centered
                />

                <p>
                    LARP to gra, w której wcielasz się w postać i wspólnie
                    z innymi uczestnikami tworzysz historię. Nie musisz
                    znać wszystkich zasad ani umieć improwizować jak aktor.
                    Najważniejsze jest zaangażowanie, szacunek i gotowość
                    do wspólnej zabawy.
                </p>

                <h2>Lista przygotowań</h2>

                <div className="preparation-list">
                    {checklist.map(item => (
                        <label key={item}>
                            <input type="checkbox" />
                            <span>{item}</span>
                        </label>
                    ))}
                </div>

                <h2>Strój</h2>
                <p>
                    Postaw na ubrania inspirowane antyczną Grecją, Rzymem
                    lub Egiptem. Nie potrzebujesz profesjonalnego kostiumu.
                    Proste tuniki, płaszcze, pasy, chusty i dodatki mogą
                    wystarczyć, by stworzyć przekonujący wygląd postaci.
                </p>

                
            </section>
        </div>
    );
}