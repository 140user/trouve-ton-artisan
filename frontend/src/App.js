import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import './App.css';

// Import des composants
import Header from './components/Header';
import Footer from './components/Footer';

// Import des pages
import Home from './pages/Home';
import ArtisanList from './pages/ArtisanList';
import ArtisanDetail from './pages/ArtisanDetail';
import NotFound from './pages/NotFound';

function App() {
  // Cette boîte de texte (state) permet de partager la recherche
  // entre le Header (où on tape) et la Liste (où on filtre)
  const [recherche, setRecherche] = useState("");

  return (
    <BrowserRouter>
      {/* On passe la recherche au Header pour qu'il puisse la modifier */}
      <Header recherche={recherche} setRecherche={setRecherche} />
      
      <Routes>
        {/* Page d'accueil */}
        <Route path="/" element={<Home />} />
        
        {/* Page de la liste avec le filtre de recherche */}
        <Route path="/artisans" element={<ArtisanList recherche={recherche} />} />
        
        {/* Page de détail dynamique selon l'ID de l'artisan */}
        <Route path="/artisan/:id" element={<ArtisanDetail />} />
        
        {/* Page 404 pour les adresses inconnues */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* Le Footer s'affichera en bas de chaque page */}
      <Footer />
    </BrowserRouter>
  );
}

export default App;