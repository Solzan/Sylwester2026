
import RulesBook from "./RulesBook";
import "./Rules.css";

function Rules() {
    return (
        <div className="page">
            <section className="page-hero">
                <h1>Zasady i regulamin</h1>

                <div className="eyebrow">
                    Pełny regulamin wydarzenia znajduje się{" "}
                    <a
                        href="https://drive.google.com/file/d/1QvXGZ9IxDfdfbipN7qQOw8_ZRxe1P8nV/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            fontSize: "1.25em",
                            fontWeight: "700",
                            color: "#d8bd83",
                            textDecoration: "underline",
                            textUnderlineOffset: "5px",
                            padding: "3px 7px",
                            transition: "color 0.2s ease"
                        }}
                    >
                        pod linkiem
                    </a>.
                </div>
            </section>

            <RulesBook type="rules" />
        </div>
    );
}

export default Rules;
