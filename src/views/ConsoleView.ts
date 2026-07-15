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
    const range = realtimeData.evEndurance;
    const unit = realtimeData.enduranceMileageV2Unit;
    if (range !== undefined && range !== null) {
      console.log(`🔌 Autonomie estimée    : ${range} ${unit}`);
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
    console.log("=== 🗺️  DONNÉES GPS ===");
    console.log("--------------------------------------------------");
    const data = gpsData.data;
    if (data) {
      if (data.latitude !== undefined && data.longitude !== undefined) {
        console.log(`📍 Coordonnées         : ${data.latitude}, ${data.longitude}`);
        console.log(`🔗 Lien Google Maps     : https://www.google.com/maps?q=${data.latitude},${data.longitude}`);
      }
      if (data.direction !== undefined) {
        let cardinal = "";
        const d = data.direction;
        if (d >= 337.5 || d < 22.5) cardinal = "Nord ⬆️";
        else if (d >= 22.5 && d < 67.5) cardinal = "Nord-Est ↗️";
        else if (d >= 67.5 && d < 112.5) cardinal = "Est ➡️";
        else if (d >= 112.5 && d < 157.5) cardinal = "Sud-Est ↘️";
        else if (d >= 157.5 && d < 202.5) cardinal = "Sud ⬇️";
        else if (d >= 202.5 && d < 247.5) cardinal = "Sud-Ouest ↙️";
        else if (d >= 247.5 && d < 292.5) cardinal = "Ouest ⬅️";
        else if (d >= 292.5 && d < 337.5) cardinal = "Nord-Ouest ↖️";
        console.log(`🧭 Direction / Cap      : ${d}° (${cardinal})`);
      }
      if (data.gpsTimeStamp !== undefined) {
        const date = new Date(data.gpsTimeStamp * 1000);
        console.log(`⏰ Heure du relevé GPS  : ${date.toLocaleString()}`);
      }
    } else {
      console.log("Aucune donnée GPS disponible.");
    }
    console.log("--------------------------------------------------");
  }

  /**
   * Affiche l'état de la climatisation (HVAC).
   */
  public showHvacData(hvacData: VehicleHvacData): void {
    console.log("=== ❄️  DONNÉES CLIMATISATION (HVAC) ===");
    console.log("--------------------------------------------------");
    const status = hvacData.statusNow;
    if (status) {
      const acOn = status.acSwitch === 1;
      console.log(`💨 Statut A/C           : ${acOn ? "Allumée 🟢" : "Éteinte 🔴"}`);
      
      const tempIn = status.tempInCar;
      if (tempIn !== undefined && tempIn !== null) {
        console.log(`🌡️  Température Int.    : ${tempIn === -129 ? "Indisponible (capteur éteint)" : `${tempIn} °C`}`);
      }
      
      const tempOut = status.tempOutCar;
      if (tempOut !== undefined && tempOut !== null) {
        console.log(`🌡️  Température Ext.    : ${tempOut} °C`);
      }

      const mainTemp = status.mainSettingTempNew ?? status.mainSettingTemp;
      if (mainTemp !== undefined && mainTemp !== null) {
        console.log(`🎛️  Consigne Conducteur  : ${mainTemp === 0 ? "Off" : `${mainTemp} °C`}`);
      }

      const copilotTemp = status.copilotSettingTempNew ?? status.copilotSettingTemp;
      if (copilotTemp !== undefined && copilotTemp !== null) {
        console.log(`🎛️  Consigne Passager    : ${copilotTemp === 0 ? "Off" : `${copilotTemp} °C`}`);
      }

      const steeringWheel = status.steeringWheelHeatState;
      if (steeringWheel !== undefined && steeringWheel !== null) {
        console.log(`🔥 Volant Chauffant     : ${steeringWheel > 0 ? `Actif (Niveau ${steeringWheel}) 🟢` : "Désactivé 🔴"}`);
      }

      const mainSeatHeat = status.mainSeatHeatState;
      if (mainSeatHeat !== undefined && mainSeatHeat !== null) {
        console.log(`💺 Chauffage Siège Cond. : ${mainSeatHeat > 0 ? `Actif (Niveau ${mainSeatHeat}) 🟢` : "Désactivé 🔴"}`);
      }

      const copilotSeatHeat = status.copilotSeatHeatState;
      if (copilotSeatHeat !== undefined && copilotSeatHeat !== null) {
        console.log(`💺 Chauffage Siège Pass. : ${copilotSeatHeat > 0 ? `Actif (Niveau ${copilotSeatHeat}) 🟢` : "Désactivé 🔴"}`);
      }

      const frontDefrost = status.frontDefrostStatus;
      if (frontDefrost !== undefined && frontDefrost !== null) {
        console.log(`🌬️  Dégivrage Avant      : ${frontDefrost === 1 ? "Actif 🟢" : "Inactif 🔴"}`);
      }

      const rearDefrost = status.electricDefrostStatus;
      if (rearDefrost !== undefined && rearDefrost !== null) {
        console.log(`📻 Dégivrage Arrière    : ${rearDefrost === 1 ? "Actif 🟢" : "Inactif 🔴"}`);
      }
    } else {
      console.log("Aucune donnée de climatisation disponible.");
    }
    console.log("--------------------------------------------------");
  }

  /**
   * Affiche le statut de recharge intelligente.
   */
  public showChargingData(chargingData: VehicleChargingData): void {
    console.log("=== 🔌 DONNÉES RECHARGE (CHARGING) ===");
    console.log("--------------------------------------------------");
    
    const soc = chargingData.soc;
    if (soc !== undefined && soc !== null) {
      console.log(`🔋 Batterie (SoC)        : ${soc} %`);
    }

    const connectState = chargingData.connectState;
    if (connectState !== undefined && connectState !== null) {
      console.log(`🔌 Prise Connectée      : ${connectState === 1 ? "Branchée 🟢" : "Débranchée 🔴"}`);
    }

    const chargingState = chargingData.chargingState;
    if (chargingState !== undefined && chargingState !== null) {
      const chargeLabel = chargingState === 15 ? "Inactif (Pas de charge) 🔘" : `En cours / Actif (Code ${chargingState}) ⚡`;
      console.log(`⚡ Statut de Charge      : ${chargeLabel}`);
    }

    const fullH = chargingData.fullHour;
    const fullM = chargingData.fullMinute;
    if (fullH !== undefined && fullH !== null && fullM !== undefined && fullM !== null) {
      if (fullH >= 0 || fullM >= 0) {
        console.log(`⏰ Temps restant estimé  : ${fullH} h ${fullM} min`);
      } else {
        console.log(`⏰ Temps restant estimé  : N/A (Ne charge pas)`);
      }
    }

    if (chargingData.smartChargeDto) {
      const sc = chargingData.smartChargeDto;
      const statusLabel = sc.status === "1" ? "Activée 🟢" : "Désactivée 🔴";
      console.log(`📅 Charge Planifiée      : ${statusLabel}`);
      if (sc.status === "1") {
        console.log(`   ├─ Début planifié    : ${sc.startChargeTime ?? "N/A"}`);
        console.log(`   └─ Fin planifiée      : ${sc.endChargeTime ?? "N/A"}`);
      }
    }

    if (chargingData.smartJourneyDto) {
      const sj = chargingData.smartJourneyDto;
      const statusLabel = sj.status === "1" ? "Activée 🟢" : "Désactivée 🔴";
      console.log(`🚗 Départ Planifié       : ${statusLabel}`);
      if (sj.status === "1") {
        console.log(`   └─ Heure de départ    : ${sj.useVehicleTime ?? "N/A"}`);
      }
    }

    if (chargingData.updateTime) {
      const date = new Date(chargingData.updateTime);
      console.log(`⏰ Mise à jour données   : ${date.toLocaleString()}`);
    }
    console.log("--------------------------------------------------");
  }

  /**
   * Affiche les données de consommation d'énergie.
   */
  public showEnergyData(energyData: VehicleEnergyData): void {
    console.log("=== ⚡ DONNÉES CONSOMMATION ÉNERGIE (ENERGY) ===");
    console.log("--------------------------------------------------");

    const cumulative = energyData.cumulativeEnergyConsumption;
    if (cumulative) {
      console.log("📈 CONSOMMATION CUMULÉE GLOBALE :");
      if (cumulative.totalMileage) {
        console.log(`   ├─ Distance de calcul : ${cumulative.totalMileage} ${cumulative.mileageUnit ?? "km"}`);
      }
      if (cumulative.avgEvConsumption && cumulative.avgEvConsumption !== "--") {
        console.log(`   ├─ Moyenne Électrique : ${cumulative.avgEvConsumption} kWh/100km`);
      }
      if (cumulative.avgOilConsumption && cumulative.avgOilConsumption !== "--") {
        console.log(`   └─ Moyenne Essence    : ${cumulative.avgOilConsumption} L/100km`);
      }
    }

    const nearest = energyData.nearestEnergyConsumption;
    if (nearest) {
      console.log("\n🛣️  DERNIER TRAJET / COURT TERME :");
      if (nearest.evConsumption && nearest.evConsumption !== "--") {
        console.log(`   ├─ Énergie Consommée  : ${nearest.evConsumption} ${nearest.evValueUnit ?? "kWh"}`);
      }
      if (nearest.avgEvConsumption && nearest.avgEvConsumption !== "--") {
        console.log(`   ├─ Moyenne Électrique : ${nearest.avgEvConsumption} ${nearest.evUnit ?? "kWh/100km"}`);
      }
      if (nearest.avgOilConsumption && nearest.avgOilConsumption !== "--") {
        console.log(`   └─ Moyenne Essence    : ${nearest.avgOilConsumption} L/100km`);
      }
    }

    const selfGraph = energyData.selfGraph;
    if (selfGraph && selfGraph.energyConsumption && selfGraph.energyConsumption.length > 0) {
      console.log("\n📊 HISTORIQUE DE CONSOMMATION RÉCENTE :");
      const values = selfGraph.energyConsumption.join(" | ");
      console.log(`   └─ Trajets récents    : ${values} (${selfGraph.energyConsumptionUnit ?? "kWh/100km"})`);
    }

    if (energyData.time) {
      const date = new Date(energyData.time * 1000);
      console.log(`\n⏰ Mise à jour données   : ${date.toLocaleString()}`);
    }
    console.log("--------------------------------------------------");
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
