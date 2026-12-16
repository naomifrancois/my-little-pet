import routesConnexion from './routes/connexion.js';
import express from 'express';
import cors from 'cors';
import routesAnimaux from './routes/animaux.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/animaux', routesAnimaux);
app.use('/api', routesConnexion);

app.use((req, res) => {
  res.status(404).json({ erreurs: ['Ressource introuvable.'] });
});

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  console.error(err);
  const status = Number.isInteger(err.status) ? err.status : 500;
  const message = status < 500 ? 'La requête est invalide.' : 'Erreur inattendue du serveur.';
  res.status(status).json({ erreurs: [message] });
});

export default app;