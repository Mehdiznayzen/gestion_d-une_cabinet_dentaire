/*
  Warnings:

  - You are about to drop the column `treatment` on the `Appointment` table. All the data in the column will be lost.
  - You are about to drop the column `treatmentType` on the `Patient` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "TreatmentStatus" AS ENUM ('PLANNED', 'IN_PROGRESS', 'COMPLETED');

-- AlterTable
ALTER TABLE "Appointment" DROP COLUMN "treatment";

-- AlterTable
ALTER TABLE "Patient" DROP COLUMN "treatmentType";

-- DropEnum
DROP TYPE "TreatmentType";

-- CreateTable
CREATE TABLE "TreatmentCategory" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "defaultCost" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TreatmentCategory_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TreatmentCategory_name_key" ON "TreatmentCategory"("name");
