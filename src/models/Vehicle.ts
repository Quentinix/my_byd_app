import { BydClient } from "../api/client";
import { VehicleChargingData, VehicleEnergyData, VehicleGpsData, VehicleHvacData, VehicleRealtimeData } from "../interfaces/telemetry";

export class Vehicle {
  public realtimeData?: VehicleRealtimeData;
  public gpsData?: VehicleGpsData;
  public hvacData?: VehicleHvacData;
  public chargingData?: VehicleChargingData;
  public energyData?: VehicleEnergyData;

  constructor(public readonly vin: string, private readonly client: BydClient) {}

  /**
   * Actualise les données en temps réel du véhicule.
   */
  public async refreshRealtime(options?: { pollAttempts?: number; pollIntervalMs?: number }): Promise<VehicleRealtimeData> {
    this.realtimeData = await this.client.getVehicleRealtime(this.vin, options);
    return this.realtimeData;
  }

  /**
   * Actualise la localisation GPS du véhicule.
   */
  public async refreshGps(options?: { pollAttempts?: number; pollIntervalMs?: number }): Promise<VehicleGpsData> {
    this.gpsData = await this.client.getVehicleGps(this.vin, options);
    return this.gpsData;
  }

  /**
   * Actualise l'état de la climatisation (HVAC).
   */
  public async refreshHvac(): Promise<VehicleHvacData> {
    this.hvacData = await this.client.getVehicleHvac(this.vin);
    return this.hvacData;
  }

  /**
   * Actualise le statut de recharge intelligente.
   */
  public async refreshCharging(): Promise<VehicleChargingData> {
    this.chargingData = await this.client.getVehicleCharging(this.vin);
    return this.chargingData;
  }

  /**
   * Actualise la consommation d'énergie du véhicule.
   */
  public async refreshEnergy(powerType: string = "0"): Promise<VehicleEnergyData> {
    this.energyData = await this.client.getVehicleEnergy(this.vin, powerType);
    return this.energyData;
  }

  /**
   * Envoie la commande pour fermer toutes les vitres.
   */
  public async closeWindows(controlPin: string): Promise<any> {
    // Exécution de la commande
    return this.client.closeWindows(this.vin, controlPin);
  }

  /**
   * Envoie la commande pour verrouiller / fermer le véhicule.
   */
  public async lockVehicle(controlPin: string): Promise<any> {
    // Exécution de la commande
    return this.client.lockVehicle(this.vin, controlPin);
  }
}
