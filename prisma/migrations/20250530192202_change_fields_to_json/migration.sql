/*
  Warnings:

  - Made the column `requirements` on table `Job` required. This step will fail if there are existing NULL values in that column.
  - Made the column `qualifications` on table `Job` required. This step will fail if there are existing NULL values in that column.
  - Made the column `responsibilities` on table `Job` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Job" ALTER COLUMN "requirements" SET NOT NULL,
ALTER COLUMN "qualifications" SET NOT NULL,
ALTER COLUMN "responsibilities" SET NOT NULL;
