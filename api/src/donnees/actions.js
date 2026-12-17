import { pool } from '../bd.js';


export const ACTIONS = {
  nourrir: { faim: 30,  bonheur: 5,  sante: 0,  points: 10 },
  jouer:   { faim: -10, bonheur: 20, sante: 0,  points: 15 },
  soigner: { faim: 0,   bonheur: 0,  sante: 30, points: 20 },
  dormir:  { faim: -5,  bonheur: 5,  sante: 10, points: 5 },
};


export async function effectuerAction(animalId, type) {
  const effet = ACTIONS[type];
  const connexion = await pool.getConnection();

  try {
    // Transaction : tout réussit ou rien n'est modifié
    await connexion.beginTransaction();

    // LEAST/GREATEST gardent chaque stat entre 0 et 100
    await connexion.execute(
      `UPDATE animaux SET
         faim = LEAST(100, GREATEST(0, faim + ?)),
         bonheur = LEAST(100, GREATEST(0, bonheur + ?)),
         sante = LEAST(100, GREATEST(0, sante + ?)),
         date_derniere_maj = NOW()
       WHERE id = ?`,
      [effet.faim, effet.bonheur, effet.sante, animalId],
    );

    // Partie en cours de cet animal, sinon on en crée une
    const [parties] = await connexion.execute(
      "SELECT id FROM parties WHERE animal_id = ? AND statut = 'en_cours' ORDER BY id DESC LIMIT 1",
      [animalId],
    );
    let partieId = parties[0]?.id;
    if (!partieId) {
      const [creation] = await connexion.execute(
        'INSERT INTO parties (animal_id) VALUES (?)',
        [animalId],
      );
      partieId = creation.insertId;
    }

    await connexion.execute(
      'INSERT INTO actions (partie_id, type_action, points) VALUES (?, ?, ?)',
      [partieId, type, effet.points],
    );
    await connexion.execute(
      'UPDATE parties SET score = score + ? WHERE id = ?',
      [effet.points, partieId],
    );

    const [animaux] = await connexion.execute(
      'SELECT id, nom, espece, faim, bonheur, sante FROM animaux WHERE id = ?',
      [animalId],
    );
    const [scores] = await connexion.execute(
      'SELECT score FROM parties WHERE id = ?',
      [partieId],
    );

    await connexion.commit();
    return { animal: animaux[0], points: effet.points, score: scores[0].score };
  } catch (erreur) {
    await connexion.rollback();
    throw erreur;
  } finally {
    connexion.release();
  }
}