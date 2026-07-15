import { BydClient } from "../client";

/**
 * Récupère l'état actuel de la climatisation (HVAC).
 */
export async function getVehicleHvac(client: BydClient, vin: string): Promise<any> {
  const inner = client.buildInnerBase(vin);
  return client.postTokenJson("/control/getStatusNow", inner);
}
