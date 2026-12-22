import { URL_API } from './config.js';

function creerErreur(status, erreurs) {
    const erreur = new Error(erreurs[0]);
    erreur.status = status;
    erreur.erreurs = erreurs;
    return erreur;
}


export function messagesErreur(erreur) {
    if (erreur.erreurs) {
        return erreur.erreurs;
    }
    return ['Impossible de joindre le serveur.'];
}


async function appeler(chemin, methode = 'GET', corps = null) {
    const options = { method: methode, headers: {} };

    const jeton = sessionStorage.getItem('jeton');
    if (jeton !== null) {
        options.headers['Authorization'] = 'Bearer ' + jeton;
    }

    if (corps !== null) {
        options.headers['Content-Type'] = 'application/json';
        options.body = JSON.stringify(corps);
    }

    const reponse = await fetch(URL_API + chemin, options);

    if (reponse.status === 204) {
        return null;
    }

    let donnees = null;
    try {
        donnees = await reponse.json();
    } catch (e) {
        donnees = null;
    }

    if (!reponse.ok) {
        throw creerErreur(reponse.status, donnees && donnees.erreurs ? donnees.erreurs : ['Une erreur est survenue.']);
    }

    return donnees;
}

// Compte 
export function connexion(courriel, motDePasse) {
    return appeler('/connexion', 'POST', { courriel: courriel, motDePasse: motDePasse });
}

export function deconnexion() {
    return appeler('/deconnexion', 'POST');
}

export function inscription(nom, courriel, motDePasse) {
    return appeler('/inscription', 'POST', { nom: nom, courriel: courriel, motDePasse: motDePasse });
}
// Animal 
export function getMonAnimal() {
    return appeler('/animaux/moi');
}

export function adopterAnimal(nom, espece) {
    return appeler('/animaux', 'POST', { nom: nom, espece: espece });
}

export function faireAction(type) {
    return appeler('/animaux/moi/actions', 'POST', { type: type });
}