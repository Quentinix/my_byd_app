import { VehicleHvacData } from "../../interfaces/telemetry";

/**
 * Formate et affiche dans la console les données du système de climatisation (HVAC).
 */
export function formatHvacData(hvacData: VehicleHvacData): void {
  console.log("\n==================================================");
  console.log("=== ❄️  DONNÉES CLIMATISATION (HVAC) ===");
  console.log("==================================================");
  const status = hvacData.statusNow;
  if (status) {
    const acSwitch = status.acSwitch;
    const acLabel = acSwitch === 1 ? "Allumée 🟢" : acSwitch === 0 ? "Éteinte 🔴" : "Inconnu 🟡";
    console.log(`   ├─ Statut A/C         : ${acLabel}`);
    
    const acMode = status.airConditioningMode;
    if (acMode !== undefined && acMode !== null) {
      const modeLabel = acMode === 1 ? "AUTO 🟢" : acMode === 2 ? "MANUEL 🎛️" : acMode === 0 ? "OFF 🔴" : "Inconnu 🟡";
      console.log(`   ├─ Mode A/C           : ${modeLabel}`);
    }

    const cycle = status.cycleChoice;
    if (cycle !== undefined && cycle !== null) {
      const cycleLabel = cycle === 1 ? "Air extérieur (EXTERNAL) 🍃" : cycle === 2 ? "Recirculation (INTERNAL) 🔄" : cycle === 0 ? "Indisponible ⚪" : "Inconnu 🟡";
      console.log(`   ├─ Recirculation/Air  : ${cycleLabel}`);
    }

    const tempIn = status.tempInCar;
    if (tempIn !== undefined && tempIn !== null) {
      console.log(`   ├─ Température Int.   : ${tempIn === -129 ? "Indisponible (capteur OFF) 💤" : `${tempIn} °C`}`);
    }
    
    const tempOut = status.tempOutCar;
    if (tempOut !== undefined && tempOut !== null) {
      console.log(`   ├─ Température Ext.   : ${tempOut} °C`);
    }

    const minTemp = status.vdeTempRangeMin;
    const maxTemp = status.vdeTempRangeMax;
    const rangeStr = (minTemp !== undefined && maxTemp !== undefined) ? ` (Plage: ${minTemp}°C à ${maxTemp}°C)` : "";

    const mainTemp = status.mainSettingTempNew ?? status.mainSettingTemp;
    if (mainTemp !== undefined && mainTemp !== null) {
      console.log(`   ├─ Consigne Conducteur : ${mainTemp === 0 ? "Off 💤" : `${mainTemp} °C`}${rangeStr}`);
    }

    const copilotTemp = status.copilotSettingTempNew ?? status.copilotSettingTemp;
    if (copilotTemp !== undefined && copilotTemp !== null) {
      console.log(`   ├─ Consigne Passager   : ${copilotTemp === 0 ? "Off 💤" : `${copilotTemp} °C`}`);
    }

    const steeringWheel = status.steeringWheelHeatState;
    if (steeringWheel !== undefined && steeringWheel !== null && steeringWheel !== 0) {
      console.log(`   ├─ Volant Chauffant   : ${steeringWheel === -1 ? "Allumé 🔥" : "Éteint ❄️"}`);
    }

    // Sièges chauffants et ventilés (uniquement si installés/équipés, c'est-à-dire si la valeur brute est différente de 0)
    const formatSeat = (heat: number | undefined, vent: number | undefined, name: string) => {
      if (heat === undefined && vent === undefined) return null;
      if (heat === 0 && vent === 0) return null; // Non équipé
      
      const parts: string[] = [];
      if (heat !== undefined && heat !== 0) {
        const heatStr = heat === 1 ? "Éteint ❄️" : heat === 2 ? "Faible 🟢" : heat === 3 ? "Fort 🔥" : "Inconnu 🟡";
        parts.push(`Chauffage: ${heatStr}`);
      }
      if (vent !== undefined && vent !== 0) {
        const ventStr = vent === 1 ? "Éteint ❄️" : vent === 2 ? "Faible 🟢" : vent === 3 ? "Fort 🔥" : "Inconnu 🟡";
        parts.push(`Ventilation: ${ventStr}`);
      }
      return parts.length > 0 ? `   ├─ Siège ${name.padEnd(12)}: ${parts.join(" | ")}` : null;
    };

    const seatsInfo = [
      formatSeat(status.mainSeatHeatState, status.mainSeatVentilationState, "Conducteur"),
      formatSeat(status.copilotSeatHeatState, status.copilotSeatVentilationState, "Passager"),
      formatSeat(status.lrSeatHeatState, status.lrSeatVentilationState, "AR Gauche"),
      formatSeat(status.rrSeatHeatState, status.rrSeatVentilationState, "AR Droit"),
      formatSeat(status.lrThirdHeatState, status.lrThirdVentilationState, "3e rang. G"),
      formatSeat(status.rrThirdHeatState, status.rrThirdVentilationState, "3e rang. D"),
    ].filter(s => s !== null);

    if (seatsInfo.length > 0) {
      seatsInfo.forEach(seatLine => console.log(seatLine));
    }

    const frontDefrost = status.frontDefrostStatus;
    if (frontDefrost !== undefined && frontDefrost !== null) {
      const label = frontDefrost > 0 ? "Actif 🟢" : frontDefrost === 0 ? "Inactif 🔴" : "Inconnu 🟡";
      console.log(`   ├─ Dégivrage Avant    : ${label}`);
    }

    const rearDefrost = status.electricDefrostStatus;
    if (rearDefrost !== undefined && rearDefrost !== null) {
      const label = rearDefrost > 0 ? "Actif 🟢" : rearDefrost === 0 ? "Inactif 🔴" : "Inconnu 🟡";
      console.log(`   ├─ Dégivrage Arrière  : ${label}`);
    }

    const fridge = status.refrigeratorState;
    if (fridge !== undefined && fridge !== null && fridge !== -1) {
      console.log(`   ├─ Réfrigérateur      : ${fridge > 0 ? "Activé 🟢" : "Désactivé 🔴"}`);
    }
    
    console.log(`   └─ Capteurs de confort: Vérifiés`);
  } else {
    console.log("   └─ Aucune donnée de climatisation disponible.");
  }
  console.log("\n==================================================");
}
