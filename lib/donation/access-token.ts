import crypto from "crypto";

export function generateDonationAccessToken() {
  const accessToken = crypto.randomBytes(32).toString("hex");

  const accessTokenHash = crypto
    .createHash("sha256")
    .update(accessToken)
    .digest("hex");

  return {
    accessToken,
    accessTokenHash,
  };
}

export function hashDonationAccessToken(accessToken: string) {
  return crypto
    .createHash("sha256")
    .update(accessToken)
    .digest("hex");
}