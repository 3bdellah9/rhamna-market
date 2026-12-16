
function SearchFilterBar({
  categories,
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  onlyAvailable,
  onToggleAvailable,
  onlyFavorites,
  onToggleFavorites,
  onResetFilters,
}) {
  return (
    <div className="filters-bar">
      {/* Recherche */}
      <input
        type="text"
        placeholder="Rechercher un produit..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      {/* Catégories */}
      <div className="categories">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onCategoryChange(cat)}
            style={{
              backgroundColor:
                selectedCategory === cat ? "#2563eb" : "#e5e7eb",
              color:
                selectedCategory === cat ? "#ffffff" : "#222222",
              padding: "10px 15px",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Filtres */}
      <label>
        <input
          type="checkbox"
          checked={onlyAvailable}
          onChange={(e) => onToggleAvailable(e.target.checked)}
        />
        En stock uniquement
      </label>

      <label>
        <input
          type="checkbox"
          checked={onlyFavorites}
          onChange={(e) => onToggleFavorites(e.target.checked)}
        />
        Favoris uniquement
      </label>

      {/* Réinitialiser */}
      <button type="button" onClick={onResetFilters}>
        Réinitialiser
      </button>
    </div>
  );
}

export default SearchFilterBar;
