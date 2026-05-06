import { Link } from 'react-router-dom';

export default function Header({ recherche, setRecherche }) {
  return (
    <header style={{ 
      padding: '15px 5%', 
      backgroundColor: 'white', 
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <nav>
        <ul style={{ display: 'flex', gap: '30px', listStyle: 'none', margin: 0, padding: 0 }}>
          <li>
            <Link to="/" style={{ textDecoration: 'none', color: '#333', fontWeight: 'bold' }}>Accueil</Link>
          </li>
          <li>
            <Link to="/artisans" style={{ textDecoration: 'none', color: '#333', fontWeight: 'bold' }}>Liste des Artisans</Link>
          </li>
        </ul>
      </nav>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <label htmlFor="search" style={{ fontWeight: '500' }}>Rechercher :</label>
        <input 
          id="search"
          type="text" 
          placeholder="Nom, ville ou métier..." 
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          style={{ 
            padding: '8px 15px', 
            borderRadius: '20px', 
            border: '1px solid #ccc',
            outline: 'none',
            width: '250px'
          }}
        />
      </div>
    </header>
  );
}