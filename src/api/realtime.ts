import { BydClient } from "./client";
import { VehicleRealtimeData } from "../interfaces/telemetry";

/**
 * Détermine si le payload brut contient des données réelles et utilisables.
 */
function isReadyRaw(vehicleInfo: Partial<VehicleRealtimeData>): boolean {
  if (!vehicleInfo || typeof vehicleInfo !== "object") {
    return false;
  }
  // Si hors ligne (2 = Hors ligne dans VEHICLE_DATA.md)
  if (vehicleInfo.onlineState === 2) {
    return false;
  }
  // Si au moins un pneu a une pression positive
  const tireFields = [
    "leftFrontTirepressure",
    "rightFrontTirepressure",
    "leftRearTirepressure",
    "rightRearTirepressure",
  ];
  if (tireFields.some((f) => parseFloat(vehicleInfo[f] || "0") > 0)) {
    return true;
  }
  // Si horodatage valide supérieur à 0
  if (vehicleInfo.time && Number(vehicleInfo.time) > 0) {
    return true;
  }
  return false;
}

/**
 * Interroge l'état en temps réel du véhicule pour récupérer le niveau de batterie (SoC).
 * Réalise le trigger puis interroge via polling le résultat jusqu'à ce que les données soient prêtes.
 */
export async function getVehicleRealtime(
  client: BydClient,
  vin: string,
  options?: { pollAttempts?: number; pollIntervalMs?: number }
): Promise<VehicleRealtimeData> {
  const pollAttempts = options?.pollAttempts ?? 10;
  const pollIntervalMs = options?.pollIntervalMs ?? 2000;

  // Phase 1 : Déclenchement de la requête en temps réel (Trigger)
  const triggerInner = {
    ...client.buildInnerBase(vin),
    energyType: "1", // 1 = EV par défaut
    tboxVersion: client.config.tbox_version,
  };

  const triggerRes = await client.postTokenJson(
    "/vehicleInfo/vehicle/vehicleRealTimeRequest",
    triggerInner
  );

  if (isReadyRaw(triggerRes)) {
    return triggerRes;
  }

  const requestSerial = triggerRes.requestSerial;
  if (!requestSerial) {
    return triggerRes;
  }

  // Phase 2 : Polling HTTP
  for (let attempt = 1; attempt <= pollAttempts; attempt++) {
    // Pause
    await new Promise((resolve) => setTimeout(resolve, pollIntervalMs));

    try {
      const pollInner = {
        ...client.buildInnerBase(vin, requestSerial),
        energyType: "1",
        tboxVersion: client.config.tbox_version,
      };

      const pollRes = await client.postTokenJson(
        "/vehicleInfo/vehicle/vehicleRealTimeResult",
        pollInner
      );

      if (isReadyRaw(pollRes)) {
        return pollRes;
      }
    } catch (e: any) {
      // En cas d'erreur de polling, on continue
    }
  }

  throw new Error(`Impossible d'obtenir des données en temps réel fraîches après ${pollAttempts} tentatives.`);
}
