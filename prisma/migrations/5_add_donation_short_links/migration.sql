CREATE TABLE "DonationShortLink" (
    "id" TEXT NOT NULL,
    "codeHash" TEXT NOT NULL,
    "donationId" INTEGER NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DonationShortLink_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "DonationShortLink_codeHash_key"
ON "DonationShortLink"("codeHash");

CREATE INDEX "DonationShortLink_donationId_idx"
ON "DonationShortLink"("donationId");

CREATE INDEX "DonationShortLink_expiresAt_idx"
ON "DonationShortLink"("expiresAt");

ALTER TABLE "DonationShortLink"
ADD CONSTRAINT "DonationShortLink_donationId_fkey"
FOREIGN KEY ("donationId")
REFERENCES "Donation"("id")
ON DELETE CASCADE
ON UPDATE CASCADE;