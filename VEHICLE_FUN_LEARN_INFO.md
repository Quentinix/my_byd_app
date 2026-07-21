# Documentation des fonctionnalités du véhicule (`vehicleFunLearnInfo`)

Ce document liste, explique et répertorie les paramètres de configuration et d'options physiques ou logicielles du véhicule BYD remontés par l'objet `vehicleFunLearnInfo` dans l'API Cloud BYD.

---

## 📋 Tableau des fonctionnalités et types de valeurs

| Clé de fonctionnalité | Type | Valeurs possibles & Signification |
| :--- | :---: | :--- |
| `gpsLearnInfo` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Non équipé, `1` = Équipé) <br>Présence du module GPS. |
| `trunkLearnInfo` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Non équipé, `1` = Équipé) <br>Présence du coffre électrique motorisé. |
| `nfcLearnInfo` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Non équipé, `1` = Équipé) <br>Présence du lecteur de carte NFC physique. |
| `otaUpgrade` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Non supporté, `1` = Supporté) <br>Mises à jour à distance OTA. |
| `bookingCar` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Non supporté, `1` = Supporté) <br>Planification de pré-climatisation de l'habitacle. |
| `bookingCharge` | `number` | **Entier** (`-1` = Inconnu, `0` = Non supporté, `1` = Standard, `2` = Avancé / Intelligent) <br>Niveau de support de la recharge planifiée. |
| `batteryHeating499` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Absent, `1` = Présent) <br>Option de chauffage de batterie (variante 499). |
| `can2f4LearnInfo` | `number` | **Binaire** (`0` = Inactif / Absent, `1` = Actif / Reçu) <br>Détection de la trame CAN 0x2F4. |
| `can433LearnInfo` | `number` | **Binaire** (`0` = Inactif / Absent, `1` = Actif / Reçu) <br>Détection de la trame CAN 0x433. |
| `chargeFullLearnInfo` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Non équipé, `1` = Équipé) <br>Présence ou support de la notification de charge complète. |
| `highPressure499LearnInfo` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Absent, `1` = Présent) <br>Surveillance haute pression variante 499. |
| `eleDefrost499LearnInfo` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Absent, `1` = Présent) <br>Option de dégivrage électrique rapide variante 499. |
| `openWindowSignalLearnInfo` | `number` | **Entier / Index** (`-1` = Inconnu, `0` = Inactif, `1` = Signal type A, `2` = Signal type B) <br>Type de signal bus pour la commande des vitres. |
| `airAccuracy` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Standard, `1` = Haute Précision) <br>Précision du contrôle climatique de l'air. |
| `airRange` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Standard, `1` = Étendu) <br>Portée / couverture du flux d'air de la climatisation. |
| `rudderType` | `number` | **Entier** (`0` = Conduite à droite / RHD, `1` = Conduite à gauche / LHD) <br>Configuration géographique du poste de conduite. |
| `batteryHeating` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Absent, `1` = Présent) <br>Chauffage de batterie HT standard. |
| `chargingHeating` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Absent, `1` = Présent) <br>Chauffage de la batterie lors de la charge. |
| `nfcDigitalLearnInfo` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Absent, `1` = Présent) <br>NFC digital via clé smartphone / UWB. |
| `steeringWheelHeating` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Absent, `1` = Présent) <br>Option de volant chauffant. |
| `openWindowLearnInfo` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Absent, `1` = Présent) <br>Ouverture des fenêtres à distance standard. |
| `openWindow499LearnInfo` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Absent, `1` = Présent) <br>Ouverture des fenêtres variante 499. |
| `sentryStatusLearnInfo` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Absent, `1` = Présent) <br>Support matériel du mode Sentinelle. |
| `rapidTempUpAndDown` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Absent, `1` = Présent) <br>Changement rapide de température d'habitacle. |
| `upperLowerTailgateLearnInfo`| `number` | **Tri-state** (`-1` = Inconnu, `0` = Absent, `1` = Présent) <br>Double coffre (hayon en deux parties supérieure/inférieure). |
| `vehicleSafetyVerified` | `number` | **Binaire** (`0` = Non vérifié, `1` = Vérifié) <br>État de la vérification de sécurité du véhicule. |
| `vehicleStatusPushLearnInfo` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Inactif, `1` = Actif) <br>Envoi push automatique de l'état du véhicule. |
| `energyLearnInfo` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Absent, `1` = Présent) <br>Module de suivi d'énergie standard. |
| `frontDefrostLearnInfo` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Absent, `1` = Présent) <br>Dégivrage pare-brise avant standard. |
| `eleDefrostLearnInfo` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Absent, `1` = Présent) <br>Dégivrage électrique standard. |
| `eleDefrost396LearnInfo` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Absent, `1` = Présent) <br>Dégivrage électrique variante 396. |
| `eleDefrostSignalLearnInfo` | `number` | **Entier** (`-1` = Inconnu, `0` = Inactif, `1` = Signal direct, `2` = Signal multiplexé) <br>Signal bus de dégivrage. |
| `wiperHeatLearnInfo` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Absent, `1` = Présent) <br>Chauffage essuie-glace standard. |
| `wiperHeat499LearnInfo` | `number` | **Tri-state** (`-1` = Inconnu, `0` = Absent, `1` = Présent) <br>Chauffage essuie-glace variante 499. |
| `wiperHeatSignalLearnInfo` | `number` | **Entier** (`-1` = Inconnu, `0` = Inactif, `1` = Signal direct, `2` = Signal multiplexé) <br>Signal bus de chauffage d'essuie-glace. |
| `lightStopPadConfigLearnInfo`| `number` | **Tri-state** (`-1` = Inconnu, `0` = Absent, `1` = Présent) <br>Configuration feux stop sur l'écran d'infotainment (Pad). |
| `lightStopVehConfigLearnInfo`| `number` | **Tri-state** (`-1` = Inconnu, `0` = Absent, `1` = Présent) <br>Configuration feux stop au niveau du véhicule. |
| `acCurrentFunctionLimitLearnInfo`| `number` | **Tri-state** (`-1` = Non supporté, `0` = Inactif, `1` = Actif) <br>Limitation de courant de climatisation. |
| `acCurrentLimit499LearnInfo` | `number` | **Tri-state** (`-1` = Non supporté, `0` = Inactif, `1` = Actif) <br>Limitation courant AC variante 499. |
| `acCurrentLimitLearnInfo` | `number` | **Tri-state** (`-1` = Non supporté, `0` = Inactif, `1` = Actif) <br>Limitation courant AC standard. |
| `batteryHeating245` | `number` | **Tri-state** (`-1` = Non supporté, `0` = Absent, `1` = Présent) <br>Chauffage batterie variante 245. |
| `chargeHeating245` | `number` | **Tri-state** (`-1` = Non supporté, `0` = Absent, `1` = Présent) <br>Chauffage de charge variante 245. |
| `chargeHeating499` | `number` | **Tri-state** (`-1` = Non supporté, `0` = Absent, `1` = Présent) <br>Chauffage de charge variante 499. |
| `bucketSeatLearnInfo` | `number` | **Tri-state** (`-1` = Non supporté, `0` = Absent, `1` = Présent) <br>Présence/options des sièges baquets sport. |
| `refrigeratorLearnInfo` | `number` | **Tri-state** (`-1` = Non supporté, `0` = Absent, `1` = Présent) <br>Présence physique du réfrigérateur de bord. |
| `refrigeratorModeLearnInfo` | `number` | **Entier** (`-1` = Non supporté, `0` = Simple, `1` = Multi-modes) <br>Type de contrôle de mode réfrigérateur. |
| `refrigeratorTempLearnColdInfo`| `number` | **Entier** (`-1` = Non supporté, `0` = Froid fixe, `1` = Froid réglable) <br>Contrôle de température froide. |
| `nfcUwbSwLearnInfo` | `number` | **Tri-state** (`-1` = Non supporté, `0` = Inactif, `1` = Actif) <br>NFC Ultra Wideband (UWB) logiciel. |
| `domainControlLearnInfo` | `number` | **Entier / Type** (ex: `1`, `2`, `3`) <br>Type ou version de contrôleur de domaine électronique du véhicule. |
