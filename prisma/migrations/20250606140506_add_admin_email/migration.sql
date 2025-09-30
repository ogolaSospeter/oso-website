-- AlterTable
ALTER TABLE "Admin" ADD COLUMN "email" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Admin_email_key" ON "Admin"("email");

-- Update existing admin user with email
UPDATE "Admin" SET "email" = 'admin@ososoftnova.com' WHERE "username" = 'Admin';

-- Add timestamp columns with default values
ALTER TABLE "Admin" 
ADD COLUMN "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP; 