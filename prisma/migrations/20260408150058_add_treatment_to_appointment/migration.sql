-- DropIndex
DROP INDEX "Appointment_date_idx";

-- DropIndex
DROP INDEX "Appointment_patientId_idx";

-- AlterTable
ALTER TABLE "Appointment" ADD COLUMN     "treatmentId" TEXT;

-- AddForeignKey
ALTER TABLE "Appointment" ADD CONSTRAINT "Appointment_treatmentId_fkey" FOREIGN KEY ("treatmentId") REFERENCES "TreatmentCategory"("id") ON DELETE SET NULL ON UPDATE CASCADE;
