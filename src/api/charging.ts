import { BydClient } from "../client";

/**
 * Récupère le statut de charge intelligente (Charging).
 */
export async function getVehicleCharging(client: BydClient, vin: string): Promise<any> {
  const inner = client.buildInnerBase(vin);
  return client.postTokenJson("/control/smartCharge/homePage", inner);
}
