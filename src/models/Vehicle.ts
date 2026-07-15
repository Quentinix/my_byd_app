import { BydClient, VehicleRealtimeData } from "../client";

export class Vehicle {
  public realtimeData?: VehicleRealtimeData;
  public gpsData?: any;
  public hvacData?: any;
  public chargingData?: any;
  public energyData?: any;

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
  public async refreshGps(options?: { pollAttempts?: number; pollIntervalMs?: number }): Promise<any> {
    this.gpsData = await this.client.getVehicleGps(this.vin, options);
    return this.gpsData;
  }

  /**
   * Actualise l'état de la climatisation (HVAC).
   */
  public async refreshHvac(): Promise<any> {
    this.hvacData = await this.client.getVehicleHvac(this.vin);
    return this.hvacData;
  }

  /**
   * Actualise le statut de recharge intelligente.
   */
  public async refreshCharging(): Promise<any> {
    this.chargingData = await this.client.getVehicleCharging(this.vin);
    return this.chargingData;
  }

  /**
   * Actualise la consommation d'énergie du véhicule.
   */
  public async refreshEnergy(powerType: string = "0"): Promise<any> {
    this.energyData = await this.client.getVehicleEnergy(this.vin, powerType);
    return this.energyData;
  }
}
