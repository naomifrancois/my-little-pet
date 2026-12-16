import { pool } from '../bd.js';

const COLONNES = 'id, nom, espece, faim, bonheur, sante';

export async function listerAnimaux() {
  const [animaux] = await pool.query(`SELECT ${COLONNES} FROM animaux ORDER BY id`);
  return animaux;
}

// L'animal d'un joueur, ou null s'il n'en a pas encore.
export async function trouverAnimalParUtilisateur(utilisateurId) {
  const [lignes] = await pool.execute(
    `SELECT ${COLONNES} FROM animaux WHERE utilisateur_id = ?`,
    [utilisateurId],
  );
  return lignes[0] ?? null;
}

// Crée l'animal et le rend tel qu'il est en base.
export async function creerAnimal(utilisateurId, nom, espece) {
  const [resultat] = await pool.execute(
    'INSERT INTO animaux (utilisateur_id, nom, espece) VALUES (?, ?, ?)',
    [utilisateurId, nom, espece],
  );
  const [lignes] = await pool.execute(
    `SELECT ${COLONNES} FROM animaux WHERE id = ?`,
    [resultat.insertId],
  );
  return lignes[0];
}