import * as crypto from "crypto";

/**
 * Chiffre un texte en utilisant l'algorithme AES-128-CBC avec une clé hexadécimale,
 * un IV nul (16 octets à 0) et un padding PKCS7.
 * Retourne le résultat en hexadécimal majuscules.
 */
export function aesEncryptHex(plaintext: string, keyHex: string): string {
  const key = Buffer.from(keyHex.trim(), "hex");
  const iv = Buffer.alloc(16, 0);
  
  const cipher = crypto.createCipheriv("aes-128-cbc", key, iv);
  cipher.setAutoPadding(true); // Active par défaut le padding PKCS7
  
  let encrypted = cipher.update(plaintext, "utf-8", "hex");
  encrypted += cipher.final("hex");
  
  return encrypted.toUpperCase();
}

/**
 * Déchiffre une chaîne hexadécimale chiffrée en AES-128-CBC avec une clé hexadécimale,
 * un IV nul et retire le padding PKCS7.
 * Retourne le résultat déchiffré sous forme de chaîne UTF-8.
 */
export function aesDecryptUtf8(cipherHex: string, keyHex: string): string {
  const key = Buffer.from(keyHex.trim(), "hex");
  const iv = Buffer.alloc(16, 0);
  const encryptedBytes = Buffer.from(cipherHex.trim(), "hex");
  
  const decipher = crypto.createDecipheriv("aes-128-cbc", key, iv);
  decipher.setAutoPadding(true);
  
  let decrypted = decipher.update(encryptedBytes);
  decrypted = Buffer.concat([decrypted, decipher.final()]);
  
  return decrypted.toString("utf-8");
}
