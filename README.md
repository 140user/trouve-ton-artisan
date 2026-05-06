🛠️ Trouve ton artisan - Auvergne-Rhône-Alpes📝 Présentation du projetCe projet consiste en la création d'une plateforme numérique pour la région Auvergne-Rhône-Alpes afin de promouvoir l'artisanat local. L'objectif est de permettre aux particuliers de trouver un artisan par catégorie ou via une barre de recherche, de consulter sa fiche détaillée et de le contacter via un formulaire sécurisé.  

⚙️ Technologies utiliséesLe projet repose sur une architecture moderne séparant le Frontend et le Backend:  Frontend : ReactJS avec Bootstrap et Sass.  Backend : Node.js avec Express et Sequelize.  Base de données : MySQL.  Design : Maquettes réalisées sur Figma (Mobile First).  Accessibilité : Conformité aux normes WCAG 2.1.  

🚀 Installation et Lancement
1. Prérequis
Assurez-vous d'avoir installé :

Node.js (version 18+)

Un serveur MySQL (via XAMPP, WAMP ou MySQL Workbench)

2. Configuration de la base de données
Créez une base de données nommée trouve_ton_artisan.

Importez les scripts situés dans le dossier /database :

Exécutez d'abord creation_bdd.sql (structure).  

Exécutez ensuite alimentation_bdd.sql (données).

3. Lancement du Backend
   
cd backend
npm install
npm start

5. Lancement du Frontend
Ouvrez un nouveau terminal :

cd frontend
npm install
npm start

L'application sera accessible sur http://localhost:3000.

🔒 Sécurité et Qualité
Accès à l'API limité à l'application.  

Code propre, commenté et indenté.  

Respect des bonnes pratiques de sécurité pour les formulaires de contact.

