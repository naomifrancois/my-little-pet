import { Router } from 'express';
import bcrypt from 'bcrypt';
import { trouverUtilisateur } from '../donnees/utilisateurs.js';
import { creerJeton, supprimerJeton } from '../jetons.js';
import { exigerConnexion } from '../middleware/auth.js';

const router = Router();

// POST /api/connexion : corps { courriel, motDePasse }
router.post('/connexion', async (req, res) => {
  const { courriel, motDePasse } = req.body ?? {};

  if (typeof courriel !== 'string' || typeof motDePasse !== 'string'
      || courriel.trim() === '' || motDePasse === '') {
    return res.status(400).json({ erreurs: ['Le courriel et le mot de passe sont obligatoires.'] });
  }

  const utilisateur = await trouverUtilisateur(courriel.trim());

  // Même message si le courriel n'existe pas ou si le mot de passe est faux
  const valide = utilisateur && await bcrypt.compare(motDePasse, utilisateur.mot_de_passe_hache);
  if (!valide) {
    return res.status(401).json({ erreurs: ['Courriel ou mot de passe incorrect.'] });
  }

  res.json({ jeton: creerJeton(utilisateur.id), nom: utilisateur.nom });
});

// POST /api/deconnexion : invalide le jeton envoyé
router.post('/deconnexion', exigerConnexion, (req, res) => {
  supprimerJeton(req.jeton);
  res.status(204).end();
});

export default router;