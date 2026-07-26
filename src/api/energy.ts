import { VehicleEnergyData } from "../interfaces/telemetry";
import { BydClient } from "./client";

/**
 * Récupère les données de consommation d'énergie.
 * powerType : "0" (EV), "1" (ICE), ou "2" (Hybrid)
 */
export async function getVehicleEnergy(
  client: BydClient,
  vin: string,
  powerType: string = "0"
): Promise<VehicleEnergyData> {
  const inner = {
    ...client.buildInnerBase(vin),
    powerType,
    requestType: 0,
  };
  return client.postTokenJson("/vehicleInfo/vehicle/getEnergyConsumption", inner);
}
