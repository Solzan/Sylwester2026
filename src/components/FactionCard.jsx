import { Link } from "react-router-dom";
import { getImageUrl } from "../utils/imageUrl";

export default function FactionCard({ faction }) {
    return (
        <Link
            to={`/grupy/${faction.slug}`}
            className="faction-card"
            style={{ "--faction-color": faction.color || "#b99a5b" }}
        >
            {faction.image_path && (
                <img
                    src={getImageUrl(faction.image_path)}
                    alt={faction.name}
                    className="faction-image"
                />
            )}

            <div className="faction-card-content">
                <div className="faction-symbol">{faction.symbol || "✦"}</div>
                <h3>{faction.name}</h3>
                <p>{faction.short_description}</p>
                <span className="text-link">Poznaj grupę →</span>
            </div>
        </Link>
    );
}