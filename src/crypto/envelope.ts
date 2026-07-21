import { BangcleCodec } from "./bangcle";

/**
 * Décode une enveloppe de réponse Bangcle, convertit le résultat en UTF-8,
 * supprime les espaces superflus et retire un éventuel préfixe 'F' parasite
 * devant un JSON valide (commençant par { ou [).
 *
 * @param codec L'instance de BangcleCodec à utiliser pour le décodage.
 * @param envelopeStr La chaîne chiffrée de l'enveloppe.
 * @returns La chaîne décodée et nettoyée.
 */
export function decodeResponseEnvelope(codec: BangcleCodec, envelopeStr: string): string {
  const decodedBuffer = codec.decodeEnvelope(envelopeStr);
  let decodedText = decodedBuffer.toString("utf-8").trim();

  // Enlever un préfixe stray 'F' devant un JSON valide ({ ou [)
  if (decodedText.startsWith("F{") || decodedText.startsWith("F[")) {
    decodedText = decodedText.substring(1);
  }

  return decodedText;
}
