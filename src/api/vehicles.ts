import { BydClient } from "./client";
import { BydVehicle } from "../interfaces/vehicle";

/**
 * Récupère la liste de tous les véhicules enregistrés sur le compte.
 */
export async function getVehicles(client: BydClient): Promise<BydVehicle[]> {
  const inner = client.buildInnerBase();
  return client.postTokenJson("/app/account/getAllListByUserId", inner);
}
