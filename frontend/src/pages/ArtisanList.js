import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function ArtisanList({ recherche }) {
  const [artisans, setArtisans] = useState([]);
  const [categorieSelectionnee, setCategorieSelectionnee] = useState("Tous");

  useEffect(() => {
    fetch('http://localhost:3001/api/artisans')
      .then(res => res.json())
      .then(data => setArtisans(data))
      .catch(err => console.error(err));
  }, []);

  const mappingCategories = {
    "Alimentation": [1, 2, 3, 4],
    "Bâtiment": [5, 6, 7, 8, 9],
    "Fabrication": [10, 11],
    "Services": [12, 13, 14, 15]
  };

  const artisansFiltrés = artisans.filter(artisan => {
    let matchCategorie = true;
    if (categorieSelectionnee !== "Tous") {
      matchCategorie = mappingCategories[categorieSelectionnee].includes(artisan.specialite_id);
    }

    const texte = recherche.toLowerCase();
    const matchRecherche = 
      artisan.nom.toLowerCase().includes(texte) || 
      artisan.localisation.toLowerCase().includes(texte) ||
      artisan.specialite.toLowerCase().includes(texte);

    return matchCategorie && matchRecherche;
  });

  const categories = ["Tous", "Alimentation", "Bâtiment", "Fabrication", "Services"];

  return (
    <main className="container" style={{ padding: '20px' }}>
      <h1>Nos Artisans</h1>
      
      {/* Boutons de filtres */}
      <div style={{ marginBottom: '30px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setCategorieSelectionnee(cat)}
            className={categorieSelectionnee === cat ? "btn-active" : ""}
            style={{
              padding: '10px 20px',
              backgroundColor: categorieSelectionnee === cat ? '#007bff' : '#eee',
              color: categorieSelectionnee === cat ? 'white' : 'black',
              border: 'none',
              borderRadius: '20px',
              cursor: 'pointer',
              fontWeight: '600'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Utilisation de la classe "artisan-grid" définie dans ton App.css */}
      <div className="artisan-grid">
        {artisansFiltrés.map(artisan => (
          /* Utilisation de la classe "artisan-card" */
          <div key={artisan.id} className="artisan-card">
            <h2 style={{ marginTop: 0 }}>{artisan.nom}</h2>
            <p><strong>{artisan.specialite}</strong></p>
            <p>📍 {artisan.localisation}</p>
            <p style={{ fontSize: '1.1em' }}>⭐ {artisan.note} / 5</p>
            
            <div style={{ marginTop: '20px' }}>
              {/* Utilisation de la classe "btn-primary" pour le look bouton bleu */}
              <Link to={`/artisan/${artisan.id}`} className="btn-primary">
                Voir la fiche
              </Link>
            </div>
          </div>
        ))}
      </div>

      {artisansFiltrés.length === 0 && (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <p>Désolé, aucun artisan ne correspond à votre recherche.</p>
        </div>
      )}
    </main>
  );
}