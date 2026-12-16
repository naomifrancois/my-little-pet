import { randomUUID } from 'node:crypto';

const DUREE_MS = 2 * 60 * 60 * 1000; 
const jetons = new Map();           

export function creerJeton(utilisateurId) {
  const jeton = randomUUID();
  jetons.set(jeton, { utilisateurId, expiration: Date.now() + DUREE_MS });
  return jeton;
}

export function trouverJeton(jeton) {
  const session = jetons.get(jeton);
  if (!session) return null;
  if (session.expiration < Date.now()) {
    jetons.delete(jeton);
    return null;
  }
  return session;
}

export function supprimerJeton(jeton) {
  jetons.delete(jeton);
}