<?php
// jeu.php : la page du jeu. Le PHP ne fait que le cadre, Vue affiche l'animal.
$titre = "Mon animal";
require __DIR__ . "/includes/entete.php";
?>
<div id="app" v-cloak>
    <p v-if="chargement">Chargement…</p>

    <form v-else-if="animal === null" class="carte" @submit.prevent="adopter">
        <h2>Adopte ton animal</h2>
        <img class="portrait petit" :src="'images/' + espece + '.svg'" :alt="libelleEspece(espece)">
        <p>
            <label for="nom">Nom</label>
            <input id="nom" type="text" v-model="nom" maxlength="50" required>
        </p>
        <p>
            <label for="espece">Espèce</label>
            <select id="espece" v-model="espece">
                <option value="chat">Chat</option>
                <option value="chien">Chien</option>
                <option value="lapin">Lapin</option>
            </select>
        </p>
        <p v-for="(e, i) in erreurs" :key="i" class="erreur">{{ e }}</p>
        <button type="submit" :disabled="envoi">Adopter</button>
    </form>

    <div v-else class="carte">
        <img class="portrait" :src="'images/' + animal.espece + '.svg'" :alt="libelleEspece(animal.espece)">
        <h2>{{ animal.nom }} <small>({{ libelleEspece(animal.espece) }})</small></h2>
        <p>Plus la barre est pleine, mieux va ton animal.</p>

        <div v-for="s in stats" :key="s.cle" class="stat">
            <strong>{{ s.libelle }} : {{ s.valeur }} / 100</strong>
            <div class="barre"><div :style="{ width: s.valeur + '%' }"></div></div>
        </div>

        <div class="actions">
            <button v-for="a in actions" :key="a.type" type="button"
                    :disabled="envoi" @click="agir(a.type)">{{ a.libelle }}</button>
        </div>

        <p v-if="message">{{ message }}</p>
        <p v-if="score !== null">Score de la partie : {{ score }}</p>
        <p v-for="(e, i) in erreurs" :key="i" class="erreur">{{ e }}</p>
    </div>

    <p v-if="!chargement"><a href="#" @click.prevent="seDeconnecter">Se déconnecter</a></p>
</div>
<script type="module" src="js/jeu.js"></script>
<?php require __DIR__ . "/includes/pied.php"; ?>