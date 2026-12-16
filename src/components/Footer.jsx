// src/components/Footer.jsx
// Rôle Membre 1 — Pied de page
// Props reçues depuis App.jsx : totalCount

export default function Footer({ totalCount }) {
  return (
    <footer className="app-footer">
      <p>
        RHAMNA MARKET — ISTA Benguerir · {totalCount} produits locaux de
        Benguerir et de la province de Rhamna.
      </p>
      <p>TP collaboratif React + Git/GitHub — ISTA Benguerir.</p>
    </footer>
  );
}
