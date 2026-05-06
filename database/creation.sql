CREATE DATABASE IF NOT EXISTS trouve_ton_artisan;
USE trouve_ton_artisan;

CREATE TABLE categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(255) NOT NULL
);

CREATE TABLE specialites (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(255) NOT NULL,
    categorie_id INT,
    FOREIGN KEY (categorie_id) REFERENCES categories(id)
);

CREATE TABLE artisans (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(255) NOT NULL,
    specialite_id INT,
    note DECIMAL(2,1),
    localisation VARCHAR(255),
    presentation TEXT,
    site_web VARCHAR(255),
    email VARCHAR(255),
    top BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (specialite_id) REFERENCES specialites(id)
);