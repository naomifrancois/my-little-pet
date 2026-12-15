import { pool } from '../bd.js';

export async function listerAnimaux() {
  const [animaux] = await pool.query(
    'SELECT id, nom, espece, faim, bonheur, sante FROM animaux ORDER BY id',
  );
  return animaux;
}