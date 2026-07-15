import * as dotenv from "dotenv";
import * as path from "path";
import { BydClient } from "./client";

// Charger les variables d'environnement depuis le fichier .env
dotenv.config();

async function main() {
  const username = process.env.BYD_USERNAME;
  const password = process.env.BYD_PASSWORD;
  const vin = process.env.BYD_VIN;
  const countryCode = process.env.BYD_COUNTRY_CODE || "FR";

  // Validation des prérequis obligatoires
  if (!username || !password) {
    console.error("❌ Erreur : Les variables BYD_USERNAME et BYD_PASSWORD doivent être définies dans le fichier .env.");
    process.exit(1);
  }

  if (!vin) {
    console.error("❌ Erreur : Le VIN du véhicule (BYD_VIN) est obligatoire et doit être défini dans le fichier .env.");
    process.exit(1);
  }

  console.log("🚗 Initialisation du client BYD...");
  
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

    console.log(`📡 Interrogation des données en temps réel pour le véhicule (VIN: ${vin})...`);
    console.log("⚡ Cette opération réveille le véhicule et peut prendre quelques secondes...");
    
    const realtimeData = await client.getVehicleRealtime(vin);
    
    console.log("\n==================================================");
    console.log("📊 ÉTAT DU VÉHICULE BYD");
    console.log("==================================================");
    
    // Niveau de batterie
    const batteryPercent = realtimeData.elecPercent ?? realtimeData.powerBattery;
    if (batteryPercent !== undefined && batteryPercent !== null) {
      console.log(`🔋 Batterie (SoC)        : ${batteryPercent} %`);
      
      // Barre visuelle de batterie
      const barLength = 20;
      const filledLength = Math.round((batteryPercent / 100) * barLength);
      const bar = "█".repeat(filledLength) + "░".repeat(barLength - filledLength);
      console.log(`   [${bar}]`);
    } else {
      console.log("🔋 Batterie (SoC)        : Donnée indisponible");
    }

    // Autonomie estimée
    const range = realtimeData.enduranceMileage ?? realtimeData.evEndurance;
    if (range !== undefined && range !== null) {
      console.log(`🔌 Autonomie estimée    : ${range} km`);
    }

    // Kilométrage total
    const odometer = realtimeData.totalMileage ?? realtimeData.totalMileageV2;
    if (odometer !== undefined && odometer !== null) {
      console.log(`🛣️  Kilométrage total     : ${odometer} km`);
    }

    // État de connexion
    const onlineState = realtimeData.onlineState;
    const onlineLabel = onlineState === 1 ? "En ligne 🟢" : onlineState === 0 ? "Hors ligne 🔴" : "Inconnu 🟡";
    console.log(`🌐 Statut du véhicule   : ${onlineLabel}`);

    // Horodatage de la mesure
    const timeValue = realtimeData.time;
    if (timeValue) {
      const timestamp = typeof timeValue === "number" ? timeValue : parseInt(timeValue);
      const date = new Date(timestamp >= 1000000000000 ? timestamp : timestamp * 1000);
      console.log(`🕒 Dernière mise à jour  : ${date.toLocaleString()}`);
    }

    console.log("==================================================\n");

  } catch (error: any) {
    console.error("❌ Une erreur est survenue lors de la communication avec le véhicule :");
    console.error(error.message || error);
    process.exit(1);
  }
}

main();
