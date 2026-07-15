import * as readline from "readline";
import { VehicleRealtimeData, VehicleGpsData, VehicleHvacData, VehicleChargingData, VehicleEnergyData } from "../client";

export class ConsoleView {
  /**
   * Pose une question à l'utilisateur dans le terminal et retourne la réponse.
   */
  public askQuestion(query: string): Promise<string> {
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

  /**
   * Affiche l'avertissement de sécurité au démarrage.
   */
  public showSecurityWarning(): void {
    console.log("\n==================================================");
    console.log("⚠️  AVERTISSEMENT DE SÉCURITÉ CLOUD BYD  ⚠️");
    console.log("==================================================");
    console.log("La connexion au Cloud BYD via cette application");
    console.log("déconnectera temporairement les autres appareils");
    console.log("connectés à ce compte (notamment l'application");
    console.log("officielle BYD de votre smartphone).");
    console.log("==================================================");
  }

  /**
   * Affiche le menu principal.
   */
  public showMenu(currentVin: string | null): void {
    console.log("\n==================================================");
    console.log("📱 MENU INTERACTIF CLOUD BYD");
    console.log("==================================================");
    console.log("1. Données temps réel (getVehicleRealtime)");
    console.log("2. Localisation (getVehicleGps)");
    console.log("3. Climatisation / HVAC (getVehicleHvac)");
    console.log("4. Recharge intelligente (getVehicleCharging)");
    console.log("5. Consommation énergie (getVehicleEnergy)");
    console.log("6. Sélectionner / Changer de VIN actif (VIN actuel : " + (currentVin || "Aucun") + ")");
    console.log("0. Quitter");
    console.log("==================================================");
  }

  /**
   * Affiche les données de temps réel formatées ainsi qu'un résumé lisible.
   */
  public showRealtimeData(realtimeData: VehicleRealtimeData): void {
    console.log("=== 📊 DONNÉES TEMPS RÉEL (REALTIME) ===")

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
  }

  /**
   * Affiche les coordonnées GPS.
   */
  public showGpsData(gpsData: VehicleGpsData): void {
    console.log("=== 🗺️  DONNÉES GPS ===")
    console.log(gpsData);

  }

  /**
   * Affiche l'état de la climatisation (HVAC).
   */
  public showHvacData(hvacData: VehicleHvacData): void {
    console.log("=== ❄️  DONNÉES CLIMATISATION (HVAC) ===")
    console.log(hvacData);
  }

  /**
   * Affiche le statut de recharge intelligente.
   */
  public showChargingData(chargingData: VehicleChargingData): void {
    console.log("=== 🔌 DONNÉES RECHARGE (CHARGING) ===")
    console.log(chargingData);
  }

  /**
   * Affiche les données de consommation d'énergie.
   */
  public showEnergyData(energyData: VehicleEnergyData): void {
    console.log("=== ⚡ DONNÉES CONSOMMATION ÉNERGIE (ENERGY) ===")
    console.log(energyData);
  }

  /**
   * Affiche la liste des véhicules pour sélection interactive.
   */
  public showVehiclesList(vehicles: any[]): void {
    console.log("\n🚗 Véhicules trouvés sur votre compte :");
    vehicles.forEach((car: any, index: number) => {
      console.log(`   [${index + 1}] Modèle : ${car.modelName || car.model_name || "Inconnu"} | VIN : ${car.vin} | Plaque : ${car.autoPlate || car.auto_plate || "N/A"}`);
    });
    console.log("   [M] Saisie manuelle du VIN");
    console.log("   [A] Annuler");
  }

  /**
   * Affiche un message d'information.
   */
  public showInfo(message: string): void {
    console.log(message);
  }

  /**
   * Affiche un message d'erreur.
   */
  public showError(message: string): void {
    console.error(message);
  }
}
