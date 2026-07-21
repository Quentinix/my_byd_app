import * as crypto from "crypto";
import { BangcleCodec } from "./crypto/bangcle";
import { decodeResponseEnvelope } from "./crypto/envelope";
import { md5Hex, pwdLoginKey, sha1Mixed, computeCheckcode } from "./crypto/hashing";
import { buildSignString } from "./crypto/signing";
import { aesEncryptHex, aesDecryptUtf8 } from "./crypto/aes";
import {
  getVehicles,
  getVehicleRealtime,
  getVehicleGps,
  getVehicleHvac,
  getVehicleCharging,
  getVehicleEnergy,
  closeWindows,
  verifyCommandAccess
} from "./api";
import {
  BydVehicle,
  DeviceProfile,
  BydConfig,
  StandByCar,
  VehicleRealtimeData,
  VehicleGpsData,
  VehicleHvacData,
  VehicleChargingData,
  VehicleEnergyData
} from "./interfaces";

export * from "./interfaces";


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
      let decodedError = text;
      try {
        const errorJson = JSON.parse(text);
        if (errorJson && typeof errorJson === "object" && "response" in errorJson && typeof errorJson.response === "string") {
          decodedError = decodeResponseEnvelope(this.codec, errorJson.response);
        }
      } catch (e) {
        // Ignorer les erreurs de déchiffrement et conserver le message brut
      }
      throw new Error(`HTTP ${response.status} depuis ${endpoint}: ${decodedError}`);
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

    const decodedText = decodeResponseEnvelope(this.codec, responseStr);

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
  public async getVehicles(): Promise<BydVehicle[]> {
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

  /**
   * Envoie la commande de remontée des vitres.
   */
  public async closeWindows(vin: string, controlPin: string): Promise<any> {
    return closeWindows(this, vin, controlPin);
  }
}
