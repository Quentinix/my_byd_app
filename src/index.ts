import * as dotenv from "dotenv";
import { BydClient } from "./client";
import { ConsoleView } from "./views/ConsoleView";
import { BydController } from "./controllers/BydController";

// Charger les variables d'environnement depuis le fichier .env
dotenv.config();

async function main() {
  const username = process.env.BYD_USERNAME;
  const password = process.env.BYD_PASSWORD;
  const vin = process.env.BYD_VIN;
  const countryCode = process.env.BYD_COUNTRY_CODE || "FR";

  // Validation des prérequis obligatoires
  if (!username || !password) {
    console.error("❌ Erreur : Les variables BYD_USERNAME et BYD_PASSWORD doivent être définies dans le fichier .env.");
    process.exit(1);
  }

  // Instanciation du client BYD
  const client = new BydClient({
    username,
    password,
    country_code: countryCode,
  });

  // Instanciation de la Vue et du Contrôleur (MVC)
  const view = new ConsoleView();
  const controller = new BydController(client, view, vin);

  // Démarrage du contrôleur
  await controller.start();
}

main();
