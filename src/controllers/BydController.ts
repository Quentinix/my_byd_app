import { BydClient } from "../api/client";
import { Vehicle } from "../models/Vehicle";
import { ConsoleView } from "../views/ConsoleView";
import { askControlPin } from "../views/PinPrompt";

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
          const modelName = defaultVehicle.modelName || "Modèle inconnu";
          this.vehicle = new Vehicle(chosenVin, this.client);
          this.view.showInfo(`🚗 Véhicule par défaut actif : ${this.vehicle.vin} (${modelName})`);
        } else {
          this.view.showInfo("⚠️ Aucun véhicule trouvé sur ce compte. Veuillez sélectionner un VIN (Option 6).");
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
      const choice = await this.view.askQuestion("👉 Choisissez une option (0-7) : ");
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

      if (["1", "2", "3", "4", "5", "7"].includes(option)) {
        if (!this.vehicle) {
          this.view.showError("❌ Erreur : Aucun VIN actif n'est défini. Veuillez d'abord sélectionner un VIN actif (Option 6).");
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

            case "7":
              await this.handleCommands();
              break;
          }
        } catch (err: any) {
          this.view.showError(`❌ Erreur lors de l'exécution de la requête : ${err.message || err}`);
        }
        continue;
      }

      this.view.showError("❌ Option invalide. Veuillez choisir un chiffre entre 0 et 7.");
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
          `👉 Choisissez un véhicule (1-${vehicles.length}), ou 'A' pour annuler : `
        );
        const selTrim = selection.trim().toLowerCase();
        
        if (selTrim === "a") {
          this.view.showInfo("ℹ️ Changement de VIN annulé.");
        } else {
          const num = parseInt(selTrim, 10);
          if (num >= 1 && num <= vehicles.length) {
            const chosenVin = vehicles[num - 1].vin;
            const modelName = vehicles[num - 1].modelName || "Modèle inconnu";
            this.vehicle = new Vehicle(chosenVin, this.client);
            this.view.showInfo(`✅ VIN actif défini sur : ${this.vehicle.vin} (${modelName})`);
          } else {
            this.view.showInfo("❌ Sélection invalide. VIN inchangé.");
          }
        }
      } else {
        this.view.showInfo("ℹ️ Aucun véhicule trouvé sur ce compte.");
      }
    } catch (err: any) {
      this.view.showError(`❌ Erreur lors de la récupération des véhicules : ${err.message || err}`);
    }
  }

  /**
   * Gère le sous-menu de commandes sur le véhicule actif.
   */
  private async handleCommands(): Promise<void> {
    if (!this.vehicle) return;
    
    let inCommands = true;
    while (inCommands) {
      this.view.showCommandsMenu();
      const choice = await this.view.askQuestion("👉 Choisissez une commande (1, 2 ou A) : ");
      const cmd = choice.trim().toLowerCase();

      if (cmd === "a") {
        inCommands = false;
        this.view.showInfo("ℹ️ Retour au menu principal.");
        break;
      }

      if (["1", "2"].includes(cmd)) {
        // Invite du code PIN de contrôle
        const pin = await askControlPin(this.view);
        if (!pin) {
          continue;
        }

        try {
          this.view.showInfo("📡 Exécution de la commande...");
          switch(cmd) {
            case "1":
              await this.vehicle.closeWindows(pin);
              this.view.showInfo("✅ Commande de remontée des vitres envoyée avec succès.");
              break;
            case "2":
              await this.vehicle.lockVehicle(pin);
              this.view.showInfo("✅ Commande de fermeture du véhicule envoyée avec succès.");
              break;
          }
        } catch (err: any) {
          this.view.showError(`❌ Erreur lors de l'exécution de la commande : ${err.message || err}`);
        }

        continue;
      }

      this.view.showError("❌ Option invalide. Veuillez choisir '1', '2' ou 'A'.");
    }
  }
}
