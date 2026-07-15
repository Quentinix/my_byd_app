import * as fs from "fs";
import * as path from "path";

export interface BangcleTables {
  inv_round: Buffer;   // 0x28000 bytes
  inv_xor: Buffer;     // 0x3C000 bytes
  inv_first: Buffer;   // 0x1000 bytes
  round: Buffer;       // 0x28000 bytes
  xor: Buffer;         // 0x3C000 bytes
  final: Buffer;       // 0x1000 bytes
  perm_decrypt: Buffer;// 8 bytes
  perm_encrypt: Buffer;// 8 bytes
}

const TABLE_SPECS = [
  { name: "inv_round", length: 0x28000 },
  { name: "inv_xor", length: 0x3C000 },
  { name: "inv_first", length: 0x1000 },
  { name: "round", length: 0x28000 },
  { name: "xor", length: 0x3C000 },
  { name: "final", length: 0x1000 },
  { name: "perm_decrypt", length: 8 },
  { name: "perm_encrypt", length: 8 },
];

const HEADER_SIZE = 4 + 2 + 2; // Magic (BGTB) + Version + Table Count
const INDEX_ENTRY_SIZE = 4 + 4; // Offset + Length
const INDEX_SIZE = 8 * INDEX_ENTRY_SIZE;

function loadTablesFromBin(data: Buffer): BangcleTables {
  if (data.length < HEADER_SIZE + INDEX_SIZE) {
    throw new Error("Table file too short");
  }

  const magic = data.subarray(0, 4).toString("ascii");
  if (magic !== "BGTB") {
    throw new Error(`Bad magic: expected BGTB, got ${magic}`);
  }

  const version = data.readUInt16LE(4);
  if (version !== 1) {
    throw new Error(`Unsupported table version: ${version}`);
  }

  const count = data.readUInt16LE(6);
  if (count !== 8) {
    throw new Error(`Expected 8 tables, got ${count}`);
  }

  const tables: Buffer[] = [];
  for (let i = 0; i < count; i++) {
    const idxOffset = HEADER_SIZE + i * INDEX_ENTRY_SIZE;
    const offset = data.readUInt32LE(idxOffset);
    const length = data.readUInt32LE(idxOffset + 4);
    
    const spec = TABLE_SPECS[i];
    if (length !== spec.length) {
      throw new Error(`Table ${spec.name}: expected ${spec.length} bytes, got ${length}`);
    }
    if (offset + length > data.length) {
      throw new Error(`Table ${spec.name}: data extends beyond file`);
    }
    
    tables.push(data.subarray(offset, offset + length));
  }

  return {
    inv_round: tables[0],
    inv_xor: tables[1],
    inv_first: tables[2],
    round: tables[3],
    xor: tables[4],
    final: tables[5],
    perm_decrypt: tables[6],
    perm_encrypt: tables[7],
  };
}

function prepareAesMatrix(inputBlock: Buffer | Uint8Array, output: Uint8Array): void {
  for (let col = 0; col < 4; col++) {
    for (let row = 0; row < 4; row++) {
      output[col * 8 + row] = inputBlock[col + row * 4];
    }
  }
}

function decryptBlockAuth(tables: BangcleTables, block: Buffer | Uint8Array, roundStart = 1): Buffer {
  const state = new Uint8Array(32);
  const temp64 = Buffer.alloc(64);
  const tmp32 = new Uint8Array(32);
  const output = new Uint8Array(16);

  prepareAesMatrix(block, state);
  const param3 = roundStart;

  for (let rnd = 9; rnd > Math.max(0, param3 - 1); rnd--) {
    const l_var21 = rnd * 4;
    let perm_ptr = 0;

    for (let i = 0; i < 4; i++) {
      const b_var3 = tables.perm_decrypt[perm_ptr];
      const l_var16 = i * 8;
      const base = i * 16;

      for (let j = 0; j < 4; j++) {
        const u_var7 = (b_var3 + j) & 3;
        const byte_val = state[l_var16 + u_var7];
        const idx = byte_val + (i + (l_var21 + u_var7) * 4) * 256;
        const value = tables.inv_round.readUInt32LE(idx * 4);
        temp64.writeUInt32LE(value, base + j * 4);
      }
      perm_ptr += 2;
    }

    let i_var15 = 1;
    for (let l_var21_xor = 0; l_var21_xor < 4; l_var21_xor++) {
      let pb_var18_offset = l_var21_xor;

      for (let l_var9_xor = 0; l_var9_xor < 4; l_var9_xor++) {
        const local10 = temp64[pb_var18_offset];
        let u_var6 = local10 & 0xf;
        let u_var26 = local10 & 0xf0;

        const local_f0 = temp64[pb_var18_offset + 0x10];
        const local_f1 = temp64[pb_var18_offset + 0x20];
        const local_f2 = temp64[pb_var18_offset + 0x30];

        const l_var2 = l_var9_xor * 0x18 + rnd * 0x60;
        let i_var25 = i_var15;

        for (let l_var16_inner = 0; l_var16_inner < 3; l_var16_inner++) {
          let b_var3_inner = 0;
          if (l_var16_inner === 0) {
            b_var3_inner = local_f0;
          } else if (l_var16_inner === 1) {
            b_var3_inner = local_f1;
          } else {
            b_var3_inner = local_f2;
          }

          const u_var1 = (b_var3_inner << 4) & 0xff;
          const u_var27 = u_var6 | u_var1;
          u_var26 = ((u_var26 >> 4) | ((b_var3_inner >> 4) << 4)) & 0xff;

          const idx1 = (l_var2 + (i_var25 - 1)) * 0x100 + u_var27;
          u_var6 = tables.inv_xor[idx1] & 0xf;

          const idx2 = (l_var2 + i_var25) * 0x100 + u_var26;
          const b_var3_new = tables.inv_xor[idx2];
          u_var26 = (b_var3_new & 0xf) << 4;
          i_var25 += 2;
        }

        state[l_var9_xor + l_var21_xor * 8] = (u_var26 | u_var6) & 0xff;
        pb_var18_offset += 4;
      }
      i_var15 += 6;
    }
  }

  if (param3 === 1) {
    tmp32.set(state.subarray(0, 32));
    let u_var8 = 1;
    let u_var10 = 3;
    let u_var12 = 2;

    for (let row = 0; row < 4; row++) {
      const idx0 = tmp32[row] + row * 0x400;
      state[row] = tables.inv_first[idx0];

      const row1 = u_var10 & 3;
      const idx1 = tmp32[8 + row1] + row1 * 0x400 + 0x100;
      state[8 + row] = tables.inv_first[idx1];

      const row2 = u_var12 & 3;
      const idx2 = tmp32[0x10 + row2] + row2 * 0x400 + 0x200;
      state[0x10 + row] = tables.inv_first[idx2];

      const row3 = u_var8 & 3;
      const idx3 = tmp32[0x18 + row3] + row3 * 0x400 + 0x300;
      state[0x18 + row] = tables.inv_first[idx3];

      u_var8 += 1;
      u_var10 += 1;
      u_var12 += 1;
    }
  }

  for (let col = 0; col < 4; col++) {
    for (let row = 0; row < 4; row++) {
      output[col + row * 4] = state[col * 8 + row];
    }
  }

  return Buffer.from(output);
}

function encryptBlockAuth(tables: BangcleTables, block: Buffer | Uint8Array, roundEnd = 10): Buffer {
  const state = new Uint8Array(32);
  const temp64 = Buffer.alloc(64);
  const tmp32 = new Uint8Array(32);
  const output = new Uint8Array(16);

  prepareAesMatrix(block, state);
  const param3 = roundEnd;

  const rounds = Math.min(9, Math.max(0, param3));
  for (let rnd = 0; rnd < rounds; rnd++) {
    const l_var21 = rnd * 4;
    let perm_ptr = 0;

    for (let i = 0; i < 4; i++) {
      const b_var4 = tables.perm_encrypt[perm_ptr];
      const l_var16 = i * 8;
      const base = i * 16;

      for (let j = 0; j < 4; j++) {
        const u_var8 = (b_var4 + j) & 3;
        const byte_val = state[l_var16 + u_var8];
        const idx = byte_val + (i + (l_var21 + u_var8) * 4) * 256;
        const value = tables.round.readUInt32LE(idx * 4);
        temp64.writeUInt32LE(value, base + j * 4);
      }
      perm_ptr += 2;
    }

    let i_var16 = 1;
    for (let l_var22 = 0; l_var22 < 4; l_var22++) {
      let pb_var19_offset = l_var22;

      for (let l_var10 = 0; l_var10 < 4; l_var10++) {
        const local10 = temp64[pb_var19_offset];
        let u_var7 = local10 & 0xf;
        let u_var26 = local10 & 0xf0;

        const local_f0 = temp64[pb_var19_offset + 0x10];
        const local_f1 = temp64[pb_var19_offset + 0x20];
        const local_f2 = temp64[pb_var19_offset + 0x30];

        const l_var2 = l_var10 * 0x18 + rnd * 0x60;
        let i_var25 = i_var16;

        for (let l_var17 = 0; l_var17 < 3; l_var17++) {
          let b_var4_inner = 0;
          if (l_var17 === 0) {
            b_var4_inner = local_f0;
          } else if (l_var17 === 1) {
            b_var4_inner = local_f1;
          } else {
            b_var4_inner = local_f2;
          }

          const u_var1 = (b_var4_inner << 4) & 0xff;
          const u_var27 = u_var7 | u_var1;
          u_var26 = ((u_var26 >> 4) | ((b_var4_inner >> 4) << 4)) & 0xff;

          const idx1 = (l_var2 + (i_var25 - 1)) * 0x100 + u_var27;
          u_var7 = tables.xor[idx1] & 0xf;

          const idx2 = (l_var2 + i_var25) * 0x100 + u_var26;
          const b_var4_new = tables.xor[idx2];
          u_var26 = (b_var4_new & 0xf) << 4;
          i_var25 += 2;
        }

        state[l_var10 + l_var22 * 8] = (u_var26 | u_var7) & 0xff;
        pb_var19_offset += 4;
      }
      i_var16 += 6;
    }
  }

  if (param3 === 10) {
    tmp32.set(state.subarray(0, 32));
    let u_var13 = 3;
    let u_var9 = 2;
    let u_var11 = 1;
    let u_var8_enc = 0;

    for (let row = 0; row < 4; row++) {
      const row0 = (u_var8_enc + row) & 3;
      state[row] = tables.final[tmp32[row0] + row0 * 0x400];

      const row1 = (u_var11 + row) & 3;
      state[8 + row] = tables.final[tmp32[8 + row1] + row1 * 0x400 + 0x100];

      const row2 = (u_var9 + row) & 3;
      state[0x10 + row] = tables.final[tmp32[0x10 + row2] + row2 * 0x400 + 0x200];

      const row3 = (u_var13 + row) & 3;
      state[0x18 + row] = tables.final[tmp32[0x18 + row3] + row3 * 0x400 + 0x300];
    }
  }

  for (let col = 0; col < 4; col++) {
    for (let row = 0; row < 4; row++) {
      output[col + row * 4] = state[col * 8 + row];
    }
  }

  return Buffer.from(output);
}

function decryptCbc(tables: BangcleTables, data: Buffer, iv: Buffer): Buffer {
  if (data.length % 16 !== 0) {
    throw new Error(`Ciphertext length ${data.length} is not a multiple of 16`);
  }
  if (iv.length !== 16) {
    throw new Error(`IV must be 16 bytes, got ${iv.length}`);
  }

  const result = Buffer.alloc(data.length);
  let prev = Buffer.from(iv);

  for (let offset = 0; offset < data.length; offset += 16) {
    const block = data.subarray(offset, offset + 16);
    const decrypted = decryptBlockAuth(tables, block, 1);
    
    for (let i = 0; i < 16; i++) {
      decrypted[i] ^= prev[i];
    }
    result.set(decrypted, offset);
    prev = Buffer.from(block);
  }

  return result;
}

function encryptCbc(tables: BangcleTables, data: Buffer, iv: Buffer): Buffer {
  if (data.length % 16 !== 0) {
    throw new Error(`Plaintext length ${data.length} is not a multiple of 16`);
  }
  if (iv.length !== 16) {
    throw new Error(`IV must be 16 bytes, got ${iv.length}`);
  }

  const result = Buffer.alloc(data.length);
  let prev = Buffer.from(iv);

  for (let offset = 0; offset < data.length; offset += 16) {
    const block = Buffer.alloc(16);
    block.set(data.subarray(offset, offset + 16));
    
    for (let i = 0; i < 16; i++) {
      block[i] ^= prev[i];
    }
    const encrypted = encryptBlockAuth(tables, block, 10);
    result.set(encrypted, offset);
    prev = Buffer.from(encrypted);
  }

  return result;
}

function addPkcs7(buffer: Buffer): Buffer {
  const padLength = 16 - (buffer.length % 16);
  const padded = Buffer.alloc(buffer.length + padLength);
  padded.set(buffer);
  padded.fill(padLength, buffer.length);
  return padded;
}

function stripPkcs7(buffer: Buffer): Buffer {
  const padLength = buffer[buffer.length - 1];
  if (padLength < 1 || padLength > 16) {
    throw new Error(`Invalid PKCS7 padding length: ${padLength}`);
  }
  for (let i = buffer.length - padLength; i < buffer.length; i++) {
    if (buffer[i] !== padLength) {
      throw new Error("Invalid PKCS7 padding structure");
    }
  }
  return buffer.subarray(0, buffer.length - padLength);
}

export class BangcleCodec {
  private tables: BangcleTables | null = null;
  private tablesPath: string;

  constructor(tablesPath?: string) {
    this.tablesPath = tablesPath || path.join(__dirname, "../../assets/bangcle_tables.bin");
  }

  public loadTables(): BangcleTables {
    if (this.tables) {
      return this.tables;
    }
    if (!fs.existsSync(this.tablesPath)) {
      throw new Error(`Fichier de tables introuvable : ${this.tablesPath}`);
    }
    const data = fs.readFileSync(this.tablesPath);
    this.tables = loadTablesFromBin(data);
    return this.tables;
  }

  private normaliseEnvelopeInput(envelope: string): string {
    let cleaned = envelope.replace(/[\s\t\n\r]/g, "").trim();
    // Normalisation base64 URL-safe
    cleaned = cleaned.replace(/-/g, "+").replace(/_/g, "/");

    if (!cleaned) {
      throw new Error("L'enveloppe Bangcle est vide");
    }
    if (!cleaned.startsWith("F")) {
      throw new Error('L\'enveloppe Bangcle doit commencer par "F"');
    }

    cleaned = cleaned.substring(1); // Enlever le préfixe 'F'
    const remainder = cleaned.length % 4;
    if (remainder !== 0) {
      cleaned += "=".repeat(4 - remainder);
    }

    return cleaned;
  }

  public encodeEnvelope(plaintext: string | Buffer): string {
    const tables = this.loadTables();
    const plainBytes = typeof plaintext === "string" ? Buffer.from(plaintext, "utf-8") : plaintext;
    const padded = addPkcs7(plainBytes);
    const zeroIv = Buffer.alloc(16, 0);
    const ciphertext = encryptCbc(tables, padded, zeroIv);
    return "F" + ciphertext.toString("base64");
  }

  public decodeEnvelope(envelope: string): Buffer {
    const tables = this.loadTables();
    const b64Payload = this.normaliseEnvelopeInput(envelope);
    
    const ciphertext = Buffer.from(b64Payload, "base64");
    if (ciphertext.length === 0) {
      throw new Error("Le texte chiffré Bangcle est vide");
    }
    if (ciphertext.length % 16 !== 0) {
      throw new Error(`La longueur du texte chiffré Bangcle (${ciphertext.length}) n'est pas un multiple de 16`);
    }

    const zeroIv = Buffer.alloc(16, 0);
    const plaintext = decryptCbc(tables, ciphertext, zeroIv);
    return stripPkcs7(plaintext);
  }
}
