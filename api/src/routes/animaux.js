import { Router } from 'express';
import { listerAnimaux } from '../donnees/animaux.js';

const router = Router();

// GET /api/animaux : la liste des animaux
router.get('/', async (req, res) => {
  res.json(await listerAnimaux());
});

export default router;