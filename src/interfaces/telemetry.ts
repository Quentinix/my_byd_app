/**
 * Configuration de planification de mise en veille/contrôle différé.
 */
export interface StandByCar {
  planType?: number;
  planName?: string;
  timeZone?: string;
  userId?: string;
  controlParamsList?: unknown[];
  executeType?: string;
  defaultPlan?: number;
  vin?: string;
  id?: number;
  recExecuteTime?: number;
  executeTime?: number;
}

/**
 * Données de télémétrie en temps réel retournées par l'API BYD.
 */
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

/**
 * Données de position GPS du véhicule.
 */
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

/**
 * Données du système de climatisation (HVAC).
 */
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

/**
 * Données de statut de recharge électrique du véhicule.
 */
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

/**
 * Données de consommation énergétique cumulées et historiques.
 */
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
