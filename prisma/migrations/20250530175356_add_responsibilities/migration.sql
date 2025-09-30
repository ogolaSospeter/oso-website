/*
  Warnings:

  - Added the required column `responsibilities` to the `Job` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Job` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Job" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "responsibilities" TEXT NOT NULL DEFAULT '[]',
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ALTER COLUMN "requirements" SET DATA TYPE TEXT,
ALTER COLUMN "qualifications" SET DATA TYPE TEXT,
ALTER COLUMN "status" SET DEFAULT 'active';

-- Remove the default values after adding the columns
ALTER TABLE "Job" ALTER COLUMN "responsibilities" DROP DEFAULT;
ALTER TABLE "Job" ALTER COLUMN "updatedAt" DROP DEFAULT;
