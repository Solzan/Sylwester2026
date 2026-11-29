
import SectionTitle from "../components/SectionTitle";

const gallery = [
    {
        image: "https://lh3.googleusercontent.com/pw/AP1GczNiqgtZNbGFhSBksBp-3RVmTHaeJUj73pwAVtCBFGYmhU40XNcpZNczhovx3hz722FwVFqTaWTpNOScwGxyde7S5jWBWKSSvK39zKvbQ-LjBbkDPw=s250-k-no",
        link: "https://photos.google.com/share/AF1QipP-hg75IhJhb0TCmkRpE0leEbavLWoybiH2y1hDegy-DL9C0f0-spCEFfmJpvx5Gg/photo/AF1QipOY_5N-TokMKft9ztGYRDQzyNCKqyl2FzlR-cA?key=bHVmazVOLTJKTDlXdVFoRVpoQWNtbE9iTkRKRDRR",
        alt: "Wspólne spotkanie SKP4"
    },
    {
        image: "https://lh3.googleusercontent.com/pw/AP1GczPN5zf1D_-52pwOnmQ3RxNT4cgkI_-Fbm3mo9JmpiBGmxjXzj_0sPnQ-BpGFmsCo8EbmjbB36nFbRJyh27P1nystn-9Fg0tVm--osE_r5Cxl4p0rKk=s250-k-no",
        link: "https://photos.google.com/share/AF1QipNUh6gOx9yv3RvplgTFcJXayUlomEia-ywQp8MTnWC640snS8g2H3rMzuRkhvfNcQ/photo/AF1QipPqg4dm3PWNSiZKRZQ-vLDyrglug3_NZvABYtgS?key=Z25vWG9wSlMyeGJ4Y3k0Q3A2cUdDQ0NCQjdETUx3",
        alt: "Sylwestrowe spotkanie SKP4"
    },
    {
        image: "https://lh3.googleusercontent.com/pw/AP1GczPLc-DiAIHSyHegsm8kLc8rhi_fF5bf60Ddl233xgXghckBEzOd6BZlOlvTiEVzvFfT1RD3jlCtjHv49AEu9aT81u2RT67oQu6hHxcUIGSkrY4qJfQ=s250-k-no",
        link: "https://photos.google.com/share/AF1QipNpv35gt6yvZ2xFwenc4sknrAeg-kpZvqb1tGpBlEBJs6gD5qHz8r3PE4Qtb6Gj6g/photo/AF1QipN6jOMcU--2OA-m9dZA1idkTBH3tXgJaoa1OfWL?key=WWFya04wM09mcUNaUTgxOTdIdmJMM0hENkNSOVdn",
        alt: "Grupa SKP4"
    },
    {
        image: "https://lh3.googleusercontent.com/pw/AP1GczMlkLrrrg75uR5ePC8EXJ5N8TzALjZlh0gUJVJ4AExZFgBKTKkiGHqdRNnCWNG3T5l7AOwRCqbHPOaUOemT4AAu7Kv9KxvnY4ucWPAHVsVSaL_i30la=s250-k-no",
        link: "https://photos.google.com/share/AF1QipNpv35gt6yvZ2xFwenc4sknrAeg-kpZvqb1tGpBlEBJs6gD5qHz8r3PE4Qtb6Gj6g/photo/AF1QipPe9TDlQmKYo2zNeW8bICA853wLqhWWqpdfvaVX?key=WWFya04wM09mcUNaUTgxOTdIdmJMM0hENkNSOVdn",
        alt: "Scena z sylwestrowego LARP-a"
    },
    {
        image: "https://lh3.googleusercontent.com/pw/AP1GczPCkgMHJo2rBl4LPMuFKKFYqZBKpIvbfHmlJGSM3TvpXUM30Q0eAqLYYg5QWcFDDEVfZheso1C7OnDl4BpqW3PBFgly7jRLUwGjjCzK21altL9Pmu4=s250-k-no",
        link: "https://photos.google.com/share/AF1QipP-hg75IhJhb0TCmkRpE0leEbavLWoybiH2y1hDegy-DL9C0f0-spCEFfmJpvx5Gg/photo/AF1QipMORimIKRXRdz3md0XmBapc4MiiCjyae7ARRMKK?key=bHVmazVOLTJKTDlXdVFoRVpoQWNtbE9iTkRKRDRR",
        alt: "Zimowa wyprawa SKP4"
    }
];

export default function Rules() {
    return (
        <div className="page">
            <section className="page-hero">
                <div className="eyebrow">POZNAJMY SIĘ</div>
                <h1>Hej, jesteśmy SKP4!</h1>
                <p>
                    Wspólne przygody, podróże i ludzie, z którymi
                    nawet zwykły weekend staje się niezapomniany.
                </p>
            </section>

           

            <section className="section container">
                <SectionTitle
                    eyebrow="KIM JESTEŚMY?"
                    title="Cztery strony świata, jedna ekipa"
                    centered
                />

                <div className="about-intro">
                    <div className="about-text">
                        <p>
                            Jesteśmy SKP4 — grupą ludzi, których łączy
                            ciekawość świata, chęć przeżywania przygód
                            i poznawania nowych osób. Nie siedzimy
                            w miejscu! Organizujemy wycieczki, ruszamy
                            w góry, wskakujemy do kajaków, żeglujemy,
                            jeździmy na rowerach i odkrywamy nowe miejsca.
                        </p>

                        <p>
                            A kiedy akurat nie jesteśmy w drodze,
                            spotykamy się na planszówki,
                            LARP-y, wspólne ogniska, gitarę i śpiewanki.
                            Lubimy zarówno aktywne wyprawy, jak i spokojne
                            wieczory w dobrym towarzystwie.
                        </p>

                        <p>
                            Organizujemy też LARP-y — również w sylwestra!
                            To okazja, żeby na chwilę wejść do innego świata,
                            wcielić się w postać i wspólnie stworzyć historię,
                            którą długo będziemy wspominać.
                        </p>

                       
                    </div>

                </div>

               
                <div className="about-join">
                    <h2>Dołącz do nas i zdobywaj świat!</h2>
                    <p>
                        Nie musisz mieć doświadczenia ani specjalnych
                        umiejętności. Wystarczy chęć poznawania ludzi,
                        odkrywania nowych miejsc i przeżywania przygód.
                    </p>
                    <p className="about-join-highlight">
                        Oto my — czekamy na Ciebie! 
                    </p>
                </div>
            </section>
        </div>
    );
}
