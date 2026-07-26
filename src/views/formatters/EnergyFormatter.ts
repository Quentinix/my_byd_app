import { VehicleEnergyData } from "../../interfaces/telemetry";

/**
 * Formate et affiche dans la console les statistiques de consommation d'énergie du véhicule.
 */
export function formatEnergyData(energyData: VehicleEnergyData): void {
  console.log("\n==================================================");
  console.log("=== ⚡ DONNÉES CONSOMMATION ÉNERGIE (ENERGY) ===");
  console.log("==================================================");

  const cumulative = energyData.cumulativeEnergyConsumption;
  if (cumulative) {
    console.log("\n📈 1. CONSOMMATION CUMULÉE GLOBALE :");
    if (cumulative.totalMileage) {
      console.log(`   ├─ Distance de calcul : ${cumulative.totalMileage} ${cumulative.mileageUnit ?? "km"}`);
    }
    if (cumulative.avgEvConsumption && cumulative.avgEvConsumption !== "--") {
      console.log(`   ├─ Moyenne Électrique : ${cumulative.avgEvConsumption} kWh/100km`);
    }
    if (cumulative.avgOilConsumption && cumulative.avgOilConsumption !== "--") {
      console.log(`   └─ Moyenne Essence    : ${cumulative.avgOilConsumption} L/100km`);
    }
    console.log(`   └─ Diagnostic global  : Normal`);
  }

  const nearest = energyData.nearestEnergyConsumption;
  if (nearest) {
    console.log("\n🛣️  2. 50 DERNIERS KM :");
    if (nearest.evConsumption && nearest.evConsumption !== "--") {
      console.log(`   ├─ Énergie Consommée  : ${nearest.evConsumption} ${nearest.evValueUnit ?? "kWh"}`);
    }
    if (nearest.avgEvConsumption && nearest.avgEvConsumption !== "--") {
      console.log(`   ├─ Moyenne Électrique : ${nearest.avgEvConsumption} ${nearest.evUnit ?? "kWh/100km"}`);
    }
    if (nearest.oilConsumption && nearest.oilConsumption !== "--") {
      console.log(`   ├─ Essence Consommée  : ${nearest.oilConsumption} ${nearest.oilValueUnit ?? "L"}`);
    }
    if (nearest.avgOilConsumption && nearest.avgOilConsumption !== "--") {
      console.log(`   ├─ Moyenne Essence    : ${nearest.avgOilConsumption} L/100km`);
    }

    // Répartition de la consommation (si disponible)
    const distributions: string[] = [];
    if (nearest.driveDistribution && nearest.driveDistribution !== "--") distributions.push(`Traction: ${nearest.driveDistribution}%`);
    if (nearest.airDistribution && nearest.airDistribution !== "--") distributions.push(`Clim: ${nearest.airDistribution}%`);
    if (nearest.electDistribution && nearest.electDistribution !== "--") distributions.push(`Élec. bord: ${nearest.electDistribution}%`);
    if (nearest.otherDistribution && nearest.otherDistribution !== "--") distributions.push(`Autres: ${nearest.otherDistribution}%`);
    
    if (distributions.length > 0) {
      console.log(`   ├─ Répartition éner.  : ${distributions.join(" | ")}`);
    }

    console.log(`   └─ Statut du trajet   : Données acquises`);
  }

  const selfGraph = energyData.selfGraph;
  if (selfGraph && selfGraph.energyConsumption && selfGraph.energyConsumption.length > 0) {
    console.log("\n📊 3. HISTORIQUE DE CONSOMMATION RÉCENTE :");
    const unit = selfGraph.energyConsumptionUnit ?? "kWh/100km";
    
    const totalDays = selfGraph.energyConsumption.length;
    selfGraph.energyConsumption.forEach((valStr, idx) => {
      const val = parseFloat(valStr);
      const dayOffset = totalDays - 1 - idx;
      const dayLabel = dayOffset === 0 ? "Aujourd'hui" : `Jour J-${dayOffset}`;
      const label = dayLabel.padEnd(11, ' ');
      
      if (!isNaN(val)) {
        // Création d'une barre horizontale simple
        const barLength = Math.round(val);
        const bar = "█".repeat(barLength);
        console.log(`   ├─ ${label} : ${valStr.padStart(5)} ${unit} [${bar.padEnd(20, ' ')}]`);
      } else {
        console.log(`   ├─ ${label} : ${valStr} ${unit}`);
      }
    });
    console.log(`   └─ Unité de mesure    : ${unit}`);
  }

  if (energyData.time) {
    const date = new Date(energyData.time * 1000);
    console.log(`\n⏰ Heure de mise à jour  : ${date.toLocaleString()}`);
  } else {
    console.log(`\n⏰ Heure de mise à jour  : Non disponible`);
  }
  console.log("\n==================================================");
}
