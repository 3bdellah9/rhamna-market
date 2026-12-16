// src/components/Header.jsx
// Rôle Membre 1 — En-tête du catalogue
// Props reçues depuis App.jsx : totalProducts, visibleCount, favoritesCount

export default function Header({ totalProducts, visibleCount, favoritesCount }) {
  return (
    <header className="app-header">
      <div>
        <p className="app-eyebrow">Produits locaux de Benguerir et de la Rhamna</p>
        <h1>RHAMNA MARKET</h1>
        <p className="app-subtitle">
          Découvrez les produits du terroir, de l'artisanat et de l'épicerie fine.
        </p>
      </div>

      <div className="header-counters" aria-label="Compteurs du catalogue">
        <span>
          Produits affichés : <strong>{visibleCount} / {totalProducts}</strong>
        </span>
        <span>
          Favoris : <strong>{favoritesCount}</strong>
        </span>
      </div>
    </header>
  );
}
