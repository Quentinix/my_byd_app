# Mon App BYD - Client API TypeScript

Ce projet est un client autonome écrit en **TypeScript** et s'exécutant sous **Node.js**. Il permet d'interagir directement avec l'API Cloud de **BYD (Dilink)** afin de récupérer des informations en temps réel sur l'état d'un véhicule BYD (télémétrie, état de charge de la batterie, kilométrage).

Il est basé sur les spécifications de communication de l'API BYD (Overseas / Europe) et utilise l'algorithme de chiffrement et d'obfuscation propriétaire de BYD (codec **Bangcle**).

---

## Prérequis

- **Node.js** (version 20 ou supérieure recommandée, testé sous v22.17.0)
- **npm** (inclus avec Node.js)
- Un compte **BYD** valide (adresse e-mail ou numéro de téléphone et mot de passe)
- Le **VIN** (Numéro d'identification du véhicule) associé à votre compte.

---

## Installation

1. Installez les dépendances npm requises :
   ```bash
   npm install
   ```

---

## Configuration

L'application utilise un fichier de configuration `.env` à la racine pour stocker de façon sécurisée vos identifiants.

1. Copiez le fichier d'exemple fourni :
   ```bash
   cp .env.example .env
   ```
2. Modifiez le fichier `.env` nouvellement créé et renseignez les variables obligatoires :
   - `BYD_USERNAME` : L'identifiant (adresse e-mail ou téléphone) de votre compte BYD.
   - `BYD_PASSWORD` : Le mot de passe de votre compte BYD.
   - `BYD_VIN` : Le numéro de VIN de votre véhicule (17 caractères).
   - `BYD_COUNTRY_CODE` : Code pays du compte (par défaut `FR`).

> [!IMPORTANT]
> Le fichier binaire `assets/bangcle_tables.bin` est indispensable au fonctionnement cryptographique de l'application. Assurez-vous qu'il est bien présent dans le répertoire `assets/`.

---

## Exécution

Pour exécuter le script de démonstration en temps réel :

```bash
npm start
```

Le script va effectuer les actions suivantes :
1. Se connecter et établir une session sécurisée avec le Cloud BYD.
2. Déclencher une demande de réveil et d'interrogation en temps réel du véhicule (`RealTimeRequest`).
3. Effectuer des requêtes successives de vérification (polling) jusqu'à ce que les données fraîches soient disponibles.
4. Afficher dans la console les indicateurs du véhicule : niveau de batterie (SoC) avec une jauge graphique, autonomie restante estimée, kilométrage total et statut de connexion.

---

## Structure du Projet

L'application est structurée de la manière suivante :

- **`src/index.ts`** : Point d'entrée de l'application. Valide les paramètres et orchestre la connexion et l'affichage des informations.
- **`src/client.ts`** : Contient la classe `BydClient` qui implémente les méthodes d'authentification (`login`), de session (`ensureSession`), d'envoi de requêtes chiffrées (`postTokenJson`, `postSecure`) et de récupération des données (`getVehicles`, `getVehicleRealtime`).
- **`src/crypto/`** : Contient les mécanismes de bas niveau nécessaires pour communiquer avec l'API de BYD :
  - **`aes.ts`** : Chiffrement/déchiffrement de base en AES-128-CBC.
  - **`bangcle.ts`** : Implémentation du codec propriétaire Bangcle pour décoder et encoder l'enveloppe extérieure des requêtes à l'aide du fichier binaire de tables de substitution.
  - **`hashing.ts`** : Fonctions utilitaires (MD5 pour la dérivation de clé, SHA-1 mixte pour la signature, réorganisation de MD5 pour le checkcode).
  - **`signing.ts`** : Tri et formatage des paramètres pour la génération de la signature.
- **`assets/`** : Dossier contenant le fichier binaire `bangcle_tables.bin` nécessaire aux calculs cryptographiques.
