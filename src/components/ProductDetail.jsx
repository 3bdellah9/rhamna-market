
import styles from "./ProductDetail.module.css";

function ProductDetail({
  product,
  isFavorite,
  onToggleFavorite,
  onClose,
}) {
  if (!product) {
    return null;
  }

  const stockStyle = {
    color: product.stock === 0
      ? "#dc2626"
      : product.stock <= 5
      ? "#d97706"
      : "#16a34a",
  };

  const stockText = product.stock === 0
    ? "Rupture de stock"
    : product.stock <= 5
    ? "Stock limité"
    : "En stock";

  return (
    <div className={styles.overlay}>
      <div className={styles.detail}>
        <button
          className={styles.close}
          onClick={onClose}
        >
          ×
        </button>

        <h2>{product.name}</h2>

        <p className={styles.description}>
          {product.description}
        </p>

        <div className={styles.info}>
          <p><strong>Catégorie :</strong> {product.category}</p>
          <p><strong>Origine :</strong> {product.origin}</p>
          <p><strong>Note :</strong> ⭐ {product.rating}/5</p>
          <p><strong>Prix :</strong> {product.price} MAD</p>
          <p style={stockStyle}>
            <strong>Disponibilité :</strong> {stockText}
          </p>
        </div>

        <div className={styles.actions}>
          <button
            className={styles.favorite}
            onClick={() => onToggleFavorite(product.id)}
          >
            {isFavorite
              ? "❤️ Retirer des favoris"
              : "♡ Ajouter aux favoris"}
          </button>

          <button
            className={styles.closeButton}
            onClick={onClose}
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
