import { BydClient } from "./client";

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

/**
 * [COMMANDE DE FERMETURE DU VÉHICULE]
 * Cette commande envoie la requête vers l'API Cloud de BYD pour verrouiller / fermer le véhicule.
 */
export async function lockVehicle(
  client: BydClient,
  vin: string,
  controlPin: string
): Promise<any> {
  const innerPayload = {
    ...client.buildInnerBase(vin),
    command: "lock",
    commandPwd: controlPin, // PIN de contrôle requis par l'API BYD
  };

  return client.postTokenJson("/control/door/changeDoorStatus", innerPayload);
}

