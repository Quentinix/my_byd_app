import { md5Hex } from "../crypto/hashing";

export class Session {
  public user_id: string;
  public sign_token: string;
  public encry_token: string;

  constructor(user_id: string, sign_token: string, encry_token: string) {
    this.user_id = user_id;
    this.sign_token = sign_token;
    this.encry_token = encry_token;
  }

  public contentKey(): string {
    return md5Hex(this.encry_token);
  }

  public signKey(): string {
    return md5Hex(this.sign_token);
  }
}
