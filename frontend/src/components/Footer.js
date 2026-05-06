import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ 
      backgroundColor: '#333', 
      color: 'white', 
      padding: '40px 5%', 
      marginTop: '50px' 
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        flexWrap: 'wrap', 
        gap: '30px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        
        {/* Colonne 1 : Contact & Localisation */}
        <div style={{ flex: '1', minWidth: '250px' }}>
          <h3 style={{ color: '#007bff', marginBottom: '15px' }}>Trouve ton artisan</h3>
          <address style={{ fontStyle: 'normal', color: '#ccc', lineHeight: '1.6' }}>
            <p>📍 101 Cours Charlemagne</p>
            <p>69002 Lyon, France</p>
            <p style={{ marginTop: '10px' }}>📞 <a href="tel:+33400000000" style={{ color: '#ccc', textDecoration: 'none' }}>04 00 00 00 00</a></p>
            <p>✉️ <a href="mailto:contact@trouve-ton-artisan.fr" style={{ color: '#ccc', textDecoration: 'none' }}>contact@trouve-ton-artisan.fr</a></p>
          </address>
        </div>
        
        {/* Colonne 2 : Navigation */}
        <div style={{ flex: '1', minWidth: '150px' }}>
          <h4 style={{ marginBottom: '15px' }}>Navigation</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '10px' }}>
              <Link to="/" style={{ color: '#ccc', textDecoration: 'none' }}>Accueil</Link>
            </li>
            <li style={{ marginBottom: '10px' }}>
              <Link to="/artisans" style={{ color: '#ccc', textDecoration: 'none' }}>Nos artisans</Link>
            </li>
          </ul>
        </div>

        {/* Colonne 3 : Légal */}
        <div style={{ flex: '1', minWidth: '150px' }}>
          <h4 style={{ marginBottom: '15px' }}>Légal</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '10px' }}>
              <a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Mentions légales</a>
            </li>
            <li style={{ marginBottom: '10px' }}>
              <a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Données personnelles</a>
            </li>
            <li style={{ marginBottom: '10px' }}>
              <a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Accessibilité</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Barre de copyright */}
      <div style={{ 
        textAlign: 'center', 
        marginTop: '40px', 
        borderTop: '1px solid #444', 
        paddingTop: '20px', 
        fontSize: '0.85em',
        color: '#888'
      }}>
        © 2026 - Trouve ton artisan - Lyon - Tous droits réservés.
      </div>
    </footer>
  );
}