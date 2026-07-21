import { BydClient } from "../client";

/**
 * [VÉRIFICATION D'ACCÈS AUX COMMANDES]
 * Effectue l'appel réseau réel pour vérifier l'autorisation de commande sur le Cloud BYD.
 */
export async function verifyCommandAccess(client: BydClient, vin: string): Promise<any> {
  const inner = client.buildInnerBase(vin);
  return client.postTokenJson("/control/verifyCommandAccess", inner);
}

/**
 * [COMMANDE DE REMONTÉE DES VITRES]
 * Cette commande envoie la requête réelle vers l'API Cloud de BYD pour remonter toutes les vitres.
 */
export async function closeWindows(
  client: BydClient,
  vin: string,
  controlPin: string
): Promise<any> {
  const innerPayload = {
    ...client.buildInnerBase(vin),
    command: "close_windows",
    commandPwd: controlPin, // PIN de contrôle requis par l'API BYD
  };

  return client.postTokenJson("/control/window/changeWindowStatus", innerPayload);
}
