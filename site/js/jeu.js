// jeu.js : page du jeu. Adoption de l'animal, statistiques et actions.
import { createApp, ref, computed, onMounted } from 'https://unpkg.com/vue@3.5/dist/vue.esm-browser.js';
import { getMonAnimal, adopterAnimal, faireAction, deconnexion, messagesErreur } from './api.js';

createApp({
    setup() {
        const animal = ref(null);
        const chargement = ref(true);
        const erreurs = ref([]);
        const nom = ref('');
        const espece = ref('chat');
        const envoi = ref(false);
        const message = ref('');
        const score = ref(null);

        const actions = [
            { type: 'nourrir', libelle: 'Nourrir' },
            { type: 'jouer', libelle: 'Jouer' },
            { type: 'soigner', libelle: 'Soigner' },
            { type: 'dormir', libelle: 'Dormir' },
        ];

        // Les trois barres, construites à partir de l'animal
        const stats = computed(() => {
            if (animal.value === null) {
                return [];
            }
            return [
                { cle: 'faim', libelle: 'Faim', valeur: animal.value.faim },
                { cle: 'bonheur', libelle: 'Bonheur', valeur: animal.value.bonheur },
                { cle: 'sante', libelle: 'Santé', valeur: animal.value.sante },
            ];
        });

        function libelleEspece(valeur) {
            return { chat: 'Chat', chien: 'Chien', lapin: 'Lapin' }[valeur] ?? valeur;
        }

        // Jeton refusé (401) : retour à l'accueil pour se reconnecter
        function gererErreur(e) {
            if (e.status === 401) {
                sessionStorage.removeItem('jeton');
                sessionStorage.removeItem('nom');
                window.location.href = 'index.php';
                return;
            }
            erreurs.value = messagesErreur(e);
        }

        async function charger() {
            if (sessionStorage.getItem('jeton') === null) {
                window.location.href = 'index.php';
                return;
            }
            try {
                animal.value = await getMonAnimal();
            } catch (e) {
                // 404 = pas encore d'animal : on affiche le formulaire d'adoption
                if (e.status !== 404) {
                    gererErreur(e);
                }
            }
            chargement.value = false;
        }

        async function adopter() {
            erreurs.value = [];
            envoi.value = true;
            try {
                animal.value = await adopterAnimal(nom.value, espece.value);
            } catch (e) {
                gererErreur(e);
            }
            envoi.value = false;
        }

        async function agir(type) {
            erreurs.value = [];
            envoi.value = true;
            try {
                const resultat = await faireAction(type);
                animal.value = resultat.animal;
                score.value = resultat.score;
                const libelle = actions.find(a => a.type === type).libelle;
                message.value = libelle + ' : +' + resultat.points + ' points';
            } catch (e) {
                gererErreur(e);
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
            window.location.href = 'index.php';
        }

        onMounted(charger);

        return {
            animal, chargement, erreurs, nom, espece, envoi, message, score,
            actions, stats, libelleEspece, adopter, agir, seDeconnecter,
        };
    }
}).mount('#app');