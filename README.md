# Mon App BYD - Client API TypeScript

Ce projet est un client autonome écrit en **TypeScript** et s'exécutant sous **Node.js**. Il permet d'interagir directement avec l'API Cloud de **BYD (Dilink)** afin de récupérer des informations en temps réel sur l'état d'un véhicule BYD (télémétrie, état de charge de la batterie, climatisation, localisation GPS, historique de consommation, etc.).

---

## Prérequis

- **Node.js** (version 20 ou supérieure recommandée, testé sous v22.17.0)
- **npm** (inclus avec Node.js)
- Un compte **BYD** valide (adresse e-mail ou numéro de téléphone et mot de passe).

---

## Installation

1. Installez les dépendances npm requises :
   ```bash
   npm install
   ```

---

## Configuration

L'application utilise un fichier de configuration `.env` à la racine pour stocker vos identifiants.

1. Copiez le fichier d'exemple fourni :
   ```bash
   cp .env.example .env
   ```
2. Modifiez le fichier `.env` nouvellement créé et renseignez les variables obligatoires :
   - `BYD_USERNAME` : L'identifiant (adresse e-mail ou téléphone) de votre compte BYD.
   - `BYD_PASSWORD` : Le mot de passe de votre compte BYD.
   - `BYD_COUNTRY_CODE` : Code pays du compte (par défaut `FR`).

---

## Exécution

Pour exécuter le client interactif :

```bash
npm start
```

Le script va effectuer les actions suivantes :
1. Afficher un avertissement de sécurité concernant la connexion (qui déconnectera temporairement l'application mobile officielle).
2. Se connecter et établir une session avec le Cloud BYD.
3. Récupérer et définir automatiquement le véhicule par défaut configuré sur le compte.
4. Lancer une boucle de menu interactif permettant d'effectuer différentes requêtes sur le véhicule choisi.

### Options du Menu Interactif

- **Données temps réel** : Réveille le véhicule et interroge ses statuts en temps réel (jauge de charge de la batterie (SoC), autonomie restante, kilométrage, portes/fenêtres, pression des pneus...).
- **Localisation** : Récupère les coordonnées GPS actuelles du véhicule.
- **Climatisation / HVAC** : Interroge le statut de la climatisation (température, marche/arrêt).
- **Recharge intelligente** : Récupère les informations sur la charge en cours (puissance, courant, temps restant).
- **Consommation énergie** : Affiche les statistiques de consommation d'énergie selon le type de motorisation (EV, thermique ou hybride).
- **Sélectionner / Changer de VIN actif** : Affiche la liste des véhicules associés au compte et permet d'en choisir un autre de façon interactive.

---

## Structure du Projet

L'application est structurée de la manière suivante :

- **`src/index.ts`** : Point d'entrée de l'application. Initialise les variables d'environnement, puis instancie le client, la vue console et le contrôleur.
- **`src/client.ts`** : Contient la classe `BydClient` qui implémente les mécanismes d'authentification et de communication sécurisée avec l'API Cloud de BYD.
- **`src/controllers/BydController.ts`** : Contrôleur principal. Gère la boucle d'interaction avec l'utilisateur et l'orchestration des commandes.
- **`src/models/Vehicle.ts`** : Modèle représentant le véhicule actif et pilotant les requêtes vers l'API.
- **`src/views/`** :
  - **`ConsoleView.ts`** : Gère l'affichage du menu interactif et les interactions console.
  - **`formatters/`** : Formatteurs pour embellir et structurer les sorties dans le terminal (GPS, temps réel, HVAC, recharge, énergie).
- **`src/api/`** : Requêtes HTTP spécifiques par domaine (climatisation, consommation, localisation GPS, recharge, temps réel, véhicules).
- **`src/interfaces/`** : Déclarations de types et structures de données TypeScript.
