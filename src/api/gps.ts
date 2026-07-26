import { BydClient } from "./client";
import { VehicleGpsData } from "../interfaces/telemetry";

/**
 * Vérifie si le payload brut contient des données GPS valides (prêtes).
 */
function isGpsReady(gpsInfo: any): boolean {
  if (!gpsInfo || typeof gpsInfo !== "object") {
    return false;
  }
  const keys = Object.keys(gpsInfo);
  if (keys.length === 0) {
    return false;
  }
  if (keys.length === 1 && keys[0] === "requestSerial") {
    return false;
  }
  return true;
}

/**
 * Interroge la localisation GPS du véhicule.
 * Réalise le trigger puis interroge via polling le résultat jusqu'à ce que les données soient prêtes.
 */
export async function getVehicleGps(
  client: BydClient,
  vin: string,
  options?: { pollAttempts?: number; pollIntervalMs?: number }
): Promise<VehicleGpsData> {
  const pollAttempts = options?.pollAttempts ?? 10;
  const pollIntervalMs = options?.pollIntervalMs ?? 2000;

  // Phase 1 : Trigger du GPS
  const triggerInner = client.buildInnerBase(vin);
  const triggerRes = await client.postTokenJson(
    "/control/getGpsInfo",
    triggerInner
  );

  if (isGpsReady(triggerRes)) {
    return triggerRes;
  }

  const requestSerial = triggerRes.requestSerial;
  if (!requestSerial) {
    return triggerRes;
  }

  // Phase 2 : Polling HTTP
  for (let attempt = 1; attempt <= pollAttempts; attempt++) {
    await new Promise((resolve) => setTimeout(resolve, pollIntervalMs));

    try {
      const pollInner = client.buildInnerBase(vin, requestSerial);
      const pollRes = await client.postTokenJson(
        "/control/getGpsInfoResult",
        pollInner
      );

      if (isGpsReady(pollRes)) {
        return pollRes;
      }
    } catch (e: any) {
      // Ignorer les erreurs temporaires lors du polling
    }
  }

  throw new Error(`Impossible d'obtenir des données GPS fraîches après ${pollAttempts} tentatives.`);
}
