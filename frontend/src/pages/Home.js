import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [topArtisans, setTopArtisans] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/api/artisans')
      .then(res => res.json())
      .then(data => {
        // On filtre pour n'avoir que les "top" artisans
        const favoris = data.filter(artisan => artisan.top === 1 || artisan.top === true);
        setTopArtisans(favoris);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <main style={{ padding: '40px 5%' }}>
      <section style={{ marginBottom: '50px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5em', marginBottom: '10px' }}>Trouve ton artisan</h1>
        <p style={{ fontSize: '1.2em', color: '#666' }}>Bienvenue sur l'annuaire des meilleurs artisans de la région.</p>
      </section>

      <section>
        <h2 style={{ borderBottom: '2px solid #007bff', display: 'inline-block', paddingBottom: '10px' }}>
          Les artisans du mois
        </h2>
        
        {/* On utilise la même grille que sur la page liste */}
        <div className="artisan-grid" style={{ marginTop: '30px' }}>
          {topArtisans.map(artisan => (
            <div key={artisan.id} className="artisan-card">
              <h3 style={{ marginTop: 0 }}>{artisan.nom}</h3>
              <p><strong>{artisan.specialite}</strong></p>
              <p>📍 {artisan.localisation}</p>
              <p>⭐ {artisan.note} / 5</p>
              
              <div style={{ marginTop: '20px' }}>
                <Link to={`/artisan/${artisan.id}`} className="btn-primary">
                  Voir la fiche
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginTop: '60px', textAlign: 'center', padding: '40px', backgroundColor: '#f0f7ff', borderRadius: '15px' }}>
        <h3>Vous ne trouvez pas votre bonheur ?</h3>
        <p>Consultez la liste complète de nos professionnels par catégorie.</p>
        <Link to="/artisans" className="btn-primary" style={{ marginTop: '10px' }}>
          Voir tous les artisans
        </Link>
      </section>
    </main>
  );
}