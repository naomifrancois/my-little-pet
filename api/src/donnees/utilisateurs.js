import { pool } from '../bd.js';

// Un utilisateur d'après son courriel, ou null s'il n'existe pas.
export async function trouverUtilisateur(courriel) {
  const [lignes] = await pool.execute(
    'SELECT id, nom, mot_de_passe_hache FROM utilisateurs WHERE courriel = ?',
    [courriel],
  );
  return lignes[0] ?? null;
}