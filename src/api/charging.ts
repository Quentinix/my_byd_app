import { VehicleChargingData } from "../interfaces/telemetry";
import { BydClient } from "./client";

/**
 * Récupère le statut de charge intelligente (Charging).
 */
export async function getVehicleCharging(client: BydClient, vin: string): Promise<VehicleChargingData> {
  const inner = client.buildInnerBase(vin);
  return client.postTokenJson("/control/smartCharge/homePage", inner);
}
