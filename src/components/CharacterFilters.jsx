export default function CharacterFilters({
    factions,
    selectedFaction,
    onFactionChange,
    search,
    onSearchChange
}) {
    return (
        <div className="character-filters">
            <input
                type="search"
                placeholder="Szukaj postaci..."
                value={search}
                onChange={e => onSearchChange(e.target.value)}
            />

            <select
                value={selectedFaction}
                onChange={e => onFactionChange(e.target.value)}
            >
                <option value="">Wszystkie grupy</option>

                {factions.map(faction => (
                    <option key={faction.id} value={faction.id}>
                        {faction.name}
                    </option>
                ))}
            </select>
        </div>
    );
}