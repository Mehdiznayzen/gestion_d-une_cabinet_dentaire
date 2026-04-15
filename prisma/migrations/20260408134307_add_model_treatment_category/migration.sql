-- AlterTable
ALTER TABLE "Patient" ADD COLUMN     "treatmentId" TEXT;

-- AddForeignKey
ALTER TABLE "Patient" ADD CONSTRAINT "Patient_treatmentId_fkey" FOREIGN KEY ("treatmentId") REFERENCES "TreatmentCategory"("id") ON DELETE SET NULL ON UPDATE CASCADE;
