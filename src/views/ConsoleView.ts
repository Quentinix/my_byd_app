import * as readline from "readline";
import { VehicleRealtimeData, VehicleGpsData, VehicleHvacData, VehicleChargingData, VehicleEnergyData } from "../interfaces/telemetry";
import { BydVehicle } from "../interfaces/vehicle";
import { formatRealtimeData } from "./formatters/RealtimeFormatter";
import { formatGpsData } from "./formatters/GpsFormatter";
import { formatHvacData } from "./formatters/HvacFormatter";
import { formatChargingData } from "./formatters/ChargingFormatter";
import { formatEnergyData } from "./formatters/EnergyFormatter";

export class ConsoleView {
  /**
   * Pose une question à l'utilisateur dans le terminal et retourne la réponse.
   * @param query La question à poser.
   * @param hideInput Si true, masque la saisie de l'utilisateur (utile pour les mots de passe / PIN).
   */
  public askQuestion(query: string, hideInput: boolean = false): Promise<string> {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    if (hideInput) {
      (rl as any)._writeToOutput = function (stringToWrite: string) {
        if ((rl as any).line) {
          process.stdout.write("\r\x1b[K" + query + "*".repeat((rl as any).line.length));
        } else {
          process.stdout.write(stringToWrite);
        }
      };
    }

    return new Promise((resolve) =>
      rl.question(query, (answer) => {
        if (hideInput) console.log();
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
    console.log("7. Gestion des commandes possibles");
    console.log("0. Quitter");
    console.log("==================================================");
  }

  /**
   * Affiche le menu des commandes.
   */
  public showCommandsMenu(): void {
    console.log("\n==================================================");
    console.log("⚙️  GESTION DES COMMANDES DU VÉHICULE");
    console.log("==================================================");
    console.log("1. Remonter toutes les vitres");
    console.log("2. Fermer / Verrouiller le véhicule");
    console.log("A. Retour au menu principal");
    console.log("==================================================");
  }

  /**
   * Affiche les données de temps réel formatées ainsi qu'un résumé lisible.
   */
  public showRealtimeData(realtimeData: VehicleRealtimeData): void {
    formatRealtimeData(realtimeData);
  }

  /**
   * Affiche les coordonnées GPS.
   */
  public showGpsData(gpsData: VehicleGpsData): void {
    formatGpsData(gpsData);
  }

  /**
   * Affiche l'état de la climatisation (HVAC).
   */
  public showHvacData(hvacData: VehicleHvacData): void {
    formatHvacData(hvacData);
  }

  /**
   * Affiche le statut de recharge intelligente.
   */
  public showChargingData(chargingData: VehicleChargingData): void {
    formatChargingData(chargingData);
  }

  /**
   * Affiche les données de consommation d'énergie.
   */
  public showEnergyData(energyData: VehicleEnergyData): void {
    formatEnergyData(energyData);
  }

  /**
   * Affiche la liste des véhicules pour sélection interactive.
   */
  public showVehiclesList(vehicles: BydVehicle[]): void {
    console.log("\n🚗 Véhicules trouvés sur votre compte :");
    vehicles.forEach((car: BydVehicle, index: number) => {
      console.log(`   [${index + 1}] Modèle : ${car.modelName || "Inconnu"} | VIN : ${car.vin} | Plaque : ${car.autoPlate || "N/A"}`);
    });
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
