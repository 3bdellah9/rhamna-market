// src/components/ProductCard.jsx — Member 3
import styles from "./ProductCard.module.css";

// Badge stock : vert > 5, ambre 1..5, rouge = 0
function getStockBadge(stock) {
  if (stock === 0) return { label: "Rupture", color: "#dc2626" };
  if (stock <= 5) return { label: "Stock limité", color: "#d97706" };
  return { label: "En stock", color: "#16a34a" };
}

export default function ProductCard({
  product,
  isFavorite,
  isSelected,
  onSelectProduct,
  onToggleFavorite,
}) {
  const badge = getStockBadge(product.stock);

  return (
    <article
      className={`${styles.card} ${isSelected ? styles.selected : ""}`}
      onClick={() => onSelectProduct(product)}
    >
      <div className={styles.top}>
        <h3 className={styles.name}>{product.name}</h3>
        <span
          className={styles.badge}
          style={{ color: badge.color, borderColor: badge.color, backgroundColor: `${badge.color}1a` }}
        >
          {badge.label}
        </span>
      </div>

      <p className={styles.category}>{product.category}</p>
      <p className={styles.origin}>Origine : {product.origin}</p>

      <div className={styles.bottom}>
        <span className={styles.price}>{product.price} MAD</span>
        <span className={styles.rating}>★ {product.rating}</span>
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.detailBtn}
          onClick={(e) => {
            e.stopPropagation();
            onSelectProduct(product);
          }}
        >
          Voir détails
        </button>

        <button
          type="button"
          className={`${styles.favBtn} ${isFavorite ? styles.favActive : ""}`}
          aria-pressed={isFavorite}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.id);
          }}
        >
          {isFavorite ? "★ Favori" : "☆ Favori"}
        </button>
      </div>
    </article>
  );
}²
