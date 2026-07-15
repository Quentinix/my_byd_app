import * as dotenv from "dotenv";
import * as path from "path";
import * as readline from "readline";
import { BydClient } from "./client";

// Charger les variables d'environnement depuis le fichier .env
dotenv.config();

// Fonction utilitaire pour poser des questions dans le terminal
function askQuestion(query: string): Promise<string> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  return new Promise((resolve) =>
    rl.question(query, (answer) => {
      rl.close();
      resolve(answer);
    })
  );
}

// Formater et afficher proprement un objet JSON
function printJson(title: string, data: any) {
  console.log(`\n=== 📊 ${title} ===`);
  console.log(JSON.stringify(data, null, 2));
  console.log("==================================================");
}

async function main() {
  const username = process.env.BYD_USERNAME;
  const password = process.env.BYD_PASSWORD;
  let vin = process.env.BYD_VIN;
  const countryCode = process.env.BYD_COUNTRY_CODE || "FR";

  // Validation des prérequis obligatoires
  if (!username || !password) {
    console.error("❌ Erreur : Les variables BYD_USERNAME et BYD_PASSWORD doivent être définies dans le fichier .env.");
    process.exit(1);
  }

  console.log("\n==================================================");
  console.log("⚠️  AVERTISSEMENT DE SÉCURITÉ CLOUD BYD  ⚠️");
  console.log("==================================================");
  console.log("La connexion au Cloud BYD via cette application");
  console.log("déconnectera temporairement les autres appareils");
  console.log("connectés à ce compte (notamment l'application");
  console.log("officielle BYD de votre smartphone).");
  console.log("==================================================");

  const confirm = await askQuestion("Voulez-vous continuer la connexion ? (y/N) : ");
  const confirmLower = confirm.trim().toLowerCase();
  
  // Par défaut (si vide) ou si ce n'est pas y/yes, on annule
  if (confirmLower !== "y" && confirmLower !== "yes") {
    console.log("❌ Connexion annulée. Fermeture de l'application.");
    process.exit(0);
  }

  console.log("\n🚗 Initialisation du client BYD...");
  
  // Instanciation du client
  const client = new BydClient({
    username,
    password,
    country_code: countryCode,
  });

  try {
    console.log("🔒 Connexion au Cloud BYD en cours...");
    await client.login();
    console.log("✅ Connexion réussie ! Session établie.");

    let active = true;
    while (active) {
      console.log("\n==================================================");
      console.log("📱 MENU INTERACTIF CLOUD BYD");
      console.log("==================================================");
      console.log("1. Données temps réel (getVehicleRealtime)");
      console.log("2. Localisation (getVehicleGps)");
      console.log("3. Climatisation / HVAC (getVehicleHvac)");
      console.log("4. Recharge intelligente (getVehicleCharging)");
      console.log("5. Consommation énergie (getVehicleEnergy)");
      console.log("6. Sélectionner / Changer de VIN actif (VIN actuel : " + (vin || "Aucun") + ")");
      console.log("0. Quitter");
      console.log("==================================================");
      
      const choice = await askQuestion("👉 Choisissez une option (0-6) : ");
      const option = choice.trim();

      if (option === "0") {
        console.log("👋 Fermeture de l'application. Au revoir !");
        active = false;
        break;
      }

      // Option 6 : Sélectionner / Changer de VIN actif (avec sélection interactive)
      if (option === "6") {
        console.log("📡 Récupération de la liste des véhicules depuis le Cloud BYD...");
        try {
          const vehicles = await client.getVehicles();
          if (vehicles && vehicles.length > 0) {
            console.log("\n🚗 Véhicules trouvés sur votre compte :");
            vehicles.forEach((car: any, index: number) => {
              console.log(`   [${index + 1}] Modèle : ${car.modelName || car.model_name || "Inconnu"} | VIN : ${car.vin} | Plaque : ${car.autoPlate || car.auto_plate || "N/A"}`);
            });
            console.log("   [M] Saisie manuelle du VIN");
            console.log("   [A] Annuler");
            
            const selection = await askQuestion("👉 Choisissez un véhicule (1-" + vehicles.length + "), 'M' pour saisir manuellement, ou 'A' pour annuler : ");
            const selTrim = selection.trim().toLowerCase();
            
            if (selTrim === "a") {
              console.log("ℹ️ Changement de VIN annulé.");
            } else if (selTrim === "m") {
              const newVin = await askQuestion("Entrez le VIN manuellement : ");
              if (newVin.trim()) {
                vin = newVin.trim();
                console.log(`✅ VIN actif mis à jour (saisie manuelle) : ${vin}`);
              } else {
                console.log("ℹ️ VIN inchangé.");
              }
            } else {
              const num = parseInt(selTrim, 10);
              if (num >= 1 && num <= vehicles.length) {
                vin = vehicles[num - 1].vin;
                console.log(`✅ VIN actif défini sur : ${vin} (${vehicles[num - 1].modelName || vehicles[num - 1].model_name || "Modèle inconnu"})`);
              } else {
                console.log("❌ Sélection invalide. VIN inchangé.");
              }
            }
          } else {
            console.log("ℹ️ Aucun véhicule trouvé sur ce compte. Veuillez entrer un VIN manuellement.");
            const newVin = await askQuestion("Entrez le VIN : ");
            if (newVin.trim()) {
              vin = newVin.trim();
              console.log(`✅ VIN actif mis à jour : ${vin}`);
            }
          }
        } catch (err: any) {
          console.error(`❌ Erreur lors de la récupération des véhicules : ${err.message || err}`);
          const newVin = await askQuestion("Entrez le VIN manuellement en guise de secours : ");
          if (newVin.trim()) {
            vin = newVin.trim();
            console.log(`✅ VIN actif mis à jour : ${vin}`);
          }
        }
        continue;
      }

      // Pour les options 1 à 5, on a impérativement besoin d'un VIN
      if (["1", "2", "3", "4", "5"].includes(option)) {
        if (!vin) {
          console.log("❌ Erreur : Aucun VIN actif n'est défini. Veuillez d'abord sélectionner ou définir un VIN actif (Option 6).");
          continue;
        }

        try {
          switch (option) {
            case "1":
              console.log(`📡 Interrogation des données temps réel pour le véhicule (VIN: ${vin})...`);
              console.log("⚡ Cette opération réveille le véhicule et peut prendre quelques secondes...");
              const realtimeData = await client.getVehicleRealtime(vin);
              printJson("DONNÉES TEMPS RÉEL (REALTIME)", realtimeData);
              
              // Affichage résumé formaté
              console.log("--------------------------------------------------");
              const batteryPercent = realtimeData.elecPercent ?? realtimeData.powerBattery;
              if (batteryPercent !== undefined && batteryPercent !== null) {
                console.log(`🔋 Batterie (SoC)        : ${batteryPercent} %`);
              }
              const range = realtimeData.enduranceMileage ?? realtimeData.evEndurance;
              if (range !== undefined && range !== null) {
                console.log(`🔌 Autonomie estimée    : ${range} km`);
              }
              const odometer = realtimeData.totalMileage ?? realtimeData.totalMileageV2;
              if (odometer !== undefined && odometer !== null) {
                console.log(`🛣️  Kilométrage total     : ${odometer} km`);
              }
              const onlineState = realtimeData.onlineState;
              const onlineLabel = onlineState === 1 ? "En ligne 🟢" : onlineState === 0 ? "Hors ligne 🔴" : "Inconnu 🟡";
              console.log(`🌐 Statut du véhicule   : ${onlineLabel}`);
              console.log("--------------------------------------------------");
              break;

            case "2":
              console.log(`📡 Interrogation de la position GPS du véhicule (VIN: ${vin})...`);
              console.log("⚡ Cette opération réveille le véhicule et peut prendre quelques secondes...");
              const gpsData = await client.getVehicleGps(vin);
              printJson("DONNÉES GPS", gpsData);
              break;

            case "3":
              console.log(`📡 Récupération de l'état de la climatisation / HVAC (VIN: ${vin})...`);
              const hvacData = await client.getVehicleHvac(vin);
              printJson("DONNÉES CLIMATISATION (HVAC)", hvacData);
              break;

            case "4":
              console.log(`📡 Récupération du statut de recharge / Smart Charging (VIN: ${vin})...`);
              const chargingData = await client.getVehicleCharging(vin);
              printJson("DONNÉES RECHARGE (CHARGING)", chargingData);
              break;

            case "5":
              console.log(`📡 Récupération de la consommation d'énergie (VIN: ${vin})...`);
              const powerType = await askQuestion("Type d'énergie (0: EV, 1: ICE, 2: Hybrid) [Défaut 0] : ");
              const type = powerType.trim() || "0";
              const energyData = await client.getVehicleEnergy(vin, type);
              printJson("DONNÉES CONSOMMATION ÉNERGIE (ENERGY)", energyData);
              break;
          }
        } catch (err: any) {
          console.error(`❌ Erreur lors de l'exécution de la requête : ${err.message || err}`);
        }
        continue;
      }

      console.log("❌ Option invalide. Veuillez choisir un chiffre entre 0 et 6.");
    }

  } catch (error: any) {
    console.error("❌ Une erreur critique est survenue :");
    console.error(error.message || error);
    process.exit(1);
  }
}

main();
