import * as crypto from "crypto";
import { Session } from "./session";
import type { BydClient } from "./client";
import { aesEncryptHex, aesDecryptUtf8 } from "../crypto/aes";
import { md5Hex, pwdLoginKey, sha1Mixed, computeCheckcode } from "../crypto/hashing";
import { buildSignString } from "../crypto/signing";

/**
 * Effectue l'authentification auprès de l'API BYD et retourne les jetons de session.
 */
export async function login(client: BydClient): Promise<Session> {
  const nowMs = Date.now();
  const randomHex = crypto.randomBytes(16).toString("hex").toUpperCase();
  const serviceTime = String(Date.now());

  const inner = {
    agreeStatus: "0",
    agreementType: "[1,2]",
    appInnerVersion: client.config.app_inner_version,
    appVersion: client.config.app_version,
    deviceName: `${client.config.device.mobile_brand}${client.config.device.mobile_model}`,
    deviceType: client.config.device.device_type,
    imeiMD5: client.config.device.imei_md5,
    isAuto: client.config.is_auto,
    mobileBrand: client.config.device.mobile_brand,
    mobileModel: client.config.device.mobile_model,
    networkType: client.config.device.network_type,
    osType: client.config.device.os_type,
    osVersion: client.config.device.os_version,
    random: randomHex,
    softType: client.config.soft_type,
    timeStamp: String(nowMs),
    timeZone: client.config.time_zone,
  };

  const encryData = aesEncryptHex(
    JSON.stringify(inner),
    pwdLoginKey(client.config.password)
  );

  const passwordMd5 = md5Hex(client.config.password);
  const signFields: Record<string, string> = {
    ...inner,
    appName: "pyBYD+0.0.72",
    countryCode: client.config.country_code,
    functionType: "pwdLogin",
    identifier: client.config.username,
    identifierType: "0",
    language: client.config.language,
    reqTimestamp: String(nowMs),
  };

  const sign = sha1Mixed(buildSignString(signFields, passwordMd5));

  const outer: Record<string, any> = {
    appName: "pyBYD+0.0.72",
    countryCode: client.config.country_code,
    encryData: encryData,
    functionType: "pwdLogin",
    identifier: client.config.username,
    identifierType: "0",
    imeiMD5: client.config.device.imei_md5,
    isAuto: client.config.is_auto,
    language: client.config.language,
    reqTimestamp: String(nowMs),
    sign: sign,
    signKey: client.config.password,
    ostype: client.config.device.ostype,
    imei: client.config.device.imei,
    mac: client.config.device.mac,
    model: client.config.device.model,
    sdk: client.config.device.sdk,
    mod: client.config.device.mod,
    serviceTime: serviceTime,
  };

  outer.checkcode = computeCheckcode(outer);

  const response = await client.postSecure("/app/account/login", outer);

  const code = String(response.code);
  if (code !== "0") {
    throw new Error(`Login échoué: code=${code} message=${response.message || ""}`);
  }

  const respondData = response.respondData;
  if (!respondData) {
    throw new Error("Réponse de login manquante : respondData");
  }

  const plaintext = aesDecryptUtf8(respondData, pwdLoginKey(client.config.password));
  const decryptedJson = JSON.parse(plaintext);

  const token = decryptedJson.token;
  if (!token || !token.userId || !token.signToken || !token.encryToken) {
    throw new Error("Réponse de login manquante : champs du token de session");
  }

  return new Session(
    String(token.userId),
    String(token.signToken),
    String(token.encryToken)
  );
}
