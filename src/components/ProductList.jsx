// src/components/ProductList.jsx — Member 3
import ProductCard from "./ProductCard";

function isFav(favorites, id) {
  if (Array.isArray(favorites)) return favorites.includes(id);
  if (favorites && typeof favorites.has === "function") return favorites.has(id);
  return false;
}

export default function ProductList({
  products,
  favorites,
  selectedProductId,
  onSelectProduct,
  onToggleFavorite,
  onResetFilters,
}) {
  if (products.length === 0) {
    return (
      <div className="empty-state" style={{ textAlign: "center", padding: "3rem 1rem" }}>
        <p style={{ marginBottom: "1rem", fontSize: "1.05rem" }}>
          Aucun produit ne correspond à votre recherche.
        </p>
        <button type="button" onClick={onResetFilters}>
          Réinitialiser les filtres
        </button>
      </div>
    );
  }

  return (
    <div className="catalog-layout">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={isFav(favorites, product.id)}
          isSelected={selectedProductId === product.id}
          onSelectProduct={onSelectProduct}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
