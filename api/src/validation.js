const ESPECES = ['chat', 'chien', 'lapin'];

// Vrai si le corps de la requête est un objet JSON (et non un tableau, ou rien).
export function estObjet(corps) {
  return typeof corps === 'object' && corps !== null && !Array.isArray(corps);
}


export function validerAnimal(corps) {
  const erreurs = [];

  const nom = typeof corps.nom === 'string' ? corps.nom.trim() : '';
  if (nom === '') {
    erreurs.push('Le nom est obligatoire.');
  } else if (nom.length > 50) {
    erreurs.push('Le nom ne doit pas dépasser 50 caractères.');
  }

  if (!ESPECES.includes(corps.espece)) {
    erreurs.push('L\'espèce doit être « chat », « chien » ou « lapin ».');
  }

  return erreurs;
}

const TYPES_ACTIONS = ['nourrir', 'jouer', 'soigner', 'dormir'];

export function validerAction(corps) {
  const erreurs = [];
  if (!TYPES_ACTIONS.includes(corps.type)) {
    erreurs.push('Le type doit être « nourrir », « jouer », « soigner » ou « dormir ».');
  }
  return erreurs;
}

const MOTIF_COURRIEL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Vérifie { nom, courriel, motDePasse }. Rend la liste des anomalies, vide si tout va bien.
export function validerInscription(corps) {
  const erreurs = [];

  const nom = typeof corps.nom === 'string' ? corps.nom.trim() : '';
  if (nom === '') {
    erreurs.push('Le nom est obligatoire.');
  } else if (nom.length > 100) {
    erreurs.push('Le nom ne doit pas dépasser 100 caractères.');
  }

  const courriel = typeof corps.courriel === 'string' ? corps.courriel.trim() : '';
  if (courriel === '') {
    erreurs.push('Le courriel est obligatoire.');
  } else if (courriel.length > 150 || !MOTIF_COURRIEL.test(courriel)) {
    erreurs.push('Le courriel n\'est pas valide.');
  }

  const motDePasse = corps.motDePasse;
  if (typeof motDePasse !== 'string' || motDePasse.length < 6) {
    erreurs.push('Le mot de passe doit contenir au moins 6 caractères.');
  } else if (motDePasse.length > 72) {
    erreurs.push('Le mot de passe ne doit pas dépasser 72 caractères.');
  }

  return erreurs;
}