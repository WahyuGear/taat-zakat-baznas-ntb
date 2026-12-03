import crypto from "crypto";

export function generateShortLinkCode() {
  const code = crypto.randomBytes(9).toString("base64url");

  const codeHash = crypto
    .createHash("sha256")
    .update(code)
    .digest("hex");

  return {
    code,
    codeHash,
  };
}

export function hashShortLinkCode(code: string) {
  return crypto
    .createHash("sha256")
    .update(code)
    .digest("hex");
}