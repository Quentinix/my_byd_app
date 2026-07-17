/**
 * URLs et informations sur les images du véhicule BYD.
 */
export interface BydVehicleCfPic {
  clrCode: string;
  flag: number;
  picDoorZipUrl: string;
  picFrontUrl: string;
  picMainUrl: string;
  picRatioUrl: string;
  picSetUrl: string;
  picTireUrl: string;
}

/**
 * Caractéristiques techniques et fonctionnalités supportées par le véhicule.
 */
export interface BydVehicleFunLearnInfo {
  acCurrentFunctionLimitLearnInfo: number;
  acCurrentLimit499LearnInfo: number;
  acCurrentLimitLearnInfo: number;
  airAccuracy: number;
  airRange: number;
  batteryHeating: number;
  batteryHeating245: number;
  batteryHeating499: number;
  bookingCar: number;
  bookingCharge: number;
  bucketSeatLearnInfo: number;
  can2f4LearnInfo: number;
  can433LearnInfo: number;
  chargeFullLearnInfo: number;
  chargeHeating245: number;
  chargeHeating499: number;
  chargingHeating: number;
  domainControlLearnInfo: number;
  eleDefrost396LearnInfo: number;
  eleDefrost499LearnInfo: number;
  eleDefrostLearnInfo: number;
  eleDefrostSignalLearnInfo: number;
  energyLearnInfo: number;
  frontDefrostLearnInfo: number;
  gpsLearnInfo: number;
  highPressure499LearnInfo: number;
  lightStopPadConfigLearnInfo: number;
  lightStopVehConfigLearnInfo: number;
  nfcDigitalLearnInfo: number;
  nfcLearnInfo: number;
  nfcUwbSwLearnInfo: number;
  openWindow499LearnInfo: number;
  openWindowLearnInfo: number;
  openWindowSignalLearnInfo: number;
  otaUpgrade: number;
  rapidTempUpAndDown: number;
  refrigeratorLearnInfo: number;
  refrigeratorModeLearnInfo: number;
  refrigeratorTempLearnColdInfo: number;
  rudderType: number;
  sentryStatusLearnInfo: number;
  steeringWheelHeating: number;
  trunkLearnInfo: number;
  upperLowerTailgateLearnInfo: number;
  vehicleSafetyVerified: number;
  vehicleStatusPushLearnInfo: number;
  wiperHeat499LearnInfo: number;
  wiperHeatLearnInfo: number;
  wiperHeatSignalLearnInfo: number;
}

/**
 * Informations générales d'un véhicule BYD retournées par l'API.
 */
export interface BydVehicle {
  autoAlias: string;
  autoBoughtTime: number;
  autoPlate: string;
  bluetoothInfo: unknown;
  brandId: number;
  brandName: string;
  carType: number;
  cfPic: BydVehicleCfPic;
  cloudServiceStatue: string;
  crmModelId: string;
  crmStyleId: string;
  dealerRegionCode: string;
  defaultCar: number;
  empowerType: number;
  energyType: string;
  modelId: number;
  modelName: string;
  openCloudServiceStatue: boolean;
  outModelType: string;
  permissionStatus: number;
  rangeDetailList: unknown[];
  resetPwdState: number;
  tboxVersion: string;
  totalMileage: number;
  userManualUrl: string;
  vehicleFunLearnInfo: BydVehicleFunLearnInfo;
  vehicleMqttLearnInfo: unknown;
  vehicleState: string;
  vehicleTimeZone: string;
  vehicleType: string;
  vin: string;
  yunActiveTime: number;
}
