import { Router } from 'express';
import bcrypt from 'bcrypt';
import { trouverUtilisateur, creerUtilisateur } from '../donnees/utilisateurs.js';
import { creerJeton, supprimerJeton } from '../jetons.js';
import { exigerConnexion } from '../middleware/auth.js';
import { estObjet, validerInscription } from '../validation.js';

const router = Router();

// POST /api/inscription : corps { nom, courriel, motDePasse }
router.post('/inscription', async (req, res) => {
  if (!estObjet(req.body)) {
    return res.status(400).json({ erreurs: ['Le corps de la requête doit être un objet JSON.'] });
  }

  const erreurs = validerInscription(req.body);
  if (erreurs.length > 0) {
    return res.status(400).json({ erreurs });
  }

  const nom = req.body.nom.trim();
  const courriel = req.body.courriel.trim();

  if (await trouverUtilisateur(courriel)) {
    return res.status(409).json({ erreurs: ['Ce courriel est déjà utilisé.'] });
  }

  const motDePasseHache = await bcrypt.hash(req.body.motDePasse, 10);
  const id = await creerUtilisateur(nom, courriel, motDePasseHache);

  // Le joueur est connecté tout de suite
  res.status(201).json({ jeton: creerJeton(id), nom });
});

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