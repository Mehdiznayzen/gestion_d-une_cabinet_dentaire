-- CreateEnum
CREATE TYPE "PatientStatus" AS ENUM ('NOUVEAU', 'ACTIF', 'SUIVI', 'INACTIF');

-- AlterTable
ALTER TABLE "Patient" ADD COLUMN     "status" "PatientStatus" NOT NULL DEFAULT 'NOUVEAU';
