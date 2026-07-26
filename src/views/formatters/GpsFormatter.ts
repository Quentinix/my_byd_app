import { VehicleGpsData } from "../../interfaces/telemetry";

/**
 * Formate et affiche dans la console les coordonnées GPS du véhicule.
 */
export function formatGpsData(gpsData: VehicleGpsData): void {
  console.log("\n==================================================");
  console.log("=== 🗺️  DONNÉES DE LOCALISATION (GPS) ===");
  console.log("==================================================");
  
  const res = gpsData.res;
  if (res !== undefined) {
    console.log(`   ├─ Statut du signal   : ${res === 2 ? "Signal acquis 🟢" : `Code statut ${res} 🟡`}`);
  }

  const data = gpsData.data;
  if (data) {
    if (data.latitude !== undefined && data.longitude !== undefined) {
      console.log(`   ├─ Coordonnées (Lat/Lon): ${data.latitude}, ${data.longitude}`);
      console.log(`   ├─ Lien Google Maps   : https://www.google.com/maps?q=${data.latitude},${data.longitude}`);
    }
    if (data.direction !== undefined) {
      let cardinal = "";
      const d = data.direction;
      if (d >= 337.5 || d < 22.5) cardinal = "Nord ⬆️";
      else if (d >= 22.5 && d < 67.5) cardinal = "Nord-Est ↗️";
      else if (d >= 67.5 && d < 112.5) cardinal = "Est ➡️";
      else if (d >= 112.5 && d < 157.5) cardinal = "Sud-Est ↘️";
      else if (d >= 157.5 && d < 202.5) cardinal = "Sud ⬇️";
      else if (d >= 202.5 && d < 247.5) cardinal = "Sud-Ouest ↙️";
      else if (d >= 247.5 && d < 292.5) cardinal = "Ouest ⬅️";
      else if (d >= 292.5 && d < 337.5) cardinal = "Nord-Ouest ↖️";
      console.log(`   ├─ Direction / Cap    : ${d}° (${cardinal})`);
    }
    if (data.gpsTimeStamp !== undefined) {
      const date = new Date(data.gpsTimeStamp * 1000);
      console.log(`   └─ Heure du relevé    : ${date.toLocaleString()}`);
    } else {
      console.log(`   └─ Heure du relevé    : Non disponible`);
    }
  } else {
    console.log("   └─ Aucune donnée GPS disponible.");
  }
  console.log("\n==================================================");
}
