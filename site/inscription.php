<?php

$titre = "Créer un compte";
require __DIR__ . "/includes/entete.php";
?>
<div id="app" v-cloak>
    <h2>Créer un compte</h2>

    <form class="carte" @submit.prevent="sInscrire">
        <p>
            <label for="nom">Nom</label>
            <input id="nom" type="text" v-model="nom" maxlength="100" required>
        </p>
        <p>
            <label for="courriel">Courriel</label>
            <input id="courriel" type="email" v-model="courriel" required>
        </p>
        <p>
            <label for="mdp">Mot de passe (6 caractères minimum)</label>
            <input id="mdp" type="password" v-model="motDePasse" required>
        </p>
        <p>
            <label for="confirmation">Confirmer le mot de passe</label>
            <input id="confirmation" type="password" v-model="confirmation" required>
        </p>
        <p v-for="(e, i) in erreurs" :key="i" class="erreur">{{ e }}</p>
        <button type="submit" :disabled="envoi">Créer mon compte</button>
        <p>Déjà un compte ? <a href="index.php">Se connecter</a></p>
    </form>
</div>
<script type="module" src="js/inscription.js"></script>
<?php require __DIR__ . "/includes/pied.php"; ?>