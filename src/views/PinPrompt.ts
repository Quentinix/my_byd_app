import { ConsoleView } from "./ConsoleView";

/**
 * Demande le code PIN de contrôle BYD à l'utilisateur et le valide.
 * @param view L'instance de la vue console.
 * @returns Le code PIN valide nettoyé de ses espaces, ou null si invalide.
 */
export async function askControlPin(view: ConsoleView): Promise<string | null> {
  const pin = await view.askQuestion("👉 Saisissez votre PIN de contrôle BYD (4-6 chiffres) : ", true);
  if (!pin || pin.trim().length < 4) {
    view.showError("❌ Erreur : Code PIN invalide.");
    return null;
  }
  return pin.trim();
}
