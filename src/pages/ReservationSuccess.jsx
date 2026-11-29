import SectionTitle from "../components/SectionTitle";
import RulesBook from "./RulesBook";

export default function Preparation() {
    return (
        <div className="page">
            <section className="page-hero">
                <p className="preparation-notice">
                    NA SKRZYDŁACH APOLLINA WKRÓTCE DOTRZE DO CIEBIE
                    WIADOMOŚĆ E-MAIL Z INFORMACJAMI PRYWATNYMI,
                    WYŁĄCZNIE DLA CIEBIE.
                </p>
            </section>

            <p className="preparation-intro">
                A tymczasem zapoznaj się z zasadami.
                Koniecznie przeczytaj o  artefaktacj, impostorach oraz śmierci.
            </p>

            <RulesBook type="rules" />
        </div>
    );
}