INSERT INTO categories (nom) VALUES ('Alimentation'), ('Bâtiment'), ('Fabrication'), ('Services');

INSERT INTO specialites (nom, categorie_id) VALUES 
('Boulanger', 1), ('Chocolatier', 1), ('Plombier', 2), ('Électricien', 2), ('Menuisier', 3), ('Coiffeur', 4);

-- Exemple pour les 3 premiers (tu pourras compléter avec les autres)
INSERT INTO artisans (nom, specialite_id, note, localisation, presentation, email, top) VALUES 
('Au pain chaud', 1, 4.8, 'Montélimar', 'Boulangerie artisanale...', 'contact@painchaud.fr', 1),
('Chocolaterie Labbé', 2, 4.9, 'Lyon', 'Maître chocolatier depuis 1980...', 'labbe@choco.fr', 1),
('Orville Salmons', 4, 5.0, 'Evian', 'Électricien qualifié...', 'orville@elec.fr', 1);