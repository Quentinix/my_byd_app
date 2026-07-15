/**
 * Construit la chaîne de signature de l'API en triant les clés par ordre alphabétique
 * et en concaténant la clé secrète/le mot de passe MD5 à la fin.
 */
export function buildSignString(fields: Record<string, any>, passwordMD5: string): string {
  const keys = Object.keys(fields).sort();
  const joined = keys
    .map((key) => {
      const val = fields[key];
      return `${key}=${val === null || val === undefined ? "null" : val}`;
    })
    .join("&");
  return `${joined}&password=${passwordMD5}`;
}
