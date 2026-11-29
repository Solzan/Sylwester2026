export default function SectionTitle({
    eyebrow,
    title,
    description,
    centered = false
}) {
    return (
        <div className={`section-title ${centered ? "centered" : ""}`}>
            {eyebrow && <div className="eyebrow">{eyebrow}</div>}
            <h2>{title}</h2>
            {description && <p>{description}</p>}
        </div>
    );
}