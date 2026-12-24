# My Little Pet

Jeu Web de soin d'un animal virtuel : le joueur crée un compte, adopte un chat, un chien ou un lapin,
lui donne un nom, puis s'en occupe en suivant ses statistiques (faim, bonheur, santé).

Auteure : Naomi François — Collège Ahuntsic, 420-248-AH (projet intégrateur).

## Architecture
- **API Express** (`api/`) : seule à accéder à la base de données MySQL (`my_little_pet`), port 3000.
- **Site PHP** (`site/`) : cadre des pages. Il ne touche jamais la base de données.
- **Vue 3** (via CDN) : affichage et interactions, appels à l'API avec `fetch`.

## Fonctionnalités
- Inscription, connexion et déconnexion (mots de passe chiffrés avec bcrypt, jeton de session).
- Adoption d'un animal (chat, chien ou lapin) avec un nom. Un seul animal par joueur.
- Quatre actions : nourrir, jouer, soigner et dormir. Chacune modifie les statistiques (0 à 100) et rapporte des points.
- Score de la partie, enregistré avec l'historique des actions en base de données.

## Règles du jeu
| Action | Faim | Bonheur | Santé | Points |
|---|---|---|---|---|
| Nourrir | +30 | 0 | 0 | 10 |
| Jouer | −10 | +20 | 0 | 15 |
| Soigner | 0 | 0 | +30 | 20 |
| Dormir | −5 | +5 | +10 | 5 |

## Prérequis
- XAMPP (Apache et MySQL)
- Node.js

## Mise en place
1. Placer le projet dans `C:\xampp\htdocs\my-little-pet`.
2. Démarrer **Apache** et **MySQL** dans le panneau de contrôle XAMPP.
3. Importer `database/init.sql` dans phpMyAdmin (page d'accueil, onglet Importer). Le script crée la base
   `my_little_pet`, ses tables et le compte de démonstration.
4. Installer et démarrer l'API :
   ```
   cd api
   npm install
   npm start
   ```
   L'API écoute sur `http://localhost:3000/api`.
5. Ouvrir le site : `http://localhost/my-little-pet/site/index.php`.

## Compte de démonstration
| Courriel | Mot de passe |
|---|---|
| `demo@pet.ca` | `pet2026` |

## Routes de l'API
| Méthode | Adresse | Connexion requise | Rôle |
|---|---|---|---|
| POST | `/api/inscription` | Non | Créer un compte (rend un jeton) |
| POST | `/api/connexion` | Non | Se connecter (rend un jeton) |
| POST | `/api/deconnexion` | Oui | Invalider le jeton |
| GET | `/api/animaux/moi` | Oui | Lire l'animal du joueur |
| POST | `/api/animaux` | Oui | Adopter un animal `{ nom, espece }` |
| POST | `/api/animaux/moi/actions` | Oui | Faire une action `{ type }` |

Le jeton est envoyé dans l'en-tête `Authorization: Bearer <jeton>`. Les jetons sont gardés en mémoire :
ils disparaissent au redémarrage de l'API (il faut alors se reconnecter).

## Structure
- `database/init.sql` : création et remplissage de la base de données
- `api/src/` : serveur Express (routes, accès aux données, validation, authentification)
- `site/` : pages PHP (`index.php`, `inscription.php`, `jeu.php`), `includes/`, `css/`, `images/`, `js/`
- `site/js/config.js` : adresse de l'API; `site/js/api.js` : tous les appels à l'API