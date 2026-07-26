import { BydClient } from "./client";
import { VehicleHvacData } from "../interfaces/telemetry";

/**
 * Récupère l'état actuel de la climatisation (HVAC).
 */
export async function getVehicleHvac(client: BydClient, vin: string): Promise<VehicleHvacData> {
  const inner = client.buildInnerBase(vin);
  return client.postTokenJson("/control/getStatusNow", inner);
}
