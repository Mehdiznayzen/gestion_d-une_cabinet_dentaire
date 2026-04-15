-- CreateEnum
CREATE TYPE "TreatmentType" AS ENUM ('DETARTRAGE', 'EXTRACTION', 'CARIE', 'ORTHODONTIE', 'CONSULTATION', 'AUTRE');

-- AlterTable
ALTER TABLE "Patient" ADD COLUMN     "TreatmentType" "TreatmentType",
ADD COLUMN     "lastVisit" TIMESTAMP(3);
