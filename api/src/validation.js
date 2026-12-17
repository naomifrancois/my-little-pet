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