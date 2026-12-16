import { trouverJeton } from '../jetons.js';


export function exigerConnexion(req, res, next) {
  const entete = req.headers.authorization ?? '';
  const jeton = entete.startsWith('Bearer ') ? entete.slice(7) : null;

  const session = jeton ? trouverJeton(jeton) : null;
  if (!session) {
    return res.status(401).json({ erreurs: ['Jeton absent, invalide ou expiré.'] });
  }

  req.utilisateurId = session.utilisateurId; 
  req.jeton = jeton;                        
  next();
}