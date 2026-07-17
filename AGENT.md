# Directives pour l'Agent IA (AGENT.md)

Ce fichier sert de guide contextuel et de feuille de route pour toute IA générative travaillant sur ce projet.

---

## 1. Contexte du Projet

`mon_app_byd` est un portage en **TypeScript (Node.js)** de la logique de communication de la bibliothèque Python **`pybyd` (v0.0.72)**, elle-même utilisée par le composant Home Assistant **`hass-byd-vehicle`** (intégré sous forme de sous-module Git dans le dossier `hass-byd-vehicle/`).

L'application communique avec l'API Cloud internationale/européenne de BYD :
`https://dilinkappoversea-eu.byd.auto`

---

## 2. Spécificités Techniques & Cryptographie

Les requêtes BYD utilisent un protocole de sécurité complexe qui doit être préservé lors de tout ajout de fonctionnalités :

* **Codec Bangcle** : L'enveloppe extérieure de toutes les requêtes HTTP POST est chiffrée avec un algorithme propriétaire (implémenté dans [bangcle.ts](src/crypto/bangcle.ts)). Il repose sur des tables de substitution précalculées contenues dans [bangcle_tables.bin](assets/bangcle_tables.bin). **Ce fichier binaire ne doit pas être modifié.**
* **Checkcode** : Calculé sur le payload JSON brut de la requête (voir `computeCheckcode` dans [hashing.ts](src/crypto/hashing.ts)). C'est le hash MD5 découpé en 4 blocs de 8 caractères et réordonné dans l'ordre suivant : `bloc 3 + bloc 1 + bloc 2 + bloc 0`.
* **Signature** : Générée en triant les clés du payload JSON par ordre alphabétique, jointes par `key=value&...`, suivies de `&password=<passwordMD5>`. Ce texte est ensuite passé à une fonction de hachage SHA-1 spécifique (`sha1Mixed` dans [hashing.ts](src/crypto/hashing.ts)) qui alterne la casse et filtre les caractères `'0'` aux index pairs.
* **Chiffrement AES** : Les données internes de la requête (`encryData`) sont chiffrées en AES-128-CBC avec un IV nul (16 octets à 0) en utilisant une clé dérivée lors de la connexion (soit le double MD5 du mot de passe pour le login, soit le jeton `encryToken` de session).
