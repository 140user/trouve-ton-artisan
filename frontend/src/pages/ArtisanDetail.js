import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function ArtisanDetail() {
  // On récupère l'ID qui est dans l'URL (ex: /artisan/3)
  const { id } = useParams();
  const [artisan, setArtisan] = useState(null);

  useEffect(() => {
    // On va chercher tous les artisans et on filtre celui qui nous intéresse
    fetch('http://localhost:3001/api/artisans')
      .then(res => res.json())
      .then(data => {
        const trouve = data.find(a => a.id === parseInt(id));
        setArtisan(trouve);
      })
      .catch(err => console.error(err));
  }, [id]);

  if (!artisan) return <p>Chargement en cours...</p>;

  return (
    <main style={{ padding: '40px' }}>
      <h1>{artisan.nom}</h1>
      <div style={{ display: 'flex', gap: '40px', marginTop: '20px' }}>
        <div style={{ flex: 1 }}>
          <p><strong>Spécialité :</strong> {artisan.specialite}</p>
          <p><strong>Note :</strong> ⭐ {artisan.note} / 5</p>
          <p><strong>Localisation :</strong> 📍 {artisan.localisation}</p>
          
          <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '10px' }}>
            <h3>À propos</h3>
            <p>{artisan.a_propos}</p>
          </div>
        </div>

        <div style={{ flex: 1, borderLeft: '1px solid #eee', paddingLeft: '40px' }}>
          <h3>Contact</h3>
          <p>📧 Email : {artisan.email}</p>
          {artisan.site_web && (
            <p>🌐 Site web : <a href={artisan.site_web} target="_blank" rel="noreferrer">{artisan.site_web}</a></p>
          )}
          
          <div style={{ marginTop: '20px' }}>
            <h4>Formulaire de contact rapide</h4>
            <input type="text" placeholder="Votre nom" style={{ display: 'block', width: '100%', marginBottom: '10px' }} />
            <textarea placeholder="Votre message" style={{ display: 'block', width: '100%', height: '100px', marginBottom: '10px' }}></textarea>
            <button style={{ padding: '10px 20px', cursor: 'pointer' }}>Envoyer</button>
          </div>
        </div>
      </div>
    </main>
  );
}