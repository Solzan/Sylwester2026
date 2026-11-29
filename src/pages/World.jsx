import SectionTitle from "../components/SectionTitle";

export default function World() {
    return (
        <div className="page">
            <section className="page-hero world-hero">
                <div className="eyebrow">MITOLOGIA • LOS • RÓWNOWAGA</div>
                <h1>Historia świata</h1>
                <p>Opowieść o bogach, zmarłych, śmiertelnikach i tablicy starszej niż pamięć.</p>
            </section>

            <section className="section container narrow">
                <SectionTitle
                    eyebrow="PRADAWNE CZASY"
                    centered
                />

                <p> Zanim powstały państwa, świątynie i ludzkie osady, pierwotne siły – Ciemność, Światło, Natura i Ogień – ukształtowały oblicze świata.
                    Z ich mocy pierwotni bogowie stworzyli pradawną Tablicę, na której zapisali porządek istnienia, wyznaczając miejsce i prawa bogom,
                    herosom, śmiertelnikom oraz mieszkańcom Podziemi. </p>
                <p>

                    Przez wieki Tablica strzegła równowagi, a świat trwał w harmonii ustanowionej u zarania dziejów.

                    Lecz z biegiem czasu dawna zgoda ustąpiła miejsca ambicjom i sporom.
                    Bogowie zapragnęli władzy nad losem wszystkich istot, herosi poczuli się zapomniani, śmiertelni zaczęli podważać prawa, których sami nie ustanawiali, a mieszkańcy Podziemi dostrzegli, że żywi zapomnieli o zmarłych.
                    Każdy miał swoje racje, lecz nikt nie chciał ustąpić.
                    </p>
                <p>
                    Wraz z narastającymi konfliktami na pradawnej Tablicy pojawiły się pierwsze rysy. Jej moc słabnie, a porządek chwieje się coraz bardziej.
                    Świat ogarnęły niepokojące zjawiska, a to, co niegdyś wydawało się niemożliwe, stało się rzeczywistością. Bogowie tracą swe moce, ich boski autorytet słabnie, a nad światem zawisło widmo wydarzeń, których konsekwencji nikt nie jest w stanie przewidzieć
                    </p>
            </section>



            <section className="section container narrow">
                <SectionTitle
                    eyebrow="Uczta na Olimpie"
                    title="OBECNE CZASY"
                    centered
                />

                <p>
                    U zarania dziejów, pośród błękitnych wód Morza Egejskiego, majestatycznych gór i żyznych dolin, rozkwitała Hellada – kraina, w której piękno przeplata się z potęgą, a losy śmiertelników od zawsze splatały się z wolą nieśmiertelnych.
                </p>
                <p>

                    Na szczycie Olimpu, pośród marmurowych kolumn i złotych krużganków, przygotowywana jest wielka uczta, na którą zaproszono przedstawicieli wszystkich krain i ludów. Przybywają Ateńczycy, dumni ze swej mądrości, Spartanie, których hart ducha budzi respekt, oraz Trojanie, wciąż pamiętający o dawnej chwale. Nie zabraknie również gości z dalekiego Egiptu, strzegących tajemnic Nilu i pradawnych wierzeń, ani przybyszów z Rzymu, których ambicje sięgają daleko poza granice ich miasta. Wszyscy zasiądą przy wspólnych stołach, niosąc ze sobą własne tradycje, nadzieje i spory.
                </p>
                <p>

                    Uczta ma być czasem spotkania, świętowania i odnowienia dawnych więzi. Lecz pod blaskiem złotych pucharów i dźwiękiem boskiej muzyki kryją się nieufność, ambicje i nierozwiązane konflikty. Każda kraina przybywa z własnymi zamiarami, a nie wszyscy goście pragną zgody. Co więcej, pośród zgromadzonych, ukryci pod różnymi obliczami i obecni w każdej z drużyn, działają mroczni słudzy Ereba – tajemni kapłani, których jedynym celem jest pogrążenie świata w wiecznej ciemności i chaosie.
                </p>

                <p>

Służąc pradawnemu władcy ciemności, sieją niezgodę, podsycają konflikty, knują intrygi i czynią wszystko, by przeszkodzić tym, którzy próbują ocalić dawny porządek. Nikt nie może być pewien, komu ufać ani czy osoba stojąca u jego boku nie skrywa mrocznej tajemnicy. Gdy bogowie wznoszą puchary, a goście zasiadają do uczty, w cieniu dojrzewa plan, który może na zawsze odmienić los wszystkich krain.                </p>

                <blockquote className="lore-quote">
                    „Życie każdego człowieka jest tym, co jego myśli z niego uczynią” Marek Aureliusz
                </blockquote>
            </section>
        </div>
    );
}