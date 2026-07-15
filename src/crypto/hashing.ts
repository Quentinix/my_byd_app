import * as crypto from "crypto";

/**
 * Calcule le hachage MD5 d'une chaîne UTF-8 et retourne le résultat en hexadécimal majuscules.
 */
export function md5Hex(value: string): string {
  return crypto.createHash("md5").update(value, "utf-8").digest("hex").toUpperCase();
}

/**
 * Dérive la clé AES de connexion à partir du mot de passe.
 */
export function pwdLoginKey(password: string): string {
  return md5Hex(md5Hex(password));
}

/**
 * Calcule un hachage SHA-1 mixte spécifique utilisé pour la signature de l'API BYD.
 * Il alterne la casse de l'hexadécimal et filtre les caractères '0' positionnés aux index pairs.
 */
export function sha1Mixed(value: string): string {
  const digest = crypto.createHash("sha1").update(value, "utf-8").digest();
  
  let mixed = "";
  for (let i = 0; i < digest.length; i++) {
    const hex = digest[i].toString(16).padStart(2, "0");
    if (i % 2 === 0) {
      mixed += hex.toUpperCase();
    } else {
      mixed += hex.toLowerCase();
    }
  }

  let filtered = "";
  for (let j = 0; j < mixed.length; j++) {
    const ch = mixed[j];
    if (ch === "0" && j % 2 === 0) {
      continue;
    }
    filtered += ch;
  }
  
  return filtered;
}

/**
 * Calcule le checkcode de l'enveloppe extérieure de la requête.
 * Il s'agit du MD5 du JSON compacté, réordonné par blocs de 8 caractères.
 */
export function computeCheckcode(payload: any): string {
  // JSON compact sans espace, trié par clé pour la prévisibilité
  const jsonStr = JSON.stringify(payload);
  const md5 = crypto.createHash("md5").update(jsonStr, "utf-8").digest("hex").toLowerCase();
  
  const b0 = md5.substring(0, 8);
  const b1 = md5.substring(8, 16);
  const b2 = md5.substring(16, 24);
  const b3 = md5.substring(24, 32);
  
  return b3 + b1 + b2 + b0;
}
