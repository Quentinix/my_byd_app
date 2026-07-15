import * as crypto from "crypto";
import { BangcleCodec } from "./crypto/bangcle";
import { md5Hex, pwdLoginKey, sha1Mixed, computeCheckcode } from "./crypto/hashing";
import { buildSignString } from "./crypto/signing";
import { aesEncryptHex, aesDecryptUtf8 } from "./crypto/aes";
import {
  getVehicles,
  getVehicleRealtime,
  getVehicleGps,
  getVehicleHvac,
  getVehicleCharging,
  getVehicleEnergy
} from "./api";

export interface DeviceProfile {
  ostype: string;
  imei: string;
  mac: string;
  model: string;
  sdk: string;
  mod: string;
  imei_md5: string;
  mobile_brand: string;
  mobile_model: string;
  device_type: string;
  network_type: string;
  os_type: string;
  os_version: string;
}

export interface BydConfig {
  username: string;
  password: string;
  base_url: string;
  country_code: string;
  language: string;
  time_zone: string;
  app_version: string;
  app_inner_version: string;
  soft_type: string;
  tbox_version: string;
  is_auto: string;
  device: DeviceProfile;
}

export interface StandByCar {
  planType?: number;
  planName?: string;
  timeZone?: string;
  userId?: string;
  controlParamsList?: any[];
  executeType?: string;
  defaultPlan?: number;
  vin?: string;
  id?: number;
  recExecuteTime?: number;
  executeTime?: number;
}

export interface VehicleRealtimeData {
  powerSystem?: number;
  rightRearTirepressure?: number;
  chargeState?: number;
  evEndurance?: number;
  rightFrontTireStatus?: number;
  totalEnergy?: string;
  elecPercent?: number;
  rrSeatVentilationState?: number;
  upgradeStatus?: number;
  rightFrontTirepressure?: number;
  engineStatus?: number;
  epb?: number;
  rapidTireLeak?: number;
  oilPressureSystem?: number;
  rrThirdHeatState?: number;
  airRunState?: number;
  lightStopStatus?: number;
  eps?: number;
  rightFrontWindowPct?: number;
  chargingState?: number;
  totalConsumptionEn?: string;
  rightRearWindowPct?: number;
  waitStatus?: number;
  leftFrontDoorLock?: number;
  totalPower?: number;
  copilotSeatHeatState?: number;
  fullHour?: number;
  enduranceMileage?: number;
  trunkLid?: number;
  pwr?: number;
  leftFrontTireStatus?: number;
  okLight?: number;
  slidingDoor?: number;
  sentryStatus?: number;
  leftRearTireStatus?: number;
  vehicleTimeZone?: string;
  oilEndurance?: number;
  rightRearDoor?: number;
  mainSettingTempNew?: number;
  tirepressureSystem?: number;
  leftRearWindow?: number;
  leftFrontTirepressure?: number;
  lrThirdVentilationState?: number;
  energyConsumption?: string;
  rightRearTireStatus?: number;
  mainSettingTemp?: number;
  leftRearTirepressure?: number;
  totalMileageV2?: number;
  skylight?: number;
  enduranceMileageV2Unit?: string;
  powerGear?: number;
  lrSeatVentilationState?: number;
  svs?: number;
  abs?: number;
  enduranceMileageV2?: number;
  batteryHeatState?: number;
  esp?: number;
  remainingMinutes?: number;
  rrThirdVentilationState?: number;
  rightFrontDoor?: number;
  fullMinute?: number;
  totalMileage?: number;
  powerBattery?: number;
  standByCarList?: StandByCar[];
  rightFrontDoorLock?: number;
  chargeHeatState?: number;
  ect?: number;
  rrSeatHeatState?: number;
  totalConsumption?: string;
  tirePressUnit?: number;
  bookingChargingMinute?: number;
  lessOneMin?: boolean;
  vehicleState?: number;
  leftFrontWindowPct?: number;
  chargingSystem?: number;
  connectState?: number;
  forehold?: number;
  lrThirdHeatState?: number;
  mainSeatHeatState?: number;
  bookingChargingHour?: number;
  totalOil?: number;
  oilPercent?: number;
  mainSeatVentilationState?: number;
  nearestEnergyConsumptionUnit?: string;
  ectValue?: number;
  leftFrontWindow?: number;
  remainingHours?: number;
  steeringWheelHeatState?: number;
  leftRearWindowPct?: number;
  leftRearDoor?: number;
  tempInCar?: number;
  speed?: number;
  rate?: number;
  rightRearDoorLock?: number;
  leftRearDoorLock?: number;
  copilotSeatVentilationState?: number;
  recent50kmEnergy?: string;
  brakingSystem?: number;
  gl?: number;
  slidingDoorLock?: number;
  totalMileageV2Unit?: string;
  rightFrontWindow?: number;
  nearestEnergyConsumption?: string;
  ins?: number;
  rightRearWindow?: number;
  repairModeSwitch?: string;
  powerBatteryConnection?: number;
  srs?: number;
  trunkLidLower?: number;
  lrSeatHeatState?: number;
  time?: number;
  leftFrontDoor?: number;
  steeringSystem?: number;
  bookingChargeState?: number;
  onlineState?: number;
  requestSerial?: string;
  [key: string]: any;
}

export interface VehicleGpsData {
  res?: number;
  requestSerial?: string;
  data?: {
    gpsTimeStamp: number;
    latitude: number;
    longitude: number;
    direction: number;
  };
}

export interface VehicleHvacData {
  statusNow?: {
    rapidIncreaseTempState?: number;
    rrThirdVentilationState?: number;
    airTempLevel?: number;
    airConditioningMode?: number;
    steeringWheelHeatState?: number;
    windPosition?: number;
    frontAirSumPattern?: number;
    rrSeatVentilationState?: number;
    tempOutCar?: number;
    pm25StateOutCar?: number;
    tempInCar?: number;
    acSwitch?: number;
    cycleChoice?: number;
    whetherSupportAdjustTemp?: number;
    copilotSettingTempNew?: number;
    frontDefrostStatus?: number;
    wiperHeatStatus?: number;
    secondWind?: number;
    refrigeratorTemp?: string;
    rrSeatHeatState?: number;
    electricDefrostStatus?: number;
    mainSettingTempNew?: number;
    copilotSeatVentilationState?: number;
    secondWarm?: number;
    timeChoice?: number;
    lrThirdVentilationState?: number;
    rrThirdHeatState?: number;
    temp?: number;
    mainSettingTemp?: number;
    airConditionTempRange?: number;
    rapidDecreaseTempState?: number;
    vdeTempRangeMax?: number;
    refrigeratorState?: number;
    lrSeatVentilationState?: number;
    lrThirdHeatState?: number;
    mainSeatHeatState?: number;
    refrigeratorDoorState?: number;
    firstWind?: number;
    lrSeatHeatState?: number;
    copilotSettingTemp?: number;
    firstWarm?: number;
    pm?: number;
    mainSeatVentilationState?: number;
    windMode?: number;
    copilotSeatHeatState?: number;
    vdeTempRangeMin?: number;
    status?: number;
  };
}

export interface VehicleChargingData {
  fullHour?: number;
  soc?: number;
  fullMinute?: number;
  vehicleTimeZone?: string;
  vin?: string;
  smartJourneyDto?: {
    useVehicleTime?: string;
    createTime?: string;
    vin?: string;
    updateTime?: string;
    id?: number;
    chargeWay?: string;
    endDiscountPrice?: string;
    startDiscountPrice?: string;
    status?: string;
  };
  smartChargeDto?: {
    createTime?: string;
    endChargeTime?: string;
    startChargeTime?: string;
    vin?: string;
    updateTime?: string;
    id?: number;
    chargeWay?: string;
    exeTime?: string;
    status?: string;
  };
  updateTime?: number;
  connectState?: number;
  chargingState?: number;
  waitStatus?: number;
}

export interface VehicleEnergyData {
  selfGraph?: {
    energyConsumption?: string[];
    energyConsumptionUnit?: string;
  };
  cumulativeEnergyConsumption?: {
    mileageUnit?: string;
    evUnit?: string;
    avgOilConsumption?: string;
    avgEvConsumption?: string;
    oilUnit?: string;
    totalMileage?: string;
  };
  time?: number;
  nearestEnergyConsumption?: {
    driveDistribution?: string;
    otherDistribution?: string;
    evConsumption?: string;
    electDistribution?: string;
    avgOilConsumption?: string;
    evValueUnit?: string;
    airDistribution?: string;
    avgEvConsumption?: string;
    avgEqOilConsumption?: string;
    oilUnit?: string;
    evUnit?: string;
    oilConsumption?: string;
    oilValueUnit?: string;
  };
}

export class Session {
  public user_id: string;
  public sign_token: string;
  public encry_token: string;

  constructor(user_id: string, sign_token: string, encry_token: string) {
    this.user_id = user_id;
    this.sign_token = sign_token;
    this.encry_token = encry_token;
  }

  public contentKey(): string {
    return md5Hex(this.encry_token);
  }

  public signKey(): string {
    return md5Hex(this.sign_token);
  }
}

export class BydClient {
  public config: BydConfig;
  private codec: BangcleCodec;
  private session: Session | null = null;

  constructor(config: Pick<BydConfig, "username" | "password"> & Partial<Omit<BydConfig, "username" | "password" | "device">> & { device?: Partial<DeviceProfile> }, codecPath?: string) {
    const username = config.username;
    const derivedImeiMd5 = md5Hex(username);

    const defaultDevice: DeviceProfile = {
      ostype: "and",
      imei: "BANGCLE01234",
      mac: "00:00:00:00:00:00",
      model: "POCO F1",
      sdk: "35",
      mod: "Xiaomi",
      imei_md5: derivedImeiMd5,
      mobile_brand: "XIAOMI",
      mobile_model: "POCO F1",
      device_type: "0",
      network_type: "wifi",
      os_type: "15",
      os_version: "35",
      ...config.device,
    };

    this.config = {
      base_url: "https://dilinkappoversea-eu.byd.auto",
      country_code: "FR",
      language: "fr",
      time_zone: "Europe/Paris",
      app_version: "3.2.2",
      app_inner_version: "322",
      soft_type: "0",
      tbox_version: "3",
      is_auto: "1",
      ...config,
      device: defaultDevice,
    };

    this.codec = new BangcleCodec(codecPath);
  }

  /**
   * Effectue l'authentification auprès de l'API BYD et stocke les jetons de session.
   */
  public async login(): Promise<void> {
    const nowMs = Date.now();
    const randomHex = crypto.randomBytes(16).toString("hex").toUpperCase();
    const serviceTime = String(Date.now());

    const inner = {
      agreeStatus: "0",
      agreementType: "[1,2]",
      appInnerVersion: this.config.app_inner_version,
      appVersion: this.config.app_version,
      deviceName: `${this.config.device.mobile_brand}${this.config.device.mobile_model}`,
      deviceType: this.config.device.device_type,
      imeiMD5: this.config.device.imei_md5,
      isAuto: this.config.is_auto,
      mobileBrand: this.config.device.mobile_brand,
      mobileModel: this.config.device.mobile_model,
      networkType: this.config.device.network_type,
      osType: this.config.device.os_type,
      osVersion: this.config.device.os_version,
      random: randomHex,
      softType: this.config.soft_type,
      timeStamp: String(nowMs),
      timeZone: this.config.time_zone,
    };

    const encryData = aesEncryptHex(
      JSON.stringify(inner),
      pwdLoginKey(this.config.password)
    );

    const passwordMd5 = md5Hex(this.config.password);
    const signFields: Record<string, string> = {
      ...inner,
      appName: "pyBYD+0.0.72",
      countryCode: this.config.country_code,
      functionType: "pwdLogin",
      identifier: this.config.username,
      identifierType: "0",
      language: this.config.language,
      reqTimestamp: String(nowMs),
    };

    const sign = sha1Mixed(buildSignString(signFields, passwordMd5));

    const outer: Record<string, any> = {
      appName: "pyBYD+0.0.72",
      countryCode: this.config.country_code,
      encryData: encryData,
      functionType: "pwdLogin",
      identifier: this.config.username,
      identifierType: "0",
      imeiMD5: this.config.device.imei_md5,
      isAuto: this.config.is_auto,
      language: this.config.language,
      reqTimestamp: String(nowMs),
      sign: sign,
      signKey: this.config.password,
      ostype: this.config.device.ostype,
      imei: this.config.device.imei,
      mac: this.config.device.mac,
      model: this.config.device.model,
      sdk: this.config.device.sdk,
      mod: this.config.device.mod,
      serviceTime: serviceTime,
    };

    outer.checkcode = computeCheckcode(outer);

    const response = await this.postSecure("/app/account/login", outer);
    
    const code = String(response.code);
    if (code !== "0") {
      throw new Error(`Login échoué: code=${code} message=${response.message || ""}`);
    }

    const respondData = response.respondData;
    if (!respondData) {
      throw new Error("Réponse de login manquante : respondData");
    }

    const plaintext = aesDecryptUtf8(respondData, pwdLoginKey(this.config.password));
    const decryptedJson = JSON.parse(plaintext);
    
    const token = decryptedJson.token;
    if (!token || !token.userId || !token.signToken || !token.encryToken) {
      throw new Error("Réponse de login manquante : champs du token de session");
    }

    this.session = new Session(
      String(token.userId),
      String(token.signToken),
      String(token.encryToken)
    );
  }

  /**
   * S'assure qu'une session valide est présente ou se connecte.
   */
  public async ensureSession(): Promise<Session> {
    if (!this.session) {
      await this.login();
    }
    return this.session!;
  }

  /**
   * Envoie une requête chiffrée et signée à un endpoint exigeant une session.
   */
  public async postTokenJson(endpoint: string, innerPayload: Record<string, any>): Promise<any> {
    const session = await this.ensureSession();
    const nowMs = Date.now();
    const contentKey = session.contentKey();
    const signKey = session.signKey();

    const encryData = aesEncryptHex(
      JSON.stringify(innerPayload),
      contentKey
    );

    const signFields: Record<string, string> = {
      ...innerPayload,
      countryCode: this.config.country_code,
      identifier: session.user_id,
      imeiMD5: this.config.device.imei_md5,
      language: this.config.language,
      reqTimestamp: String(nowMs),
    };

    const sign = sha1Mixed(buildSignString(signFields, signKey));

    const outer: Record<string, any> = {
      countryCode: this.config.country_code,
      encryData: encryData,
      identifier: session.user_id,
      imeiMD5: this.config.device.imei_md5,
      language: this.config.language,
      reqTimestamp: String(nowMs),
      sign: sign,
      ostype: this.config.device.ostype,
      imei: this.config.device.imei,
      mac: this.config.device.mac,
      model: this.config.device.model,
      sdk: this.config.device.sdk,
      mod: this.config.device.mod,
      serviceTime: String(Date.now()),
    };

    outer.checkcode = computeCheckcode(outer);

    const response = await this.postSecure(endpoint, outer);
    const code = String(response.code);
    
    // Détection de l'expiration de session
    if (code === "1002" || code === "1005" || code === "1010") {
      this.session = null;
      // Re-tentative avec un nouveau login
      return this.postTokenJson(endpoint, innerPayload);
    }

    if (code !== "0") {
      throw new Error(`Erreur API ${endpoint}: code=${code} message=${response.message || ""}`);
    }

    const respondData = response.respondData;
    if (!respondData || typeof respondData !== "string") {
      return {};
    }

    const plaintext = aesDecryptUtf8(respondData, contentKey);
    if (!plaintext || !plaintext.trim()) {
      return {};
    }

    try {
      return JSON.parse(plaintext);
    } catch (e: any) {
      throw new Error(`Réponse de ${endpoint} n'est pas un JSON valide : ${plaintext.substring(0, 128)}`);
    }
  }

  /**
   * Effectue l'enveloppement Bangcle de la requête extérieure, envoie la requête HTTP POST,
   * puis déchiffre l'enveloppe retournée.
   */
  private async postSecure(endpoint: string, outerPayload: Record<string, any>): Promise<any> {
    const compactJson = JSON.stringify(outerPayload);
    const encodedEnvelope = this.codec.encodeEnvelope(compactJson);

    const url = `${this.config.base_url}${endpoint}`;
    const headers = {
      "Accept-Encoding": "identity",
      "Content-Type": "application/json; charset=UTF-8",
      "User-Agent": "okhttp/4.12.0",
    };

    const body = JSON.stringify({ request: encodedEnvelope });

    const response = await fetch(url, {
      method: "POST",
      headers,
      body,
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`HTTP ${response.status} depuis ${endpoint}: ${text.substring(0, 200)}`);
    }

    const text = await response.text();
    let bodyJson: any;
    try {
      bodyJson = JSON.parse(text);
    } catch (e: any) {
      throw new Error(`JSON invalide reçu depuis ${endpoint} : ${text.substring(0, 200)}`);
    }

    if (!bodyJson || typeof bodyJson !== "object" || !("response" in bodyJson)) {
      throw new Error(`Champ 'response' manquant dans la réponse de ${endpoint}`);
    }

    const responseStr = bodyJson.response;
    if (typeof responseStr !== "string" || !responseStr.trim()) {
      throw new Error(`Payload de réponse vide depuis ${endpoint}`);
    }

    const decodedBuffer = this.codec.decodeEnvelope(responseStr);
    let decodedText = decodedBuffer.toString("utf-8").trim();

    // Enlever un préfixe stray 'F' devant un JSON valide ({ ou [)
    if (decodedText.startsWith("F{") || decodedText.startsWith("F[")) {
      decodedText = decodedText.substring(1);
    }

    try {
      return JSON.parse(decodedText);
    } catch (e: any) {
      throw new Error(`La réponse décryptée de ${endpoint} n'est pas un JSON valide : ${decodedText.substring(0, 64)}`);
    }
  }

  /**
   * Construit la charge utile interne de base commune à la plupart des endpoints de véhicule.
   */
  public buildInnerBase(vin?: string, requestSerial?: string): Record<string, string> {
    const payload: Record<string, string> = {
      deviceType: this.config.device.device_type,
      imeiMD5: this.config.device.imei_md5,
      networkType: this.config.device.network_type,
      random: crypto.randomBytes(16).toString("hex").toUpperCase(),
      timeStamp: String(Date.now()),
      version: this.config.app_inner_version,
    };
    if (vin) {
      payload.vin = vin;
    }
    if (requestSerial) {
      payload.requestSerial = requestSerial;
    }
    return payload;
  }

  /**
   * Récupère la liste de tous les véhicules enregistrés sur le compte.
   */
  public async getVehicles(): Promise<any[]> {
    return getVehicles(this);
  }

  /**
   * Interroge l'état en temps réel du véhicule pour récupérer le niveau de batterie (SoC).
   * Réalise le trigger puis interroge via polling le résultat jusqu'à ce que les données soient prêtes.
   */
  public async getVehicleRealtime(
    vin: string,
    options?: { pollAttempts?: number; pollIntervalMs?: number }
  ): Promise<VehicleRealtimeData> {
    return getVehicleRealtime(this, vin, options);
  }

  /**
   * Interroge la localisation GPS du véhicule.
   * Réalise le trigger puis interroge via polling le résultat jusqu'à ce que les données soient prêtes.
   */
  public async getVehicleGps(
    vin: string,
    options?: { pollAttempts?: number; pollIntervalMs?: number }
  ): Promise<VehicleGpsData> {
    return getVehicleGps(this, vin, options);
  }

  /**
   * Récupère l'état actuel de la climatisation (HVAC).
   */
  public async getVehicleHvac(vin: string): Promise<VehicleHvacData> {
    return getVehicleHvac(this, vin);
  }

  /**
   * Récupère le statut de charge intelligente (Charging).
   */
  public async getVehicleCharging(vin: string): Promise<VehicleChargingData> {
    return getVehicleCharging(this, vin);
  }

  /**
   * Récupère les données de consommation d'énergie.
   * powerType : "0" (EV), "1" (ICE), ou "2" (Hybrid)
   */
  public async getVehicleEnergy(vin: string, powerType: string = "0"): Promise<VehicleEnergyData> {
    return getVehicleEnergy(this, vin, powerType);
  }
}
