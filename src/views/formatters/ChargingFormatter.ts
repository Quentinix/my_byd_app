import { VehicleChargingData } from "../../interfaces/telemetry";

/**
 * Formate et affiche dans la console les données du système de recharge du véhicule.
 */
export function formatChargingData(chargingData: VehicleChargingData): void {
  console.log("\n==================================================");
  console.log("=== 🔌 DONNÉES RECHARGE (CHARGING) ===");
  console.log("==================================================");
  
  const soc = chargingData.soc;
  if (soc !== undefined && soc !== null) {
    console.log(`   ├─ Niveau batterie SoC: ${soc} %`);
  }

  const connectState = chargingData.connectState;
  if (connectState !== undefined && connectState !== null) {
    console.log(`   ├─ Câble branché      : ${connectState === 1 ? "Branché 🟢" : "Débranché 🔴"}`);
  }

  const chargingState = chargingData.chargingState;
  if (chargingState !== undefined && chargingState !== null) {
    let chargeLabel = "";
    if (chargingState === 15) chargeLabel = "Inactif (Pas de charge) 🔘";
    else if (chargingState === 1) chargeLabel = "En cours de charge ⚡";
    else if (chargingState === 0) chargeLabel = "Non en cours de charge 🔘";
    else if (chargingState === -1) chargeLabel = "Inconnu 🟡";
    else chargeLabel = `Actif (Code ${chargingState}) ⚡`;
    console.log(`   ├─ Statut de charge   : ${chargeLabel}`);
  }

  const waitStatus = chargingData.waitStatus;
  if (waitStatus !== undefined && waitStatus !== null) {
    console.log(`   ├─ Statut d'attente   : ${waitStatus === 0 ? "Prêt (Pas d'attente active) ✅" : `Attente active (Code ${waitStatus}) ⌛`}`);
  }

  const fullH = chargingData.fullHour;
  const fullM = chargingData.fullMinute;
  if (fullH !== undefined && fullH !== null && fullM !== undefined && fullM !== null) {
    if (fullH >= 0 || fullM >= 0) {
      console.log(`   ├─ Temps restant estimé: ${fullH} h ${fullM} min`);
    } else {
      console.log(`   ├─ Temps restant estimé: N/A (Ne charge pas) 💤`);
    }
  }

  if (chargingData.smartChargeDto) {
    const sc = chargingData.smartChargeDto;
    const statusLabel = sc.status === "1" ? "Activée 🟢" : "Désactivée 🔴";
    console.log(`   ├─ Recharge programmée: ${statusLabel}`);
    if (sc.status === "1") {
      console.log(`   │  ├─ Heure de début  : ${sc.startChargeTime ?? "N/A"}`);
      console.log(`   │  ├─ Heure de fin    : ${sc.endChargeTime ?? "N/A"}`);
      console.log(`   │  └─ Type de charge  : ${sc.chargeWay === "e" ? "Horaires/Prix (économique)" : sc.chargeWay ?? "N/A"}`);
    }
  }

  if (chargingData.smartJourneyDto) {
    const sj = chargingData.smartJourneyDto;
    const statusLabel = sj.status === "1" ? "Activée 🟢" : "Désactivée 🔴";
    console.log(`   ├─ Départ programmé   : ${statusLabel}`);
    if (sj.status === "1") {
      console.log(`   │  └─ Heure de départ : ${sj.useVehicleTime ?? "N/A"}`);
    }
  }

  if (chargingData.updateTime) {
    const date = new Date(chargingData.updateTime);
    const tz = chargingData.vehicleTimeZone ? ` (${chargingData.vehicleTimeZone})` : "";
    console.log(`   └─ Mise à jour        : ${date.toLocaleString()}${tz}`);
  } else {
    console.log(`   └─ Mise à jour        : Non disponible`);
  }
  console.log("\n==================================================");
}
