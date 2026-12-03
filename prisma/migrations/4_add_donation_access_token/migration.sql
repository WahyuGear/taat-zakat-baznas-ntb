ALTER TABLE "Donation"
ADD COLUMN "accessTokenHash" TEXT;

CREATE UNIQUE INDEX "Donation_accessTokenHash_key"
ON "Donation"("accessTokenHash");