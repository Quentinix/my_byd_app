/**
 * Profil de l'appareil mobile émulé pour l'API BYD.
 */
export interface DeviceProfile {
  /** Type d'OS (ex: "and" pour Android) */
  ostype: string;
  /** IMEI de l'appareil */
  imei: string;
  /** Adresse MAC de l'appareil */
  mac: string;
  /** Modèle de l'appareil (ex: "POCO F1") */
  model: string;
  /** Version du SDK Android */
  sdk: string;
  /** Constructeur/Modificateur (ex: "Xiaomi") */
  mod: string;
  /** MD5 de l'IMEI dérivé du nom d'utilisateur */
  imei_md5: string;
  /** Marque du mobile */
  mobile_brand: string;
  /** Modèle du mobile */
  mobile_model: string;
  /** Type de périphérique */
  device_type: string;
  /** Type de réseau (ex: "wifi") */
  network_type: string;
  /** Type d'OS numérique */
  os_type: string;
  /** Version de l'OS */
  os_version: string;
}

/**
 * Configuration globale de l'application client BYD.
 */
export interface BydConfig {
  /** Identifiant de connexion (email ou téléphone) */
  username: string;
  /** Mot de passe de connexion */
  password: string;
  /** URL de base de l'API BYD */
  base_url: string;
  /** Code pays (ex: "FR") */
  country_code: string;
  /** Langue de l'application (ex: "fr") */
  language: string;
  /** Fuseau horaire (ex: "Europe/Paris") */
  time_zone: string;
  /** Version publique de l'application BYD */
  app_version: string;
  /** Version interne de l'application */
  app_inner_version: string;
  /** Type de logiciel */
  soft_type: string;
  /** Version de la T-Box */
  tbox_version: string;
  /** Mode automatique */
  is_auto: string;
  /** Profil de l'appareil associé */
  device: DeviceProfile;
}
