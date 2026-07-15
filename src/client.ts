import * as crypto from "crypto";
import { BangcleCodec } from "./crypto/bangcle";
import { md5Hex, pwdLoginKey, sha1Mixed, computeCheckcode } from "./crypto/hashing";
import { buildSignString } from "./crypto/signing";
import { aesEncryptHex, aesDecryptUtf8 } from "./crypto/aes";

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
  private config: BydConfig;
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
  private buildInnerBase(vin?: string, requestSerial?: string): Record<string, string> {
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
    const inner = this.buildInnerBase();
    return this.postTokenJson("/app/account/getAllListByUserId", inner);
  }

  /**
   * Interroge l'état en temps réel du véhicule pour récupérer le niveau de batterie (SoC).
   * Réalise le trigger puis interroge via polling le résultat jusqu'à ce que les données soient prêtes.
   */
  public async getVehicleRealtime(
    vin: string,
    options?: { pollAttempts?: number; pollIntervalMs?: number }
  ): Promise<VehicleRealtimeData> {
    const pollAttempts = options?.pollAttempts ?? 10;
    const pollIntervalMs = options?.pollIntervalMs ?? 2000;

    // Phase 1 : Déclenchement de la requête en temps réel (Trigger)
    const triggerInner = {
      ...this.buildInnerBase(vin),
      energyType: "1", // 1 = EV par défaut
      tboxVersion: this.config.tbox_version,
    };

    const triggerRes = await this.postTokenJson(
      "/vehicleInfo/vehicle/vehicleRealTimeRequest",
      triggerInner
    );

    if (this.isReadyRaw(triggerRes)) {
      return triggerRes;
    }

    const requestSerial = triggerRes.requestSerial;
    if (!requestSerial) {
      return triggerRes;
    }

    // Phase 2 : Polling HTTP
    for (let attempt = 1; attempt <= pollAttempts; attempt++) {
      // Pause
      await new Promise((resolve) => setTimeout(resolve, pollIntervalMs));

      try {
        const pollInner = {
          ...this.buildInnerBase(vin, requestSerial),
          energyType: "1",
          tboxVersion: this.config.tbox_version,
        };

        const pollRes = await this.postTokenJson(
          "/vehicleInfo/vehicle/vehicleRealTimeResult",
          pollInner
        );

        if (this.isReadyRaw(pollRes)) {
          return pollRes;
        }
      } catch (e: any) {
        // En cas d'erreur de polling, on continue
      }
    }

    throw new Error(`Impossible d'obtenir des données en temps réel fraîches après ${pollAttempts} tentatives.`);
  }

  /**
   * Détermine si le payload brut contient des données réelles et utilisables.
   */
  private isReadyRaw(vehicleInfo: Partial<VehicleRealtimeData>): boolean {
    if (!vehicleInfo || typeof vehicleInfo !== "object") {
      return false;
    }
    // Si hors ligne
    if (vehicleInfo.onlineState === 0) {
      return false;
    }
    // Si au moins un pneu a une pression positive
    const tireFields = [
      "leftFrontTirepressure",
      "rightFrontTirepressure",
      "leftRearTirepressure",
      "rightRearTirepressure",
    ];
    if (tireFields.some((f) => parseFloat(vehicleInfo[f] || "0") > 0)) {
      return true;
    }
    // Si horodatage valide supérieur à 0
    if (vehicleInfo.time && Number(vehicleInfo.time) > 0) {
      return true;
    }
    return false;
  }

  /**
   * Interroge la localisation GPS du véhicule.
   * Réalise le trigger puis interroge via polling le résultat jusqu'à ce que les données soient prêtes.
   */
  public async getVehicleGps(
    vin: string,
    options?: { pollAttempts?: number; pollIntervalMs?: number }
  ): Promise<any> {
    const pollAttempts = options?.pollAttempts ?? 10;
    const pollIntervalMs = options?.pollIntervalMs ?? 2000;

    // Phase 1 : Trigger du GPS
    const triggerInner = this.buildInnerBase(vin);
    const triggerRes = await this.postTokenJson(
      "/control/getGpsInfo",
      triggerInner
    );

    if (this.isGpsReady(triggerRes)) {
      return triggerRes;
    }

    const requestSerial = triggerRes.requestSerial;
    if (!requestSerial) {
      return triggerRes;
    }

    // Phase 2 : Polling HTTP
    for (let attempt = 1; attempt <= pollAttempts; attempt++) {
      await new Promise((resolve) => setTimeout(resolve, pollIntervalMs));

      try {
        const pollInner = this.buildInnerBase(vin, requestSerial);
        const pollRes = await this.postTokenJson(
          "/control/getGpsInfoResult",
          pollInner
        );

        if (this.isGpsReady(pollRes)) {
          return pollRes;
        }
      } catch (e: any) {
        // Ignorer les erreurs temporaires lors du polling
      }
    }

    throw new Error(`Impossible d'obtenir des données GPS fraîches après ${pollAttempts} tentatives.`);
  }

  /**
   * Vérifie si le payload brut contient des données GPS valides (prêtes).
   */
  private isGpsReady(gpsInfo: any): boolean {
    if (!gpsInfo || typeof gpsInfo !== "object") {
      return false;
    }
    const keys = Object.keys(gpsInfo);
    if (keys.length === 0) {
      return false;
    }
    if (keys.length === 1 && keys[0] === "requestSerial") {
      return false;
    }
    return true;
  }

  /**
   * Récupère l'état actuel de la climatisation (HVAC).
   */
  public async getVehicleHvac(vin: string): Promise<any> {
    const inner = this.buildInnerBase(vin);
    return this.postTokenJson("/control/getStatusNow", inner);
  }

  /**
   * Récupère le statut de charge intelligente (Charging).
   */
  public async getVehicleCharging(vin: string): Promise<any> {
    const inner = this.buildInnerBase(vin);
    return this.postTokenJson("/control/smartCharge/homePage", inner);
  }

  /**
   * Récupère les données de consommation d'énergie.
   * powerType : "0" (EV), "1" (ICE), ou "2" (Hybrid)
   */
  public async getVehicleEnergy(vin: string, powerType: string = "0"): Promise<any> {
    const inner = {
      ...this.buildInnerBase(vin),
      powerType,
      requestType: 0,
    };
    return this.postTokenJson("/vehicleInfo/vehicle/getEnergyConsumption", inner);
  }
}
