const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
// On utilise le port 3001 pour l'API, car le port 3000 sera utilisé par React plus tard
const port = 3001; 

// Autorise ton futur site React à communiquer avec cette API
app.use(cors()); 
app.use(express.json());

// 1. Configuration de la connexion à la base de données XAMPP
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',      // Utilisateur par défaut de XAMPP
  password: '',      // Mot de passe par défaut de XAMPP (vide)
  database: 'annuaire_artisans' // Le nom de la base qu'on a créée !
});

// 2. Lancement de la connexion
db.connect((err) => {
  if (err) {
    console.error('❌ Erreur de connexion à MySQL :', err);
  } else {
    console.log('✅ Connecté avec succès à la base de données MySQL !');
  }
});

// 3. Création de la route pour récupérer les artisans
app.get('/api/artisans', (req, res) => {
  // Cette requête SQL va chercher tous les artisans
  const sql = 'SELECT * FROM Artisan';
  
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Erreur lors de la récupération des artisans:', err);
      res.status(500).json({ erreur: 'Erreur serveur' });
    } else {
      // On renvoie les résultats au format JSON
      res.json(results);
    }
  });
});

// 4. Démarrage du serveur
app.listen(port, () => {
  console.log(`🚀 Serveur API démarré sur : http://localhost:${port}`);
});