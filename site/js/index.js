// index.js : page d'accueil. Connexion et déconnexion.
import { createApp, ref } from 'https://unpkg.com/vue@3.5/dist/vue.esm-browser.js';
import { connexion, deconnexion, messagesErreur } from './api.js';

createApp({
    setup() {
        const courriel = ref('');
        const motDePasse = ref('');
        const nom = ref(sessionStorage.getItem('nom') ?? '');
        const erreurs = ref([]);
        const envoi = ref(false);

        async function seConnecter() {
            erreurs.value = [];
            envoi.value = true;
            try {
                const reponse = await connexion(courriel.value, motDePasse.value);
                sessionStorage.setItem('jeton', reponse.jeton);
                sessionStorage.setItem('nom', reponse.nom);
                window.location.href = 'jeu.php';
            } catch (e) {
                erreurs.value = messagesErreur(e);
            }
            envoi.value = false;
        }

        async function seDeconnecter() {
            try {
                await deconnexion();
            } catch (e) {
                // jeton déjà invalide : on nettoie quand même
            }
            sessionStorage.removeItem('jeton');
            sessionStorage.removeItem('nom');
            nom.value = '';
        }

        return { courriel, motDePasse, nom, erreurs, envoi, seConnecter, seDeconnecter };
    }
}).mount('#app');