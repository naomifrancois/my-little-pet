import { Router } from 'express';
import {
  listerAnimaux,
  trouverAnimalParUtilisateur,
  creerAnimal,
} from '../donnees/animaux.js';
import { effectuerAction } from '../donnees/actions.js';
import { exigerConnexion } from '../middleware/auth.js';
import { estObjet, validerAnimal, validerAction } from '../validation.js';

const router = Router();

// GET /api/animaux : la liste des animaux
router.get('/', async (req, res) => {
  res.json(await listerAnimaux());
});

// GET /api/animaux/moi : l'animal du joueur connecté
router.get('/moi', exigerConnexion, async (req, res) => {
  const animal = await trouverAnimalParUtilisateur(req.utilisateurId);
  if (!animal) {
    return res.status(404).json({ erreurs: ['Vous n\'avez pas encore adopté d\'animal.'] });
  }
  res.json(animal);
});

// POST /api/animaux : adopter un animal, corps { nom, espece }
router.post('/', exigerConnexion, async (req, res) => {
  if (!estObjet(req.body)) {
    return res.status(400).json({ erreurs: ['Le corps de la requête doit être un objet JSON.'] });
  }

  const erreurs = validerAnimal(req.body);
  if (erreurs.length > 0) {
    return res.status(400).json({ erreurs });
  }

  if (await trouverAnimalParUtilisateur(req.utilisateurId)) {
    return res.status(409).json({ erreurs: ['Vous avez déjà adopté un animal.'] });
  }

  const animal = await creerAnimal(req.utilisateurId, req.body.nom.trim(), req.body.espece);
  res.status(201).json(animal);
});

// POST /api/animaux/moi/actions : faire une action, corps { type }
router.post('/moi/actions', exigerConnexion, async (req, res) => {
  if (!estObjet(req.body)) {
    return res.status(400).json({ erreurs: ['Le corps de la requête doit être un objet JSON.'] });
  }

  const erreurs = validerAction(req.body);
  if (erreurs.length > 0) {
    return res.status(400).json({ erreurs });
  }

  const animal = await trouverAnimalParUtilisateur(req.utilisateurId);
  if (!animal) {
    return res.status(404).json({ erreurs: ['Vous n\'avez pas encore adopté d\'animal.'] });
  }

  res.status(201).json(await effectuerAction(animal.id, req.body.type));
});

export default router;