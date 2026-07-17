# Dictionnaire des Données Véhicule BYD

Ce document répertorie, catégorise et explique chaque clé de données retournée par l'API temps réel de BYD (`getVehicleRealtime`), sur la base des données de test fournies.

---

## 📊 1. État Général et Alimentation

| Clé | Valeur exemple | Catégorie / Signification | Explication & Notes |
| :--- | :---: | :--- | :--- |
| `vehicleState` | `2` | État d'alimentation du système / T-Box | `2` = Sous tension (ON) 🟢, `0` = Éteint/Hors tension (OFF) ⚪, `-1` = Inconnu. (Ne garantit pas que le véhicule soit allumé/démarré). |
| `onlineState` | `1` | Statut de connexion | `1` = En ligne 🟢, `2` = Hors ligne 🔴, `-1` = Inconnu. |
| `pwr` | `2` | Statut d'alimentation (Power Mode) | État du bouton Start/Contact. `0` = Éteint (OFF) 💤, `1` = Accessoires (ACC) 🟡, `2` = Contact mis (ON) 🟢, `3` = Démarré/READY. |
| `waitStatus` | `0` | Statut d'attente (Wait Status) | `0` = Prêt ou pas d'attente active. |
| `okLight` | `0` | Témoin "READY" (OK) | Indique si le témoin "OK" du tableau de bord est allumé (prêt à rouler). `0` = Éteint. |
| `powerSystem` | `0` | Système de puissance haute tension | Statut du système haute tension. `0` = Inactif ou Normal. |
| `engineStatus` | `0` | État du moteur thermique (ICE) | `0` = Éteint / Non démarré (courant sur un véhicule électrique ou hybride à l'arrêt). |
| `time` | `1784118271` | Horodatage (Timestamp) | Timestamp UNIX en secondes correspondant au moment de la mesure. |
| `vehicleTimeZone` | `'Europe/Paris'` | Fuseau horaire du véhicule | Indique la zone géographique de l'horloge interne du véhicule. |

---

## 🔋 2. Batterie Haute Tension et Charge

| Clé | Valeur exemple | Catégorie / Signification | Explication & Notes |
| :--- | :---: | :--- | :--- |
| `elecPercent` | `75` | Niveau de batterie (SoC) | Pourcentage restant de la batterie de traction (75 %). |
| `powerBattery` | `0` | Niveau de batterie secondaire (SoC de diagnostic) | Pourcentage de charge de la batterie de traction alternatif (en %). |
| `powerBatteryConnection` | `-1` | Connexion de la batterie HT | `-1` = Télémétrie obsolète ou véhicule endormi (stale/asleep), les valeurs `>= 0` indiquent l'état normal de connexion. |
| `batteryHeatState` | `0` | Chauffage de la batterie | État du réchauffeur de batterie. `0` = Éteint. |
| `chargeState` | `-1` | État physique de la charge | `-1` = Inconnu, `0` = Débranché, `1` = En cours de charge, `15` = Branché / Connecté. |
| `chargingState` | `-1` | État logique de la charge | Même échelle (`ChargingState` dans `pybyd`) : `-1` = Inconnu, `0` = Non en cours de charge, `1` = En cours de charge, `15` = Connecté / Branché. |
| `chargingSystem` | `0` | Système de charge | Statut du système de charge. `0` = Normal / Inactif. |
| `chargeHeatState` | `0` | Chauffage durant la charge | Indique si le réchauffeur de batterie est actif pendant une recharge. `0` = Éteint. |
| `remainingHours` | `-1` | Heures de charge restantes | `-1` = Non applicable (le véhicule ne charge pas). |
| `remainingMinutes` | `-1` | Minutes de charge restantes | `-1` = Non applicable. |
| `fullHour` | `-1` | Estimation d'heures avant charge complète | `-1` = Non applicable. |
| `fullMinute` | `-1` | Estimation de minutes avant charge complète | `-1` = Non applicable. |
| `lessOneMin` | `false` | Charge finie dans moins de 1 minute | Indicateur booléen. `false` = Non applicable ou faux. |
| `rate` | `-999` | Puissance de charge / Taux de charge | **Doute** : Valeur par défaut `-999` indiquant que le chargeur est déconnecté et qu'aucune puissance n'est mesurable. |
| `bookingChargeState` | `0` | Planification de charge | `0` = Pas de recharge planifiée active ou désactivé. |
| `bookingChargingHour` | `0` | Heure programmée pour la charge | Heure de début de la charge programmée. |
| `bookingChargingMinute` | `0` | Minute programmée pour la charge | Minute de début de la charge programmée. |

---

## 🛣️ 3. Autonomie et Consommation

| Clé | Valeur exemple | Catégorie / Signification | Explication & Notes |
| :--- | :---: | :--- | :--- |
| `totalMileage` | `39790` | Odomètre total principal | Kilométrage total parcouru par le véhicule (39790 km). |
| `totalMileageV2` | `39790` | Odomètre V2 | Kilométrage total (nouvelle version/précision de l'API). |
| `totalMileageV2Unit` | `'km'` | Unité de distance odomètre | Unité associée à l'odomètre (`km`). |
| `evEndurance` | `320` | Autonomie électrique estimée | Autonomie restante estimée sur la batterie en km (320 km). |
| `enduranceMileage` | `-1` | Autonomie thermique/combinée | `-1` = Non applicable (véhicule 100% électrique ou moteur essence inutilisé/réservoir vide). |
| `enduranceMileageV2` | `-1` | Autonomie V2 | Autonomie thermique/hybride V2. `-1` = Non applicable. |
| `enduranceMileageV2Unit` | `'km'` | Unité de distance d'autonomie | Unité associée à l'autonomie (`km`). |
| `oilEndurance` | `-1` | Autonomie sur carburant essence | `-1` = Pas de carburant ou véhicule 100% électrique. |
| `oilPercent` | `0` | Niveau de carburant (%) | `0` = Réservoir vide ou non applicable. |
| `totalOil` | `0` | Quantité totale d'essence (L) | `0` = Non applicable ou réservoir vide. |
| `energyConsumption` | `'--'` | Consommation d'énergie instantanée | Indisponible (`--`) car le véhicule est à l'arrêt. |
| `totalConsumption` | `'--升/百公里'` | Consommation moyenne globale | Indisponible (`--`). L'unité est en chinois "升/百公里" (Litres/100km). |
| `totalConsumptionEn` | `'--L/100km'` | Consommation moyenne (anglais) | Version anglaise de la consommation moyenne. Indisponible (`--L/100km`). |
| `nearestEnergyConsumption` | *Objet* | Consommation récente (court terme) | En réalité un **Objet** structuré (voir section 12). Indisponible (ex: `'--'`) dans la télémétrie temps réel si le véhicule est à l'arrêt. |
| `nearestEnergyConsumptionUnit` | `'--'` | Unité de la consommation récente | Indisponible (`--`). |
| `recent50KmEnergy` | `'--'` | Consommation sur les derniers 50 km | Indisponible (`--`). |

---

## 🚗 4. Portes, Fenêtres et Serrures

| Clé | Valeur exemple | Catégorie / Signification | Explication & Notes |
| :--- | :---: | :--- | :--- |
| `leftFrontDoor` | `0` | Porte avant gauche ouverte/fermée | `0` = Fermée, `1` = Ouverte, `-1` = Inconnu. |
| `leftFrontDoorLock` | `2` | Serrure porte avant gauche | `2` = Verrouillée, `1` = Déverrouillée, `0` = Indisponible, `-1` = Inconnu. |
| `rightFrontDoor` | `0` | Porte avant droite ouverte/fermée | `0` = Fermée, `1` = Ouverte, `-1` = Inconnu. |
| `rightFrontDoorLock` | `2` | Serrure porte avant droite | `2` = Verrouillée, `1` = Déverrouillée, `0` = Indisponible, `-1` = Inconnu. |
| `leftRearDoor` | `0` | Porte arrière gauche ouverte/fermée | `0` = Fermée, `1` = Ouverte, `-1` = Inconnu. |
| `leftRearDoorLock` | `2` | Serrure porte arrière gauche | `2` = Verrouillée, `1` = Déverrouillée, `0` = Indisponible, `-1` = Inconnu. |
| `rightRearDoor` | `0` | Porte arrière droite ouverte/fermée | `0` = Fermée, `1` = Ouverte, `-1` = Inconnu. |
| `rightRearDoorLock` | `2` | Serrure porte arrière droite | `2` = Verrouillée, `1` = Déverrouillée, `0` = Indisponible, `-1` = Inconnu. |
| `forehold` | `0` | Capot avant (Frunk / Bonnet) | `0` = Fermé, `1` = Ouvert, `-1` = Inconnu. |
| `trunkLid` | `0` | Hayon arrière (Coffre) | `0` = Fermé, `1` = Ouvert, `-1` = Inconnu. |
| `trunkLidLower` | `-1` | Partie inférieure du hayon | Non exposé / non supporté par `pybyd` (valeur brute `-1`). |
| `slidingDoor` | `0` | Portière latérale coulissante | `0` = Fermée, `1` = Ouverte, `-1` = Inconnu. |
| `slidingDoorLock` | `2` | Serrure de portière coulissante | `2` = Verrouillée, `1` = Déverrouillée, `0` = Indisponible, `-1` = Inconnu. |
| `leftFrontWindow` | `1` | Statut vitre avant gauche | `1` = Fermée, `2` = Ouverte, `-1` = Inconnu. |
| `leftFrontWindowPct` | `0` | Pourcentage d'ouverture vitre AV G | `0` = Fermée à 100% (ou pourcentage d'ouverture). |
| `rightFrontWindow` | `1` | Statut vitre avant droite | `1` = Fermée, `2` = Ouverte, `-1` = Inconnu. |
| `rightFrontWindowPct` | `0` | Pourcentage d'ouverture vitre AV D | `0` = Fermée. |
| `leftRearWindow` | `1` | Statut vitre arrière gauche | `1` = Fermée, `2` = Ouverte, `-1` = Inconnu. |
| `leftRearWindowPct` | `0` | Pourcentage d'ouverture vitre AR G | `0` = Fermée. |
| `rightRearWindow` | `1` | Statut vitre arrière droite | `1` = Fermée, `2` = Ouverte, `-1` = Inconnu. |
| `rightRearWindowPct` | `0` | Pourcentage d'ouverture vitre AR D | `0` = Fermée. |
| `skylight` | `0` | Toit ouvrant / Velum | `1` = Fermé, `2` = Ouvert, `-1` = Inconnu (la valeur brute `0` indique un statut indisponible). |

---

## ❄️ 5. Climatisation et Confort des Sièges

| Clé | Valeur exemple | Catégorie / Signification | Explication & Notes |
| :--- | :---: | :--- | :--- |
| `airRunState` | `0` | Recirculation / Circulation de l'air | `0` = Indisponible / Inactif, `1` = Air extérieur (EXTERNAL), `2` = Recirculation / Air intérieur (INTERNAL), `-1` = Inconnu. |
| `tempInCar` | `-129` | Température intérieure de l'habitacle | Température de l'habitacle. La valeur `-129` est la valeur par défaut brute indiquant que le capteur est éteint (clim inactive). |
| `mainSettingTemp` | `0` | Température de consigne conducteur | Température de consigne en °C (`0` si clim inactive). |
| `mainSettingTempNew` | `0` | Température de consigne (nouveau format)| Température de consigne en °C (`0` si clim inactive). |
| `steeringWheelHeatState` | `0` | Chauffage du volant | `-1` = Allumé (ON), `1` = Éteint (OFF). La valeur `0` n'est pas standard et correspond à OFF. |
| `mainSeatHeatState` | `1` | Chauffage du siège conducteur | `-1` = Inconnu, `0` = Pas de données, `1` = Éteint (OFF), `2` = Faible (LOW), `3` = Fort (HIGH). |
| `mainSeatVentilationState` | `0` | Ventilation du siège conducteur | Même échelle (`SeatHeatVentState`) : `-1` = Inconnu, `0` = Pas de données, `1` = Éteint, `2` = Faible, `3` = Fort. |
| `copilotSeatHeatState` | `1` | Chauffage du siège passager | Même échelle (`SeatHeatVentState`) : `-1` = Inconnu, `0` = Pas de données, `1` = Éteint, `2` = Faible, `3` = Fort. |
| `copilotSeatVentilationState` | `0` | Ventilation du siège passager | Même échelle : `-1` = Inconnu, `0` = Pas de données, `1` = Éteint, `2` = Faible, `3` = Fort. |
| `lrSeatHeatState` | `0` | Chauffage siège arrière gauche | Même échelle : `-1` = Inconnu, `0` = Pas de données, `1` = Éteint, `2` = Faible, `3` = Fort. |
| `lrSeatVentilationState` | `0` | Ventilation siège arrière gauche | Même échelle : `-1` = Inconnu, `0` = Pas de données, `1` = Éteint, `2` = Faible, `3` = Fort. |
| `rrSeatHeatState` | `0` | Chauffage siège arrière droit | Même échelle : `-1` = Inconnu, `0` = Pas de données, `1` = Éteint, `2` = Faible, `3` = Fort. |
| `rrSeatVentilationState` | `0` | Ventilation siège arrière droit | Même échelle : `-1` = Inconnu, `0` = Pas de données, `1` = Éteint, `2` = Faible, `3` = Fort. |
| `lrThirdHeatState` | `0` | Chauffage 3e rangée gauche | Même échelle : `-1` = Inconnu, `0` = Pas de données, `1` = Éteint, `2` = Faible, `3` = Fort. |
| `lrThirdVentilationState` | `0` | Ventilation 3e rangée gauche | Même échelle : `-1` = Inconnu, `0` = Pas de données, `1` = Éteint, `2` = Faible, `3` = Fort. |
| `rrThirdHeatState` | `0` | Chauffage 3e rangée droite | Même échelle : `-1` = Inconnu, `0` = Pas de données, `1` = Éteint, `2` = Faible, `3` = Fort. |
| `rrThirdVentilationState` | `0` | Ventilation 3e rangée droite | Même échelle : `-1` = Inconnu, `0` = Pas de données, `1` = Éteint, `2` = Faible, `3` = Fort. |
| `standByCarList` | `[...]` | Liste des démarrages de confort programmés | Tableau contenant les horaires et paramètres de pré-climatisation programmés. |

---

## 🚗 6. Pneus (TPMS)

| Clé | Valeur exemple | Catégorie / Signification | Explication & Notes |
| :--- | :---: | :--- | :--- |
| `tirepressureSystem` | `0` | Système TPMS global | Statut du TPMS. `-1` = Inconnu, `0` = OK, `> 0` = Anomalie détectée. |
| `tirePressUnit` | `3` | Unité de pression | Unité configurée : `1` = BAR, `2` = PSI, `3` = KPA, `-1` = UNKNOWN. |
| `leftFrontTirepressure` | `266` | Pression pneu avant gauche | Valeur de pression (ex: `266` kPa = 2,66 bar). |
| `leftFrontTireStatus` | `0` | Statut pneu avant gauche | `-1` = Inconnu, `0` = OK, `> 0` = Problème (ex: sous-pression). |
| `rightFrontTirepressure` | `261` | Pression pneu avant droit | Valeur de pression (ex: `261` kPa = 2,61 bar). |
| `rightFrontTireStatus` | `0` | Statut pneu avant droit | `-1` = Inconnu, `0` = OK, `> 0` = Problème. |
| `leftRearTirepressure` | `262` | Pression pneu arrière gauche | Valeur de pression (ex: `262` kPa = 2,62 bar). |
| `leftRearTireStatus` | `0` | Statut pneu arrière gauche | `-1` = Inconnu, `0` = OK, `> 0` = Problème. |
| `rightRearTirepressure` | `252` | Pression pneu arrière droit | Valeur de pression (ex: `252` kPa = 2,52 bar). |
| `rightRearTireStatus` | `0` | Statut pneu arrière droit | `-1` = Inconnu, `0` = OK, `> 0` = Problème. |
| `rapidTireLeak` | `-1` | Détection de fuite rapide de pneu | Indicateur de fuite rapide : `-1` = Inconnu, `0` = Pas de fuite, `> 0` = Fuite rapide détectée. |

---

## 🛠️ 7. Systèmes de Sécurité, Aides et Châssis

| Clé | Valeur exemple | Catégorie / Signification | Explication & Notes |
| :--- | :---: | :--- | :--- |
| `speed` | `0` | Vitesse actuelle du véhicule | Vitesse en km/h (`0` à l'arrêt). |
| `powerGear` | `1` | État de démarrage/alimentation (Power Gear) | `1` = Éteint (OFF) 💤, `3` = Allumé/Démarré (ON) ⚡, `-1` = Inconnu. (Représente l'allumage réel du véhicule). |
| `epb` | `-1` | Frein de parking électrique (EPB) | Indicateur d'état du frein. `-1` = Télémétrie obsolète ou voiture endormie. |
| `brakingSystem` | `0` | Système de freinage global | Statut d'alerte : `-1` = Inconnu, `0` = OK, `> 0` = Anomalie détectée. |
| `steeringSystem` | `0` | Système de direction assistée | Statut d'alerte : `-1` = Inconnu, `0` = OK, `> 0` = Anomalie détectée. |
| `eps` | `0` | Direction Assistée Électrique (EPS) | Statut d'alerte : `-1` = Inconnu, `0` = OK, `> 0` = Anomalie détectée. |
| `esp` | `0` | Contrôle de Trajectoire (ESP / ESC) | Statut d'alerte : `-1` = Inconnu, `0` = OK, `> 0` = Anomalie détectée. |
| `absWarning` | `0` | Témoin d'alerte ABS | Témoin d'alerte : `-1` = Inconnu, `0` = Éteint (normal), `> 0` = Allumé (anomalie). |
| `srs` | `0` | Système d'Airbags (SRS) | Statut d'alerte : `-1` = Inconnu, `0` = OK, `> 0` = Anomalie détectée. |
| `svs` | `-1` | Voyant de maintenance (Service Vehicle Soon)| Statut d'alerte : `-1` = Inconnu (télémétrie obsolète), `0` = Éteint (normal), `> 0` = Allumé (maintenance requise). |
| `ins` | `-1` | Système d'instruments ou navigation | Statut d'alerte : `-1` = Inconnu, `0` = OK, `> 0` = Anomalie détectée. |
| `ect` | `0` | Température du liquide de refroidissement | Statut d'alerte : `-1` = Inconnu, `0` = OK, `> 0` = Température anormale. |
| `ectValue` | `-1` | Valeur brute température de refroidissement | Valeur brute en °C. `-1` = Non disponible. |
| `oilPressureSystem` | `0` | Système de pression d'huile moteur | Statut d'alerte : `-1` = Inconnu, `0` = OK, `> 0` = Pression anormale. |
| `lightStopStatus` | `0` | Statut des feux stop / d'arrêt | `-1` = Inconnu, `0` = Éteints, `> 0` = Allumés. |
| `sentryStatus` | `2` | Mode Sentinelle (Sentry Mode) | `2` = Activé / armé, `0` = Désactivé. |
| `repairModeSwitch` | `'0'` | Mode Réparation / Atelier | `'0'` = Désactivé, `'1'` = Activé. |
| `upgradeStatus` | `0` | Statut de mise à jour système | Statut d'alerte : `-1` = Inconnu, `0` = Normal (pas de mise à jour), `> 0` = En cours / problème de mise à jour. |
| `gl` | `0` | Puissance de la batterie haute tension | Puissance instantanée de la batterie de traction en Watts (W). |

---

## 📊 8. Liste des Véhicules (`getVehicles`)

Cette section répertorie les clés renvoyées par l'endpoint de récupération de la liste des véhicules `/app/account/getAllListByUserId`.

### Informations Générales du Véhicule

| Clé | Valeur exemple | Catégorie / Signification | Explication & Notes |
| :--- | :---: | :--- | :--- |
| `autoAlias` | `"La Dodo"` | Surnom du véhicule | Alias personnalisé configuré par l'utilisateur. |
| `autoBoughtTime` | `1718928000000` | Date d'achat (Timestamp) | Date d'enregistrement de l'achat du véhicule. |
| `autoPlate` | `"GY-749-AE"` | Plaque d'immatriculation | Numéro de la plaque d'immatriculation. |
| `brandName` | `"BYD"` | Marque du véhicule | Nom du constructeur (`BYD`). |
| `carType` | `0` | Type de voiture | Identifiant du type de véhicule. |
| `defaultCar` | `1` | Véhicule principal / défaut | `1` = Véhicule sélectionné par défaut sur l'application. |
| `energyType` | `"0"` | Motorisation / Énergie | Type d'énergie du véhicule : `0` = EV ⚡, `1` = ICE (thermique) ⛽, `2` = HYBRID 🔌, `-1` = UNKNOWN. |
| `modelId` | `15` | ID interne du modèle | Identifiant numérique du modèle. |
| `modelName` | `"BYD DOLPHIN"` | Nom du modèle | Modèle commercial du véhicule. |
| `outModelType` | `"BYD DOLPHIN"` | Type commercial externe | Modèle commercial. |
| `permissionStatus` | `2` | Statut des permissions | Niveau d'autorisation d'accès cloud. |
| `tboxVersion` | `"3"` | Version T-Box | Version matérielle/logicielle de la T-Box. |
| `totalMileage` | `39790` | Odomètre global (km) | Kilométrage total parcouru. |
| `vehicleTimeZone` | `"Europe/Paris"` | Fuseau horaire du véhicule | Fuseau horaire dans lequel opère le véhicule. |
| `vin` | `"LC0CE4CB3P0515397"` | VIN | Numéro d'identification du véhicule. |
| `yunActiveTime` | `1720224000000` | Date d'activation cloud | Date d'activation des services connectés cloud. |
| `cfPic` | *Objet* | Images et visuels | Contient les URLs des rendus 3D/photos du véhicule (cf. ci-dessous). |
| `vehicleFunLearnInfo` | *Objet* | Fonctionnalités supportées | Dictionnaire d'options apprises par le véhicule (`dict[str, int]`, cf. ci-dessous). |

### 🖼️ Détail des Visuels (`cfPic`)

| Clé | Valeur exemple | Description |
| :--- | :--- | :--- |
| `picMainUrl` | `https://.../1713367967...` | URL de l'image principale du véhicule (ex: vue extérieure par défaut). |
| `picSetUrl` | `https://.../1713367968...` | URL du set secondaire d'images du véhicule. |

### ⚙️ Fonctionnalités du Véhicule (`vehicleFunLearnInfo`)

Ce dictionnaire indique les options physiques et logicielles gérées ou apprises par le véhicule (`1` = Présent, `0` = Absent, `-1` = Non applicable/Inconnu) :

| Clé | Valeur exemple | Signification |
| :--- | :---: | :--- |
| `batteryHeating` | `0` | Option de chauffage de la batterie haute tension. |
| `bookingCar` | `1` | Possibilité de programmer la climatisation / pré-conditionnement. |
| `bookingCharge` | `2` | Possibilité de programmer la recharge. |
| `gpsLearnInfo` | `1` | Présence du système de géolocalisation GPS. |
| `nfcLearnInfo` | `1` | Présence du lecteur NFC pour clé numérique. |
| `otaUpgrade` | `1` | Mises à jour à distance (OTA) supportées. |
| `steeringWheelHeating` | `0` | Volant chauffant. |
| `trunkLearnInfo` | `1` | Ouverture/fermeture du coffre électrique assistée. |

## 🗺️ 9. Localisation GPS (`getVehicleGps`)

Cette section répertorie les clés renvoyées par l'endpoint de localisation GPS `/control/getGpsInfo` et `/control/getGpsInfoResult`.

| Clé | Valeur exemple | Catégorie / Signification | Explication & Notes |
| :--- | :---: | :--- | :--- |
| `res` | `2` | Code de statut du résultat | Indique le résultat de la requête (ex : `2` pour des données acquises). |
| `gpsTimeStamp` | `1784120411` | Horodatage GPS | Date et heure de l'acquisition des coordonnées par le GPS (Timestamp UNIX). |
| `latitude` | `43.49281` | Latitude | Coordonnée de latitude géographique. |
| `longitude` | `6.364212` | Longitude | Coordonnée de longitude géographique. |
| `direction` | `327.3` | Cap / Orientation (degrés) | Direction du véhicule en degrés (0 à 360). `327.3°` correspond au Nord-Ouest. |

---

## ❄️ 10. Climatisation / HVAC (`getVehicleHvac`)

Cette section répertorie les clés renvoyées par l'endpoint de contrôle et de statut de la climatisation `/control/getStatusNow`.

| Clé | Valeur exemple | Catégorie / Signification | Explication & Notes |
| :--- | :---: | :--- | :--- |
| `acSwitch` | `0` | Interrupteur climatisation (A/C) | `0` = Éteinte 🔴, `1` = Allumée 🟢, `-1` = Inconnu. |
| `airConditioningMode` | `0` | Mode de fonctionnement A/C | Mode actif de la climatisation : `0` = OFF, `1` = AUTO, `2` = MANUAL, `-1` = UNKNOWN. |
| `cycleChoice` | `1` | Recyclage d'air | Recyclage d'air (AirCirculationMode) : `0` = UNAVAILABLE, `1` = EXTERNAL, `2` = INTERNAL, `-1` = UNKNOWN. |
| `tempInCar` | `-129` | Température intérieure (°C) | Température mesurée dans l'habitacle. `-129` indique que le capteur est inactif. |
| `tempOutCar` | `0` | Température extérieure (°C) | Température extérieure. |
| `mainSettingTemp` | `0` | Consigne conducteur (°C) | Consigne côté conducteur. |
| `copilotSettingTemp` | `0` | Consigne passager (°C) | Consigne côté passager. |
| `vdeTempRangeMin` | `17` | Consigne minimale (°C) | Limite minimale réglable (présent uniquement dans `raw`). |
| `vdeTempRangeMax` | `33` | Consigne maximale (°C) | Limite maximale réglable (présent uniquement dans `raw`). |
| `steeringWheelHeatState` | `0` | Chauffage du volant | `-1` = Allumé (ON), `1` = Éteint (OFF). La valeur `0` n'est pas standard et correspond à OFF. |
| `mainSeatHeatState` | `1` | Chauffage siège conducteur | Même échelle (`SeatHeatVentState`) : `-1` = Inconnu, `0` = Pas de données, `1` = Éteint, `2` = Faible, `3` = Fort. |
| `copilotSeatHeatState` | `1` | Chauffage siège passager | Même échelle (`SeatHeatVentState`) : `-1` = Inconnu, `0` = Pas de données, `1` = Éteint, `2` = Faible, `3` = Fort. |
| `frontDefrostStatus` | `0` | Dégivrage pare-brise avant | `-1` = Inconnu, `0` = Désactivé, `> 0` = Activé. |
| `electricDefrostStatus` | `0` | Dégivrage électrique arrière | `-1` = Inconnu, `0` = Désactivé, `> 0` = Activé. |
| `refrigeratorState` | `-1` | Réfrigérateur de bord | `-1` = Non installé ou inconnu, `0` = Désactivé, `> 0` = Activé. |

---

## 🔌 11. Recharge intelligente (`getVehicleCharging`)

Cette section répertorie les clés renvoyées par l'endpoint de gestion et programmation de la recharge `/control/smartCharge/homePage`.

### Statut de Charge Principal

| Clé | Valeur exemple | Catégorie / Signification | Explication & Notes |
| :--- | :---: | :--- | :--- |
| `soc` | `75` | Niveau de batterie (SoC) | Pourcentage de charge actuel de la batterie de traction. |
| `connectState` | `0` | Statut du câble de charge | `0` = Débranché 🔴, `1` = Branché 🟢. |
| `chargingState` | `15` | État logique de la recharge | Code de statut. `15` = Inactif (non en cours de charge). Note : l'endpoint de temps réel utilise le code `-1` pour le même état. |
| `fullHour` | `-1` | Heures restantes avant charge complète | Temps estimé restant en heures. `-1` = Non applicable. |
| `fullMinute` | `-1` | Minutes restantes avant charge complète | Temps estimé restant en minutes. `-1` = Non applicable. |
| `waitStatus` | `0` | Statut d'attente | `0` = Prêt / Pas d'attente active. |
| `smartChargeDto` | *Objet* | Programmation de charge | Paramètres programmés de la charge différée (cf. ci-dessous). |
| `smartJourneyDto` | *Objet* | Programmation de départ | Paramètres programmés pour la pré-climatisation liée aux trajets (cf. ci-dessous). |

### ⚙️ Programmation de la Recharge (`smartChargeDto`)

| Clé | Valeur exemple | Description |
| :--- | :--- | :--- |
| `startChargeTime` | `"23:00"` | Heure planifiée de début de charge (ex : début des heures creuses à `23:00`). |
| `endChargeTime` | `"full"` | Consigne de fin de charge (`full` pour charger à 100 %). |
| `chargeWay` | `"e"` | Type de déclencheur de charge (ex : horaire ou prix). |
| `status` | `"0"` | Statut de la programmation de charge (`0` = Inactif, `1` = Actif). |

### 🚗 Programmation des Trajets / Pré-climatisation (`smartJourneyDto`)

| Clé | Valeur exemple | Description |
| :--- | :--- | :--- |
| `useVehicleTime` | `"00:00"` | Heure planifiée du départ pour le pré-conditionnement de l'habitacle. |
| `chargeWay` | `"s"` | Mode de programmation de trajet. |
| `status` | `"0"` | Statut de la programmation de départ (`0` = Inactif). |

---

## ⚡ 12. Consommation d'énergie (`getVehicleEnergy`)

Cette section répertorie les clés renvoyées par l'endpoint de statistiques d'énergie `/vehicleInfo/vehicle/getEnergyConsumption`.

### Structure Principale

| Clé | Valeur exemple | Catégorie / Signification | Explication & Notes |
| :--- | :---: | :--- | :--- |
| `time` | `1784120471` | Horodatage de la mesure | Timestamp UNIX de la dernière actualisation des données énergétiques. |
| `selfGraph` | *Objet* | Historique de consommation | Tableau de données pour générer un graphique d'historique (cf. ci-dessous). |
| `cumulativeEnergyConsumption`| *Objet* | Consommation cumulée globale | Statistiques de consommation globale depuis la mise en service (cf. ci-dessous). |
| `nearestEnergyConsumption` | *Objet* | Consommation à court terme | Statistiques détaillées du trajet récent (cf. ci-dessous). |

### 📈 Historique de Consommation (`selfGraph`)

| Clé | Valeur exemple | Description |
| :--- | :--- | :--- |
| `energyConsumption` | `["15.9", "14.9", "14.9", "14.1", "15.7", "15.5", "15.5"]` | Liste des valeurs de consommation moyenne historiques récentes. |
| `energyConsumptionUnit` | `"kW·h/100km"` | Unité utilisée pour les valeurs du graphique. |

### 🔋 Consommation Cumulée Globale (`cumulativeEnergyConsumption`)

| Clé | Valeur exemple | Description |
| :--- | :--- | :--- |
| `avgEvConsumption` | `"15.2"` | Consommation moyenne d'électricité cumulée sur la durée de vie du véhicule (`15.2 kWh/100km`). |
| `avgOilConsumption` | `"--"` | Consommation moyenne de carburant cumulée (indisponible/non applicable pour un véhicule 100 % électrique). |
| `mileageUnit` | `"km"` | Unité de distance utilisée pour l'odomètre. |
| `totalMileage` | `"39790"` | Kilométrage total accumulé pris en compte pour le calcul de la moyenne. |

### 🛣️ Consommation Récente / Court Terme (`nearestEnergyConsumption`)

| Clé | Valeur exemple | Description |
| :--- | :--- | :--- |
| `avgEvConsumption` | `"15.5"` | Consommation électrique moyenne sur le dernier trajet (`15.5 kWh/100km`). |
| `evConsumption` | `"7.75"` | Énergie électrique consommée au total sur ce trajet (`7.75 kWh`). |
| `evValueUnit` | `"kW·h"` | Unité pour l'énergie totale consommée. |
| `evUnit` | `"kW·h/100km"` | Unité pour la moyenne de consommation. |
| `avgOilConsumption` | `"--"` | Consommation moyenne de carburant récente (non applicable). |
