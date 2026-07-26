import { VehicleRealtimeData } from "../../interfaces/telemetry";

/**
 * Formate et affiche dans la console les données de temps réel du véhicule.
 */
export function formatRealtimeData(realtimeData: VehicleRealtimeData): void {
  console.log("\n==================================================");
  console.log("=== 📊 DONNÉES TEMPS RÉEL (REALTIME) ===");
  console.log("==================================================");

  // --- SECTION 1 : ÉTAT GÉNÉRAL ET ALIMENTATION ---
  console.log("\n🌐 1. ÉTAT GÉNÉRAL ET ALIMENTATION :");
  const onlineState = realtimeData.onlineState;
  const onlineLabel = onlineState === 1 ? "En ligne 🟢" : onlineState === 2 ? "Hors ligne 🔴" : "Inconnu 🟡";
  console.log(`   ├─ Statut connexion   : ${onlineLabel}`);

  const powerGear = realtimeData.powerGear;
  const vehicleState = realtimeData.vehicleState;

  if (powerGear !== undefined && powerGear !== null) {
    const stateLabel = powerGear === 3 ? "Allumé/Démarré (ON) ⚡" : powerGear === 1 ? "Éteint (OFF) 💤" : `Inconnu (${powerGear}) 🟡`;
    console.log(`   ├─ État d'alimentation : ${stateLabel}`);
  } else if (vehicleState !== undefined && vehicleState !== null) {
    const stateLabel = vehicleState === 2 ? "Démarré/Sous tension (ON) ⚡" : vehicleState === 0 ? "Éteint (OFF) 💤" : "Inconnu 🟡";
    console.log(`   ├─ État d'alimentation : ${stateLabel}`);
  }

  if (vehicleState !== undefined && vehicleState !== null) {
    const sysLabel = vehicleState === 2 ? "Sous tension 🟢" : vehicleState === 0 ? "Hors tension ⚪" : "Inconnu 🟡";
    console.log(`   ├─ État système (T-Box): ${sysLabel}`);
  }

  const okLight = realtimeData.okLight;
  if (okLight !== undefined && okLight !== null) {
    console.log(`   ├─ Témoin READY (OK)  : ${okLight === 1 ? "Allumé (Prêt à rouler) 🟢" : "Éteint ⚪"}`);
  }

  const engineStatus = realtimeData.engineStatus;
  if (engineStatus !== undefined && engineStatus !== null && (realtimeData.energyType !== "0" || engineStatus > 0)) {
    console.log(`   ├─ Moteur thermique   : ${engineStatus === 1 ? "Démarré 🔥" : "Éteint 💤"}`);
  }

  const pwr = realtimeData.pwr;
  if (pwr !== undefined && pwr !== null) {
    const pwrLabel = pwr === 2 ? "Contact mis (ON) 🟢" : pwr === 0 ? "Éteint (OFF) 💤" : pwr === 1 ? "Accessoires (ACC) 🟡" : `Inconnu (${pwr}) 🟡`;
    console.log(`   ├─ Statut alimentation: ${pwrLabel}`);
  }

  const powerSystem = realtimeData.powerSystem;
  if (powerSystem !== undefined && powerSystem !== null && powerSystem > 0) {
    console.log(`   ├─ Système HT         : Anomalie détectée (Code ${powerSystem}) ⚠️`);
  }

  if (realtimeData.time) {
    const date = new Date(realtimeData.time * 1000);
    const tz = realtimeData.vehicleTimeZone ? ` (${realtimeData.vehicleTimeZone})` : "";
    console.log(`   └─ Heure de relevé    : ${date.toLocaleString()}${tz}`);
  } else {
    console.log(`   └─ Heure de relevé    : Non disponible`);
  }

  // --- SECTION 2 : BATTERIE HAUTE TENSION ET CHARGE ---
  console.log("\n🔋 2. BATTERIE HAUTE TENSION & CHARGE :");
  const batteryPercent = realtimeData.elecPercent ?? realtimeData.powerBattery;
  if (batteryPercent !== undefined && batteryPercent !== null) {
    console.log(`   ├─ Niveau de batterie : ${batteryPercent} %`);
  }

  const batConn = realtimeData.powerBatteryConnection;
  if (batConn !== undefined && batConn !== null) {
    console.log(`   ├─ Connexion batt. HT : ${batConn === -1 ? "Obsolète / Endormi 💤" : "Connecté ✅"}`);
  }

  const chargeState = realtimeData.chargeState;
  if (chargeState !== undefined && chargeState !== null) {
    let csLabel = "Inconnu 🟡";
    if (chargeState === 0) csLabel = "Débranché 🔴";
    else if (chargeState === 1) csLabel = "En cours de charge ⚡";
    else if (chargeState === 15) csLabel = "Branché / Connecté 🟢";
    console.log(`   ├─ État de charge     : ${csLabel}`);
  }

  const batteryHeat = realtimeData.batteryHeatState;
  if (batteryHeat !== undefined && batteryHeat !== null && batteryHeat > 0) {
    console.log(`   ├─ Chauffage batterie : Actif 🔥`);
  }

  const chargeHeat = realtimeData.chargeHeatState;
  if (chargeHeat !== undefined && chargeHeat !== null && chargeHeat > 0) {
    console.log(`   ├─ Chauffage en charge: Actif 🔥`);
  }

  const rate = realtimeData.rate;
  if (rate !== undefined && rate !== null && rate !== -999) {
    console.log(`   ├─ Taux/Puiss. charge : ${rate} kW`);
  }

  const fullH = realtimeData.fullHour ?? realtimeData.remainingHours;
  const fullM = realtimeData.fullMinute ?? realtimeData.remainingMinutes;
  if (fullH !== undefined && fullH !== null && fullM !== undefined && fullM !== null) {
    if (fullH >= 0 || fullM >= 0) {
      console.log(`   ├─ Temps restant      : ${fullH} h ${fullM} min`);
    }
  }

  if (realtimeData.lessOneMin) {
    console.log(`   ├─ Fin de charge      : Moins d'une minute restante ⌛`);
  }

  const bookingState = realtimeData.bookingChargeState;
  if (bookingState !== undefined && bookingState !== null && bookingState > 0) {
    const bh = realtimeData.bookingChargingHour ?? 0;
    const bm = realtimeData.bookingChargingMinute ?? 0;
    console.log(`   └─ Charge planifiée   : Activée (Début à ${String(bh).padStart(2, '0')}:${String(bm).padStart(2, '0')}) 📅`);
  } else {
    console.log(`   └─ Charge planifiée   : Désactivée ⚪`);
  }

  // --- SECTION 3 : AUTONOMIE ET CONSOMMATION ---
  console.log("\n%" + " " + "3. AUTONOMIE & CONSOMMATION :"); // Hack formatage
  const range = realtimeData.evEndurance;
  const enduranceUnit = realtimeData.enduranceMileageV2Unit ?? "km";
  if (range !== undefined && range !== null && range !== -1) {
    console.log(`   ├─ Autonomie élec.    : ${range} ${enduranceUnit}`);
  }

  const oilEndurance = realtimeData.oilEndurance;
  if (oilEndurance !== undefined && oilEndurance !== null && oilEndurance !== -1) {
    console.log(`   ├─ Autonomie essence  : ${oilEndurance} km`);
  }

  const oilPct = realtimeData.oilPercent;
  if (oilPct !== undefined && oilPct !== null && oilPct > 0) {
    const totalOil = realtimeData.totalOil !== undefined ? ` (~${realtimeData.totalOil} L)` : "";
    console.log(`   ├─ Réservoir essence  : ${oilPct} %${totalOil}`);
  }

  const odometer = realtimeData.totalMileage ?? realtimeData.totalMileageV2;
  const mileageUnit = realtimeData.totalMileageV2Unit ?? "km";
  if (odometer !== undefined && odometer !== null) {
    console.log(`   ├─ Kilométrage total  : ${odometer} ${mileageUnit}`);
  }

  const instCons = realtimeData.energyConsumption;
  if (instCons !== undefined && instCons !== null && instCons !== "--") {
    console.log(`   ├─ Consommation inst. : ${instCons}`);
  }

  const avgCons = realtimeData.totalConsumptionEn ?? realtimeData.totalConsumption;
  if (avgCons !== undefined && avgCons !== null && avgCons !== "--" && !avgCons.startsWith("--")) {
    console.log(`   ├─ Consommation moy.  : ${avgCons}`);
  }

  const gl = realtimeData.gl;
  if (gl !== undefined && gl !== null) {
    const glkW = (gl / 1000).toFixed(2);
    console.log(`   └─ Puiss. batterie HT : ${gl} W (${glkW} kW)`);
  } else {
    console.log(`   └─ Puiss. batterie HT : Non disponible`);
  }

  // --- SECTION 4 : PORTES, FENÊTRES ET SERRURES ---
  console.log("\n🚗 4. PORTES, FENÊTRES & SERRURES :");
  const formatDoor = (door: number | undefined, lock: number | undefined) => {
    const doorStr = door === 1 ? "Ouverte 🔴" : door === 0 ? "Fermée 🟢" : "Inconnu 🟡";
    const lockStr = lock === 2 ? "Verrouillée 🔒" : lock === 1 ? "Déverrouillée 🔓" : "Inconnu 🟡";
    return `${doorStr} / ${lockStr}`;
  };

  console.log(`   ├─ Porte AV Gauche    : ${formatDoor(realtimeData.leftFrontDoor, realtimeData.leftFrontDoorLock)}`);
  console.log(`   ├─ Porte AV Droite    : ${formatDoor(realtimeData.rightFrontDoor, realtimeData.rightFrontDoorLock)}`);
  console.log(`   ├─ Porte AR Gauche    : ${formatDoor(realtimeData.leftRearDoor, realtimeData.leftRearDoorLock)}`);
  console.log(`   ├─ Porte AR Droite    : ${formatDoor(realtimeData.rightRearDoor, realtimeData.rightRearDoorLock)}`);
  
  if (realtimeData.slidingDoor !== undefined && realtimeData.slidingDoor !== -1) {
    console.log(`   ├─ Porte lat. couliss.: ${formatDoor(realtimeData.slidingDoor, realtimeData.slidingDoorLock)}`);
  }

  const capot = realtimeData.forehold;
  if (capot !== undefined && capot !== null) {
    console.log(`   ├─ Capot avant        : ${capot === 1 ? "Ouvert 🔴" : capot === 0 ? "Fermé 🟢" : "Inconnu 🟡"}`);
  }

  const coffre = realtimeData.trunkLid;
  if (coffre !== undefined && coffre !== null) {
    console.log(`   ├─ Coffre / Hayon     : ${coffre === 1 ? "Ouvert 🔴" : coffre === 0 ? "Fermé 🟢" : "Inconnu 🟡"}`);
  }

  const formatWindow = (win: number | undefined, pct: number | undefined) => {
    if (win === undefined) return "Inconnu 🟡";
    const winStr = win === 1 ? "Fermée 🟢" : win === 2 ? "Ouverte 🟡" : "Inconnu 🟡";
    const pctStr = pct !== undefined ? ` (Ouverture: ${pct} %)` : "";
    return `${winStr}${pctStr}`;
  };

  console.log(`   ├─ Vitre AV Gauche    : ${formatWindow(realtimeData.leftFrontWindow, realtimeData.leftFrontWindowPct)}`);
  console.log(`   ├─ Vitre AV Droite    : ${formatWindow(realtimeData.rightFrontWindow, realtimeData.rightFrontWindowPct)}`);
  console.log(`   ├─ Vitre AR Gauche    : ${formatWindow(realtimeData.leftRearWindow, realtimeData.leftRearWindowPct)}`);
  console.log(`   ├─ Vitre AR Droite    : ${formatWindow(realtimeData.rightRearWindow, realtimeData.rightRearWindowPct)}`);

  const skylight = realtimeData.skylight;
  if (skylight !== undefined && skylight !== null && skylight !== 0) {
    console.log(`   └─ Toit ouvrant/Velum : ${skylight === 1 ? "Fermé 🟢" : skylight === 2 ? "Ouvert 🟡" : "Inconnu 🟡"}`);
  } else {
    console.log(`   └─ Toit ouvrant/Velum : Non équipé / Fermé 🟢`);
  }

  // --- SECTION 5 : CLIMATISATION ET CONFORT DES SIÈGES ---
  console.log("\n❄️  5. CLIMATISATION & CONFORT DES SIÈGES :");
  const airRun = realtimeData.airRunState;
  if (airRun !== undefined && airRun !== null) {
    const airLabel = airRun === 1 ? "Air extérieur (EXTERNAL) 🍃" : airRun === 2 ? "Recirculation (INTERNAL) 🔄" : "Éteint/Indisponible ⚪";
    console.log(`   ├─ Recirculation d'air: ${airLabel}`);
  }

  const tempIn = realtimeData.tempInCar;
  if (tempIn !== undefined && tempIn !== null && tempIn !== -129) {
    console.log(`   ├─ Température Int.   : ${tempIn} °C`);
  } else {
    console.log(`   ├─ Température Int.   : Éteinte/Indisponible (capteur OFF)`);
  }

  const mainTemp = realtimeData.mainSettingTempNew ?? realtimeData.mainSettingTemp;
  if (mainTemp !== undefined && mainTemp !== null && mainTemp !== 0) {
    console.log(`   ├─ Consigne Température: ${mainTemp} °C`);
  }

  // Volant chauffant (steeringWheelHeatState) : -1 = ON, 1 = OFF, 0 = Non installé
  const steeringWheel = realtimeData.steeringWheelHeatState;
  if (steeringWheel !== undefined && steeringWheel !== null && steeringWheel !== 0) {
    console.log(`   ├─ Volant Chauffant   : ${steeringWheel === -1 ? "Allumé 🔥" : "Éteint ❄️"}`);
  }

  // Chauffages/ventilations des sièges : 1 = OFF, 2 = Faible, 3 = Fort, 0 = Non installé, -1 = Inconnu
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
    formatSeat(realtimeData.mainSeatHeatState, realtimeData.mainSeatVentilationState, "Conducteur"),
    formatSeat(realtimeData.copilotSeatHeatState, realtimeData.copilotSeatVentilationState, "Passager"),
    formatSeat(realtimeData.lrSeatHeatState, realtimeData.lrSeatVentilationState, "AR Gauche"),
    formatSeat(realtimeData.rrSeatHeatState, realtimeData.rrSeatVentilationState, "AR Droit"),
    formatSeat(realtimeData.lrThirdHeatState, realtimeData.lrThirdVentilationState, "3e rang. G"),
    formatSeat(realtimeData.rrThirdHeatState, realtimeData.rrThirdVentilationState, "3e rang. D"),
  ].filter(s => s !== null);

  if (seatsInfo.length > 0) {
    seatsInfo.forEach(seatLine => console.log(seatLine));
  }
  console.log(`   └─ Confort des sièges : Vérifié`);

  // --- SECTION 6 : PNEUS (TPMS) ---
  console.log("\n🚗 6. PRESSION DES PNEUS (TPMS) :");
  let unitLabel = "kPa";
  const u = realtimeData.tirePressUnit;
  if (u === 1) unitLabel = "bar";
  else if (u === 2) unitLabel = "psi";
  else if (u === 3) unitLabel = "kPa";

  const printTire = (label: string, press: number | undefined, status: number | undefined) => {
    if (press === undefined) return;
    let pressStr = `${press} ${unitLabel}`;
    if (u === 3) {
      pressStr += ` (~${(press / 100).toFixed(2)} bar)`;
    }
    const statusStr = status === 0 ? "OK 🟢" : status !== undefined && status > 0 ? "Anomalie ⚠️" : "Inconnu 🟡";
    console.log(`   ├─ ${label.padEnd(18)} : ${pressStr} (${statusStr})`);
  };

  printTire("Avant Gauche", realtimeData.leftFrontTirepressure, realtimeData.leftFrontTireStatus);
  printTire("Avant Droit", realtimeData.rightFrontTirepressure, realtimeData.rightFrontTireStatus);
  printTire("Arrière Gauche", realtimeData.leftRearTirepressure, realtimeData.leftRearTireStatus);
  printTire("Arrière Droit", realtimeData.rightRearTirepressure, realtimeData.rightRearTireStatus);

  const rapidLeak = realtimeData.rapidTireLeak;
  if (rapidLeak !== undefined && rapidLeak !== null && rapidLeak > 0) {
    console.log(`   ├─ Fuite rapide       : Détectée ⚠️`);
  }

  const tpmsSystem = realtimeData.tirepressureSystem;
  if (tpmsSystem !== undefined) {
    console.log(`   └─ Statut TPMS global : ${tpmsSystem === 0 ? "Normal ✅" : "Alerte active ⚠️"}`);
  }

  // --- SECTION 7 : SÉCURITÉ, AIDES ET CHÂSSIS ---
  console.log("\n🛡️  7. SÉCURITÉ, AIDES & CHÂSSIS :");
  const speed = realtimeData.speed;
  if (speed !== undefined && speed !== null) {
    console.log(`   ├─ Vitesse actuelle   : ${speed} km/h`);
  }

  const gear = realtimeData.powerGear;
  if (gear !== undefined && gear !== null) {
    console.log(`   ├─ Transmission (Gear): ${gear === 3 ? "Allumé (ON) ⚙️" : gear === 1 ? "Éteint (OFF) 💤" : `Inconnu (${gear}) 🟡`}`);
  }

  const epb = realtimeData.epb;
  if (epb !== undefined && epb !== null) {
    console.log(`   ├─ Frein de parking   : ${epb === 1 ? "Serré 🔴" : epb === 0 ? "Desserré 🟢" : "Inconnu/Stale 🟡"}`);
  }

  const checkAlert = (val: number | undefined, name: string) => {
    if (val !== undefined && val !== null && val > 0) {
      console.log(`   ├─ Alerte ${name.padEnd(12)} : Anomalie détectée (Code ${val}) ⚠️`);
    }
  };

  checkAlert(realtimeData.brakingSystem, "Freinage");
  checkAlert(realtimeData.steeringSystem ?? realtimeData.eps, "Direction");
  checkAlert(realtimeData.esp, "ESC/ESP");
  checkAlert(realtimeData.abs ?? realtimeData.absWarning, "ABS");
  checkAlert(realtimeData.srs, "Airbags");
  checkAlert(realtimeData.svs, "Maintenance");

  const sentry = realtimeData.sentryStatus;
  if (sentry !== undefined && sentry !== null) {
    console.log(`   ├─ Mode Sentinelle    : ${sentry === 2 ? "Activé 🟢" : "Désactivé ⚪"}`);
  }

  const repair = realtimeData.repairModeSwitch;
  if (repair !== undefined && repair !== null) {
    console.log(`   ├─ Mode Réparation    : ${repair === "1" ? "Activé 🔴" : "Désactivé ⚪"}`);
  }

  const upgrade = realtimeData.upgradeStatus;
  if (upgrade !== undefined && upgrade !== null && upgrade > 0) {
    console.log(`   ├─ Mise à jour OTA    : Problème/En cours (Code ${upgrade}) ⚠️`);
  }

  console.log("   └─ Systèmes de sécurité: Vérifiés");
  console.log("\n==================================================");
}
