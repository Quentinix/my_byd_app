import { BydClient } from "../client";
import { Vehicle } from "../models/Vehicle";
import { ConsoleView } from "../views/ConsoleView";

export class BydController {
  private vehicle: Vehicle | null = null;

  constructor(
    private readonly client: BydClient,
    private readonly view: ConsoleView
  ) {}

  /**
   * Démarre le contrôleur et initie la connexion.
   */
  public async start(): Promise<void> {
    this.view.showSecurityWarning();
    const confirm = await this.view.askQuestion("Voulez-vous continuer la connexion ? (y/N) : ");
    const confirmLower = confirm.trim().toLowerCase();

    if (confirmLower !== "y" && confirmLower !== "yes") {
      this.view.showInfo("❌ Connexion annulée. Fermeture de l'application.");
      process.exit(0);
    }

    try {
      this.view.showInfo("🔒 Connexion au Cloud BYD en cours...");
      await this.client.login();
      this.view.showInfo("✅ Connexion réussie ! Session établie.");

      // Sélectionner le véhicule par défaut
      try {
        this.view.showInfo("📡 Récupération du véhicule par défaut...");
        const vehicles = await this.client.getVehicles();
        if (vehicles && vehicles.length > 0) {
          let defaultVehicle = vehicles.find(v => v.defaultCar === 1);
          if (!defaultVehicle) defaultVehicle = vehicles[0];

          const chosenVin = defaultVehicle.vin;
          const modelName = defaultVehicle.modelName || defaultVehicle.model_name || "Modèle inconnu";
          this.vehicle = new Vehicle(chosenVin, this.client);
          this.view.showInfo(`🚗 Véhicule par défaut actif : ${this.vehicle.vin} (${modelName})`);
        } else {
          this.view.showInfo("⚠️ Aucun véhicule trouvé sur ce compte. Veuillez configurer ou sélectionner un VIN manuellement (Option 6).");
        }
      } catch (err: any) {
        this.view.showError(`⚠️ Impossible de récupérer la liste des véhicules : ${err.message || err}`);
      }

      await this.loop();
    } catch (error: any) {
      this.view.showError("❌ Une erreur critique est survenue :");
      this.view.showError(error.message || error);
      process.exit(1);
    }
  }

  /**
   * Boucle principale de l'application interactive.
   */
  private async loop(): Promise<void> {
    let active = true;
    while (active) {
      this.view.showMenu(this.vehicle ? this.vehicle.vin : null);
      const choice = await this.view.askQuestion("👉 Choisissez une option (0-6) : ");
      const option = choice.trim();

      if (option === "0") {
        this.view.showInfo("👋 Fermeture de l'application. Au revoir !");
        active = false;
        break;
      }

      if (option === "6") {
        await this.handleSelectVin();
        continue;
      }

      if (["1", "2", "3", "4", "5"].includes(option)) {
        if (!this.vehicle) {
          this.view.showError("❌ Erreur : Aucun VIN actif n'est défini. Veuillez d'abord sélectionner ou définir un VIN actif (Option 6).");
          continue;
        }

        try {
          switch (option) {
            case "1":
              this.view.showInfo(`📡 Interrogation des données temps réel pour le véhicule (VIN: ${this.vehicle.vin})...`);
              this.view.showInfo("⚡ Cette opération réveille le véhicule et peut prendre quelques secondes...");
              const realtimeData = await this.vehicle.refreshRealtime();
              this.view.showRealtimeData(realtimeData);
              break;

            case "2":
              this.view.showInfo(`📡 Interrogation de la position GPS du véhicule (VIN: ${this.vehicle.vin})...`);
              this.view.showInfo("⚡ Cette opération réveille le véhicule et peut prendre quelques secondes...");
              const gpsData = await this.vehicle.refreshGps();
              this.view.showGpsData(gpsData);
              break;

            case "3":
              this.view.showInfo(`📡 Récupération de l'état de la climatisation / HVAC (VIN: ${this.vehicle.vin})...`);
              const hvacData = await this.vehicle.refreshHvac();
              this.view.showHvacData(hvacData);
              break;

            case "4":
              this.view.showInfo(`📡 Récupération du statut de recharge / Smart Charging (VIN: ${this.vehicle.vin})...`);
              const chargingData = await this.vehicle.refreshCharging();
              this.view.showChargingData(chargingData);
              break;

            case "5":
              this.view.showInfo(`📡 Récupération de la consommation d'énergie (VIN: ${this.vehicle.vin})...`);
              const powerType = await this.view.askQuestion("Type d'énergie (0: EV, 1: ICE, 2: Hybrid) [Défaut 0] : ");
              const type = powerType.trim() || "0";
              const energyData = await this.vehicle.refreshEnergy(type);
              this.view.showEnergyData(energyData);
              break;
          }
        } catch (err: any) {
          this.view.showError(`❌ Erreur lors de l'exécution de la requête : ${err.message || err}`);
        }
        continue;
      }

      this.view.showError("❌ Option invalide. Veuillez choisir un chiffre entre 0 et 6.");
    }
  }

  /**
   * Gère la sélection et la mise à jour interactive du VIN.
   */
  private async handleSelectVin(): Promise<void> {
    this.view.showInfo("📡 Récupération de la liste des véhicules depuis le Cloud BYD...");
    try {
      const vehicles = await this.client.getVehicles();
      if (vehicles && vehicles.length > 0) {
        this.view.showVehiclesList(vehicles);
        
        const selection = await this.view.askQuestion(
          `👉 Choisissez un véhicule (1-${vehicles.length}), 'M' pour saisir manuellement, ou 'A' pour annuler : `
        );
        const selTrim = selection.trim().toLowerCase();
        
        if (selTrim === "a") {
          this.view.showInfo("ℹ️ Changement de VIN annulé.");
        } else if (selTrim === "m") {
          const newVin = await this.view.askQuestion("Entrez le VIN manuellement : ");
          if (newVin.trim()) {
            this.vehicle = new Vehicle(newVin.trim(), this.client);
            this.view.showInfo(`✅ VIN actif mis à jour (saisie manuelle) : ${this.vehicle.vin}`);
          } else {
            this.view.showInfo("ℹ️ VIN inchangé.");
          }
        } else {
          const num = parseInt(selTrim, 10);
          if (num >= 1 && num <= vehicles.length) {
            const chosenVin = vehicles[num - 1].vin;
            const modelName = vehicles[num - 1].modelName || vehicles[num - 1].model_name || "Modèle inconnu";
            this.vehicle = new Vehicle(chosenVin, this.client);
            this.view.showInfo(`✅ VIN actif défini sur : ${this.vehicle.vin} (${modelName})`);
          } else {
            this.view.showInfo("❌ Sélection invalide. VIN inchangé.");
          }
        }
      } else {
        this.view.showInfo("ℹ️ Aucun véhicule trouvé sur ce compte. Veuillez entrer un VIN manuellement.");
        const newVin = await this.view.askQuestion("Entrez le VIN : ");
        if (newVin.trim()) {
          this.vehicle = new Vehicle(newVin.trim(), this.client);
          this.view.showInfo(`✅ VIN actif mis à jour : ${this.vehicle.vin}`);
        }
      }
    } catch (err: any) {
      this.view.showError(`❌ Erreur lors de la récupération des véhicules : ${err.message || err}`);
      const newVin = await this.view.askQuestion("Entrez le VIN manuellement en guise de secours : ");
      if (newVin.trim()) {
        this.vehicle = new Vehicle(newVin.trim(), this.client);
        this.view.showInfo(`✅ VIN actif mis à jour : ${this.vehicle.vin}`);
      }
    }
  }
}
