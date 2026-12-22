import { createApp, ref } from 'https://unpkg.com/vue@3.5/dist/vue.esm-browser.js';
import { inscription, messagesErreur } from './api.js';

createApp({
    setup() {
        const nom = ref('');
        const courriel = ref('');
        const motDePasse = ref('');
        const confirmation = ref('');
        const erreurs = ref([]);
        const envoi = ref(false);

        async function sInscrire() {
            erreurs.value = [];

            // Vérification côté site : les deux mots de passe doivent être identiques
            if (motDePasse.value !== confirmation.value) {
                erreurs.value = ['Les deux mots de passe ne sont pas identiques.'];
                return;
            }

            envoi.value = true;
            try {
                const reponse = await inscription(nom.value, courriel.value, motDePasse.value);
                sessionStorage.setItem('jeton', reponse.jeton);
                sessionStorage.setItem('nom', reponse.nom);
                window.location.href = 'jeu.php';
            } catch (e) {
                erreurs.value = messagesErreur(e);
            }
            envoi.value = false;
        }

        return { nom, courriel, motDePasse, confirmation, erreurs, envoi, sInscrire };
    }
}).mount('#app');