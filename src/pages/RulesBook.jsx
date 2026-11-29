
import {
    useRef,
    useState,
    useLayoutEffect,
    useEffect,
    forwardRef
} from "react";

import HTMLFlipBook from "react-pageflip";
import "./Rules.css";

/* ============================================
   REGULAMIN WYDARZENIA
============================================ */

const rulesSections = [
    {
        title: "ZASADY LARP-OWE I FABULARNE",
        items: [
            <>LARP jest grą fabularną, w której uczestnicy wcielają się w swoje postacie i podejmują decyzje zgodnie z ich motywacjami.</>,
            <>Wszystkie działania powinny być prowadzone w klimacie świata przedstawionego. Zachęcamy do rozmów, negocjacji, sojuszy, intryg, sporów i odgrywania emocji.</>,
            <>Gracze mogą podejmować własne inicjatywy i rozwijać historię swoich postaci, o ile nie naruszają zasad gry i bezpieczeństwa.</>,
            <>Można prowadzić rozmowy dyplomatyczne, zawierać umowy, wymieniać informacje, przekonywać innych do swoich racji i próbować wpływać na decyzje pozostałych grup.</>,
            <>Można kłamać, blefować i ukrywać informacje, jeśli wynika to z fabuły i charakteru postaci.</>,
            <>Nie wolno wykorzystywać wiedzy zdobytej poza grą, aby uzyskać przewagę fabularną.</>,
            <>Nie wolno samodzielnie zmieniać zasad zadań, wymyślać nowych umiejętności ani przypisywać swojej postaci możliwości, których nie ma na karcie.</>,
            <>W przypadku niejasności dotyczących zasad należy zwrócić się do NPC lub organizatorów. Ich decyzje dotyczące mechaniki gry są wiążące.</>,
            <>Należy pamiętać, że celem wydarzenia jest dobra zabawa, aktywne uczestnictwo wszystkich graczy, integracja i współpraca między frakcjami.</>,
            <>Zabroniono kradzieży artefaktów, przedmiotów grupy, jeśli tylko nie jesteś kapłanem Ereba.</>,
            <>Pierwotni bogowie mogą wysłać graczy nieprzestrzegających reguł do Tartaru na określony termin, w przypadku notorycznego powtarzania naruszeń gracz zostaje w Tartarze na wieki wieczne.</>
        ]
    },
    {
        title: "POSTACIE I ZASADY ODGRYWANIA",
        items: [
            <>Każdy uczestnik wybiera postać z przygotowanej biblioteki postaci.</>,
            <>Można również zaproponować własną postać, jednak wymaga ona wcześniejszej akceptacji organizatorów.</>,
            <>Każdy gracz otrzymuje kartę postaci, z którą powinien dokładnie się zapoznać przed rozpoczęciem wydarzenia.</>,
            <>
                Karta postaci może zawierać:
                <ul>
                    <li>informacje publiczne;</li>
                    <li>informacje prywatne;</li>
                    <li>indywidualne cele i zadania;</li>
                    <li>relacje z innymi postaciami;</li>
                    <li>specjalne umiejętności;</li>
                    <li>przypisane przedmioty i artefakty.</li>
                </ul>
            </>,
            <>Informacje publiczne można swobodnie przedstawiać innym uczestnikom. Informacje prywatne należy chronić i ujawniać wyłącznie wtedy, gdy ma to uzasadnienie fabularne.</>,
            <>Każdy uczestnik powinien przygotować strój odpowiedni do wybranej postaci i klimatu wydarzenia.</>,
            <>Jeżeli karta postaci wymaga określonych rekwizytów, należy przygotować je wcześniej. W przypadku problemów z przygotowaniem stroju lub przedmiotu należy skontaktować się z organizatorami.</>,
            <>Gracz powinien zastanowić się nad historią, charakterem, przekonaniami, motywacjami, słabościami i celami swojej postaci.</>,
            <>Postać należy odgrywać zgodnie z jej historią, charakterem, wiedzą i możliwościami.</>,
            <>Postać wie tylko to, co zostało jej przekazane na karcie lub czego dowiedziała się podczas gry. Graj uczciwie, nie wolno wykorzystywać informacji zdobytych poza fabułą do podejmowania decyzji w świecie gry.</>,
            <>Nie wolno narzucać innym uczestnikom sposobu odgrywania ich postaci ani decydować za nich, jak mają reagować.</>,
            <>Każdy gracz powinien dawać innym możliwość aktywnego uczestnictwa w scenach, rozmowach, zadaniach i wydarzeniach.</>
        ]
    },
    {
        title: "FRAKCJE I STRUKTURA GRUP",
        items: [
            <>
                Uczestnicy są podzieleni na pięć głównych grup:
                <ul>
                    <li>Ateny;</li>
                    <li>Sparta;</li>
                    <li>Troja;</li>
                    <li>Bogowie Olimpu;</li>
                    <li>Podziemia – Zmarli.</li>
                </ul>
            </>,
            <>W grupach Aten, Sparty, Troi i Bogów Olimpu będą znajdować się również goście z Egiptu i Rzymu.</>,
            <>W każdej z głównych grup obecni będą herosi, którzy posiadają specjalny status i dodatkowe umiejętności.</>,
            <>Każda grupa powinna ma dwóch liderów które są nieśmiertelni i którzy będą reprezentować grupę podczas wspólnych decyzji i kontaktów z NPC.</>,
            <>Grupy mogą współpracować, zawierać sojusze, prowadzić negocjacje i rywalizować ze sobą zgodnie z fabułą.</>
        ]
    },
    {
        title: "ARTEFAKTY I UMIEJĘTNOŚCI SPECJALNE",
        items: [
            <>W grze będą występować artefakty posiadające specjalne właściwości. Artefakty będą oznaczone zieloną wstążką. Uczestnicy będą mieli możliwość zdobyć artefakty przed grą.</>,
            <>Każdy artefakt działa zgodnie z opisem na doklejonej na nim kartce.</>,
            <>Artefakty można wykorzystywać wyłącznie zgodnie z ich opisem. Nie wolno samodzielnie rozszerzać ich działania.</>,
            <>Umiejętności specjalne postaci można wykorzystywać wyłącznie zgodnie z informacjami zawartymi na karcie postaci.</>,
            <>W przypadku wątpliwości dotyczących działania artefaktu lub umiejętności należy zwrócić się do NPC albo organizatorów.</>
        ]
    },
    {
        title: "ZASADY WALKI",
        items: [
            <>Zero realnej przemocy. Fabularna broń postaci może być wykorzystywana wyłącznie jako element stroju lub dekoracji. Nie wolno używać jej do zadawania ciosów.</>,
            <>Zabronione jest używanie własnej broni, która nie została dopuszczona przez organizatorów.</>
        ]
    },
    {
        title: "IMPOSTORZY – SŁUDZY EREBA I SKRYTOBÓJCY",
        items: [
            <>Wśród uczestników znajdują się tajni słudzy Ereba. Oni dążą do pogrążenia świata w ciemności.</>,
            <>Mogą prowadzić intrygi, przekazywać fałszywe informacje, negocjować, wprowadzać zamieszanie i próbować wpływać na decyzje innych postaci.</>,
            <>Wyłącznie impostorzy mają prawo kraść przedmioty grupy. Pozostali uczestnicy nie mogą kraść, zabierać ani ukrywać fragmentów należących do swojej lub innych grup.</>,
            <>Zdobyte przedmioty impostorzy mają obowiązek przekazywać Erebowi.</>,
            <>Impostor może dokonać skrytobójstwa i zabić inną postać, pokazując jej rytualny przedmiot – lustro chaosu, będący znakiem wykonania skrytobójstwa.</>,
            <>Skrytobójstwo musi zostać przeprowadzone zgodnie z zasadami bezpieczeństwa i mechaniką gry. Samo pokazanie przedmiotu nie może wiązać się z fizycznym atakiem ani narażeniem drugiego uczestnika.</>,
            <>Impostorzy nie mogą niszczyć ani ukrywać dekoracji, fizycznie uniemożliwiać innym wykonywania zadań, oszukiwać w mechanice zadań ani łamać zasad bezpieczeństwa.</>,
            <>Tożsamość impostora jest informacją tajną. Nie należy ujawniać jej innym graczom, nawet jeśli sługa Ereba Cię wyeliminował.</>
        ]
    },
    {
        title: "DECYZJA HEROSÓW – ZDEMASKOWANIE SŁUGI EREBA",
        items: [
            <>Herosi (liderzy) reprezentują swoją grupę w kontaktach z innymi frakcjami oraz NPC. Odpowiadają za przekazywanie informacji, organizację grupy i podejmowanie wspólnych decyzji.</>,
            <>Herosi pełniący funkcję liderów grup mogą wspólnie podjąć decyzję o wskazaniu 1 osoby w swojej grupie podejrzewanej o bycie sługą Ereba.</>,
            <>Decyzja musi zostać podjęta wspólnie przez dwóch herosów-liderów.</>,
            <>Nie można wykorzystać tej zasady do eliminowania kolejnych uczestników ani wielokrotnie zmieniać wskazanej osoby.</>,
            <>Wyeliminowana postać przechodzi do Podziemi i kontynuuje udział w grze jako zwykły członek grupy Zmarłych.</>
        ]
    },
    {
        title: "ŚMIERĆ POSTACI I PRZEJŚCIE DO PODZIEMI",
        items: [
            <>Śmierć postaci nie oznacza końca udziału uczestnika w LARP-ie.</>,
            <>Po śmierci postać natychmiast kończy udział w aktualnej scenie i przez około 1–2 minuty pozostaje w miejscu, odgrywając śmierć.</>,
            <>Następnie Charon przewozi zmarłego przez rzekę do świata zmarłych.</>,
            <>Po przejściu do Podziemi gracz staje się członkiem frakcji Zmarłych i kontynuuje udział w wydarzeniu.</>,
            <>Frakcja Podziemi powiększa się wraz z kolejnymi zmarłymi uczestnikami.</>,
            <>Zmarli nie mogą ponownie umrzeć. Ich dalsza gra odbywa się w ramach frakcji Podziemi.</>,
            <>Herosi i bogowie, którzy nie stracili śmiertelności, posiadają specjalny status wynikający z ich natury. Herosi są początkowo nieśmiertelni.</>,
            <>Jeżeli wszyscy śmiertelni członkowie grupy zginą, herosi tracą status nieśmiertelnych, umierają i dołączają do świata Zmarłych.</>,
            <>Śmierć należy traktować jako zmianę roli i dalszy etap historii, a nie jako karę za przegraną.</>
        ]
    },
    {
        title: "ZASADY DOTYCZĄCE TAJEMNIC I INFORMACJI",
        items: [
            <>Informacje prywatne z kart postaci są przeznaczone wyłącznie dla ich właścicieli.</>,
            <>Można zdobywać informacje poprzez rozmowy, obserwację, negocjacje i wydarzenia fabularne.</>,
            <>Nie wolno czytać cudzych kart postaci, prywatnych instrukcji ani materiałów organizatorów bez zgody właściciela.</>,
            <>Nie wolno wykorzystywać informacji zdobytych poza grą do demaskowania postaci lub uzyskiwania przewagi.</>,
            <>Nie wolno ujawniać postaci kapłanów Ereba innym graczom.</>,
            <>Tajemnice, intrygi i konflikty są częścią rozgrywki, ale nie mogą przenosić się na relacje prywatne między uczestnikami.</>
        ]
    },
    {
        title: "BEZPIECZEŃSTWO I WZAJEMNY SZACUNEK",
        items: [
            <>Bezpieczeństwo uczestników jest najważniejsze. Żaden element fabuły, zadania ani odgrywania postaci nie może usprawiedliwiać narażania kogokolwiek na niebezpieczeństwo lub dyskomfort.</>,
            <>Każdy uczestnik ma obowiązek szanować granice fizyczne i psychiczne pozostałych graczy. Nie wolno zmuszać nikogo do wykonywania czynności, których nie chce wykonywać.</>,
            <>Zabójstwo i przemoc występujące podczas gry są wyłącznie fikcyjne i odbywają się zgodnie z ustalonymi regułami. Obowiązuje zakaz stosowania prawdziwej przemocy fizycznej.</>,
            <>Każdy uczestnik może w dowolnym momencie powiedzieć „STOP”, jeśli sytuacja staje się niebezpieczna lub przekracza jego granice. Wszyscy gracze muszą natychmiast przerwać działanie.</>,
            <>Nie wolno niszczyć dekoracji, rekwizytów ani wyposażenia obiektu. Nie wolno również zabierać przedmiotów należących do organizatorów lub innych uczestników, chyba że są elementem mechaniki gry.</>,
            <>Polecenia organizatorów dotyczące bezpieczeństwa, przebiegu gry i zasad są wiążące.</>,
            <>NPC są odpowiedzialni za prowadzenie zadań, wydarzeń fabularnych i przekazywanie informacji uczestnikom, mogą wyjaśniać mechanikę gry, rozstrzygać spory dotyczące zadań oraz reagować na nieprzewidziane sytuacje.</>,
            <>Organizatorzy mają prawo zatrzymać grę, zmienić przebieg wydarzenia lub podjąć decyzję w sytuacji, której nie obejmuje regulamin.</>,
            <>Decyzje organizatorów są nadrzędne wobec mechaniki fabularnej.</>,
            <>Gra odbywa się wyłącznie na terenie wskazanym przez organizatorów. Uczestnicy nie mogą opuszczać wyznaczonego obszaru w ramach działań fabularnych bez zgody organizatorów.</>,
            <>Pomieszczenia, przedmioty i miejsca oznaczone jako niedostępne są wyłączone z rozgrywki.</>,
            <>Zabronione jest wchodzenie na miejsca niebezpieczne, wspinanie się na elementy wyposażenia, otwieranie zamkniętych pomieszczeń i podejmowanie działań mogących uszkodzić obiekt.</>
        ]
    },
    {
        title: "ZASADY DLA UCZESTNIKÓW POZA GRĄ",
        items: [
            <>Każdy uczestnik powinien odróżniać wiedzę i emocje swojej postaci od własnych.</>,
            <>Konflikty między postaciami nie oznaczają konfliktów między graczami.</>,
            <>Nie należy traktować fabularnych zdrad, kłamstw, porażek ani śmierci postaci osobiście.</>,
            <>Jeżeli uczestnik potrzebuje przerwy, może wyjść z gry i poinformować o tym organizatorów.</>,
            <>W sytuacjach niejasnych należy zwrócić się do organizatorów zamiast samodzielnie interpretować lub zmieniać zasady.</>
        ]
    },
    {
        title: "NAJWAŻNIEJSZE – DOBRA ZABAWA",
        items: [
            <>Najważniejszym celem wydarzenia jest dobra zabawa wszystkich uczestników.</>,
            <>Zachęcamy do kreatywności, improwizacji, współpracy, odgrywania postaci i aktywnego udziału w historii.</>,
            <>Każdy uczestnik ma wpływ na przebieg wydarzeń i może stać się ważną częścią opowieści.</>,
            <>Pamiętajcie, że nie chodzi wyłącznie o zwycięstwo jednej grupy. Najważniejsze jest wspólne przeżycie historii, integracja i dobra zabawa.</>,
            <>Niech Wasze decyzje, sojusze i działania zapiszą się w historii świata!</>
        ]
    }
];

/* ============================================
   ZASADY POSTACI
   Ta zawartość jest zawsze przechowywana tutaj.
============================================ */

const characterRules = [
    {
        title: "ZASADY TWORZENIA POSTACI",
        items: [
            <>Każdy uczestnik wybiera jedną postać.</>,
            <>Postać musi posiadać własną historię.</>,
            <>Każdy uczestnik powinien zapoznać się ze swoją kartą postaci.</>
        ]
    },
    {
        title: "INFORMACJE O POSTACI",
        items: [
            <>Informacje publiczne można przekazywać innym uczestnikom.</>,
            <>Informacje prywatne należy chronić.</>
        ]
    }
];

/* ============================================
   POJEDYNCZA STRONA
============================================ */

const BookPage = forwardRef(({ children, pageNumber }, ref) => (
    <div className="book-page" ref={ref}>
        <div className="book-page-content">
            {children}
        </div>

        <div className="book-page-number">
            {String(pageNumber).padStart(2, "0")}
        </div>
    </div>
));

BookPage.displayName = "BookPage";

/* ============================================
   KSIĄŻKA
============================================ */

function RulesBook({ type = "rules" }) {
    const activeSections =
        type === "characters" ? characterRules : rulesSections;

    const bookRef = useRef(null);
    const wrapperRef = useRef(null);
    const measureRef = useRef(null);

    const [pages, setPages] = useState([]);
    const [measureSize, setMeasureSize] = useState({
        width: 620,
        height: 680
    });

    const flipNext = () => {
        bookRef.current?.pageFlip()?.flipNext();
    };

    const flipPrevious = () => {
        bookRef.current?.pageFlip()?.flipPrev();
    };

    /* DOPASOWANIE WYMIARÓW */

    useEffect(() => {
        const updateSize = () => {
            if (!wrapperRef.current) return;

            const screenWidth = window.innerWidth;
            const wrapperWidth = wrapperRef.current.clientWidth;

            const pageWidth = screenWidth <= 600
                ? Math.max(280, wrapperWidth - 20)
                : Math.min(620, Math.max(280, (wrapperWidth - 40) / 2));

            const pageHeight = screenWidth <= 600
                ? Math.max(420, Math.min(620, window.innerHeight * 0.76))
                : screenWidth <= 1100
                    ? Math.max(450, Math.min(650, window.innerHeight * 0.75))
                    : 680;

            setMeasureSize({
                width: pageWidth,
                height: pageHeight
            });
        };

        updateSize();

        const observer = new ResizeObserver(updateSize);

        if (wrapperRef.current) {
            observer.observe(wrapperRef.current);
        }

        window.addEventListener("resize", updateSize);

        return () => {
            observer.disconnect();
            window.removeEventListener("resize", updateSize);
        };
    }, []);

    /* AUTOMATYCZNY PODZIAŁ NA STRONY */

    useLayoutEffect(() => {
        const root = measureRef.current;

        if (!root) return;

        const newPages = [];

        activeSections.forEach((section, sectionIndex) => {
            const measurementPage = root.querySelector(
                `[data-measure-section="${sectionIndex}"]`
            );

            if (!measurementPage) return;

            const content = measurementPage.querySelector(
                ".book-page-content"
            );

            const title = measurementPage.querySelector("h3");

            const listItems = Array.from(
                measurementPage.querySelectorAll("ol > li")
            );

            if (!content || !title) return;

            const contentStyle = window.getComputedStyle(content);

            const paddingTop =
                parseFloat(contentStyle.paddingTop) || 0;

            const paddingBottom =
                parseFloat(contentStyle.paddingBottom) || 0;

            const titleStyle = window.getComputedStyle(title);

            const titleHeight =
                title.getBoundingClientRect().height +
                (parseFloat(titleStyle.marginTop) || 0) +
                (parseFloat(titleStyle.marginBottom) || 0);

            const availableHeight =
                content.clientHeight -
                paddingTop -
                paddingBottom -
                titleHeight;

            const itemHeights = listItems.map((item) => {
                const style = window.getComputedStyle(item);

                return (
                    item.getBoundingClientRect().height +
                    (parseFloat(style.marginTop) || 0) +
                    (parseFloat(style.marginBottom) || 0)
                );
            });

            let currentItems = [];
            let currentHeight = 0;
            let continuation = false;

            const savePage = () => {
                if (currentItems.length === 0) return;

                newPages.push({
                    title: section.title,
                    continuation,
                    items: currentItems
                });

                currentItems = [];
                currentHeight = 0;
                continuation = true;
            };

            section.items.forEach((item, itemIndex) => {
                const itemHeight = itemHeights[itemIndex] || 0;

                if (
                    currentItems.length > 0 &&
                    currentHeight + itemHeight > availableHeight
                ) {
                    savePage();
                }

                currentItems.push({
                    content: item,
                    originalIndex: itemIndex
                });

                currentHeight += itemHeight;
            });

            savePage();
        });

        setPages(newPages);
    }, [activeSections, measureSize]);

    /* RENDER */

    return (
        <div className="book-wrapper" ref={wrapperRef}>

            {/* UKRYTY OBSZAR POMIAROWY */}

            <div
                className="book-measure"
                ref={measureRef}
                aria-hidden="true"
                style={{
                    width: `${measureSize.width}px`,
                    height: `${measureSize.height}px`
                }}
            >
                {activeSections.map((section, sectionIndex) => (
                    <div
                        className="book-page"
                        data-measure-section={sectionIndex}
                        key={`measure-${sectionIndex}`}
                        style={{
                            width: `${measureSize.width}px`,
                            height: `${measureSize.height}px`
                        }}
                    >
                        <div className="book-page-content">
                            <h3>{section.title}</h3>

                            <ol>
                                {section.items.map((item, itemIndex) => (
                                    <li key={itemIndex}>
                                        {item}
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                ))}
            </div>

            {/* NAWIGACJA */}

            <div className="book-navigation">
                <button
                    className="book-nav-button"
                    onClick={flipPrevious}
                    aria-label="Poprzednia strona"
                    disabled={pages.length === 0}
                >
                    ‹
                </button>

                <span className="book-nav-label" />

                <button
                    className="book-nav-button"
                    onClick={flipNext}
                    aria-label="Następna strona"
                    disabled={pages.length === 0}
                >
                    ›
                </button>
            </div>

            <div
                className="book-hover-left"
                onMouseEnter={flipPrevious}
            />

            {/* KSIĄŻKA */}

            {pages.length > 0 && (
                <HTMLFlipBook
                    key={type}
                    ref={bookRef}
                    width={measureSize.width}
                    height={measureSize.height}
                    size="stretch"
                    minWidth={280}
                    maxWidth={620}
                    minHeight={400}
                    maxHeight={680}
                    maxShadowOpacity={0.5}
                    showCover={false}
                    usePortrait={true}
                    startPage={0}
                    mobileScrollSupport={true}
                    useMouseEvents={true}
                    drawShadow={true}
                    flippingTime={1000}
                    className="rules-book"
                >
                    {pages.map((page, pageIndex) => (
                        <BookPage
                            key={`${type}-page-${pageIndex}`}
                            pageNumber={pageIndex + 1}
                        >
                            <h3>
                                {page.title}
                                {page.continuation
                                    ? ""
                                    : ""}
                            </h3>

                            <ol start={page.items[0].originalIndex + 1}>
                                {page.items.map((item) => (
                                    <li key={item.originalIndex}>
                                        {item.content}
                                    </li>
                                ))}
                            </ol>
                        </BookPage>
                    ))}
                </HTMLFlipBook>
            )}

            <div
                className="book-hover-right"
                onMouseEnter={flipNext}
            />

        </div>
    );
}

export default RulesBook;
