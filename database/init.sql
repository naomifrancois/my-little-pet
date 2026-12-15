-- init.sql : base de données My Little Pet

CREATE DATABASE IF NOT EXISTS my_little_pet CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE my_little_pet;

CREATE TABLE IF NOT EXISTS utilisateurs (
    id                 INT          AUTO_INCREMENT PRIMARY KEY,
    nom                VARCHAR(100) NOT NULL,
    courriel           VARCHAR(150) NOT NULL UNIQUE,
    mot_de_passe_hache VARCHAR(255) NOT NULL,
    date_creation      DATETIME     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS animaux (
    id                INT         AUTO_INCREMENT PRIMARY KEY,
    utilisateur_id    INT         NOT NULL,
    nom               VARCHAR(50) NOT NULL,
    espece            ENUM('chat','chien','lapin') NOT NULL,
    faim              INT         DEFAULT 100,
    bonheur           INT         DEFAULT 100,
    sante             INT         DEFAULT 100,
    date_derniere_maj DATETIME    DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_animal_utilisateur FOREIGN KEY (utilisateur_id)
        REFERENCES utilisateurs(id) ON DELETE CASCADE,
    CONSTRAINT uq_animal_utilisateur UNIQUE (utilisateur_id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS parties (
    id         INT      AUTO_INCREMENT PRIMARY KEY,
    animal_id  INT      NOT NULL,
    date_debut DATETIME DEFAULT CURRENT_TIMESTAMP,
    date_fin   DATETIME NULL,
    score      INT      DEFAULT 0,
    statut     ENUM('en_cours','terminee') DEFAULT 'en_cours',
    CONSTRAINT fk_partie_animal FOREIGN KEY (animal_id)
        REFERENCES animaux(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS actions (
    id          INT      AUTO_INCREMENT PRIMARY KEY,
    partie_id   INT      NOT NULL,
    type_action ENUM('nourrir','jouer','soigner','dormir') NOT NULL,
    points      INT      DEFAULT 0,
    date_action DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_action_partie FOREIGN KEY (partie_id)
        REFERENCES parties(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Compte de démonstration : demo@pet.ca / pet2026
INSERT IGNORE INTO utilisateurs (id, nom, courriel, mot_de_passe_hache) VALUES
    (1, 'Démo', 'demo@pet.ca', '$2b$10$MfGDuHvPv2PzM6XIROCN..qfcN.UVhZivbHRM0gy2tUaXgDmFWsLS');