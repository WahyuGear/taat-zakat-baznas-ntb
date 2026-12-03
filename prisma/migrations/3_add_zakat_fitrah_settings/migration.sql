
-- Add Zakat Fitrah transaction details
ALTER TABLE "Donation"
ADD COLUMN "fitrahPeople" INTEGER,
ADD COLUMN "fitrahRate" INTEGER;

-- Create Zakat Fitrah tariff settings
CREATE TABLE "ZakatFitrahSetting" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "ratePerPerson" INTEGER NOT NULL DEFAULT 50000,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ZakatFitrahSetting_pkey" PRIMARY KEY ("id")
);
