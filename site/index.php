<?php
$titre = "Accueil";
require __DIR__ . "/includes/entete.php";
?>
<div id="app" v-cloak>
    <h2>Bienvenue !</h2>

    <div v-if="nom !== ''" class="carte">
        <p>Connecté en tant que <strong>{{ nom }}</strong>.</p>
        <p><a href="jeu.php">Aller voir mon animal</a></p>
        <button type="button" @click="seDeconnecter">Se déconnecter</button>
    </div>

    <form v-else class="carte" @submit.prevent="seConnecter">
        <p>
            <label for="courriel">Courriel</label>
            <input id="courriel" type="email" v-model="courriel" required>
        </p>
        <p>
            <label for="mdp">Mot de passe</label>
            <input id="mdp" type="password" v-model="motDePasse" required>
        </p>
        <p v-for="(e, i) in erreurs" :key="i" class="erreur">{{ e }}</p>
        <button type="submit" :disabled="envoi">Se connecter</button>
        <p>Pas encore de compte ? <a href="inscription.php">Créer un compte</a></p>
    </form>
</div>
<script type="module" src="js/index.js"></script>
<?php require __DIR__ . "/includes/pied.php"; ?>