import { BydClient } from "../client";

/**
 * Récupère la liste de tous les véhicules enregistrés sur le compte.
 */
export async function getVehicles(client: BydClient): Promise<any[]> {
  const inner = client.buildInnerBase();
  return client.postTokenJson("/app/account/getAllListByUserId", inner);
}
