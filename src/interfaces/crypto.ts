/**
 * Tables de décryptage et d'encryptage pour le protocole Bangcle.
 */
export interface BangcleTables {
  /** Table d'inversion des rondes (0x28000 octets) */
  inv_round: Buffer;
  /** Table d'inversion XOR (0x3C000 octets) */
  inv_xor: Buffer;
  /** Table d'inversion initiale (0x1000 octets) */
  inv_first: Buffer;
  /** Table des rondes (0x28000 octets) */
  round: Buffer;
  /** Table XOR (0x3C000 octets) */
  xor: Buffer;
  /** Table finale (0x1000 octets) */
  final: Buffer;
  /** Permutation de décryptage (8 octets) */
  perm_decrypt: Buffer;
  /** Permutation d'encryptage (8 octets) */
  perm_encrypt: Buffer;
}
