
<?php
$serveur = "localhost";
$baseDeDonnees = "my_little_pet";
$utilisateur = "root";
$motDePasse = "";

try {
    $connexion = new PDO(
        "mysql:host=$serveur;dbname=$baseDeDonnees;charset=utf8mb4",
        $utilisateur,
        $motDePasse
    );

    $connexion->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

} catch (PDOException $e) {
    die("Erreur de connexion : " . $e->getMessage());
}
?>
