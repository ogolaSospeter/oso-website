-- Create new JSON columns
ALTER TABLE "Job" ADD COLUMN "requirements_json" JSONB;
ALTER TABLE "Job" ADD COLUMN "qualifications_json" JSONB;
ALTER TABLE "Job" ADD COLUMN "responsibilities_json" JSONB;

-- Convert existing data to JSON
UPDATE "Job"
SET 
  "requirements_json" = CASE 
    WHEN "requirements" IS NOT NULL THEN "requirements"::jsonb 
    ELSE '[]'::jsonb 
  END,
  "qualifications_json" = CASE 
    WHEN "qualifications" IS NOT NULL THEN "qualifications"::jsonb 
    ELSE '[]'::jsonb 
  END,
  "responsibilities_json" = CASE 
    WHEN "responsibilities" IS NOT NULL THEN "responsibilities"::jsonb 
    ELSE '[]'::jsonb 
  END;

-- Drop old columns
ALTER TABLE "Job" DROP COLUMN "requirements";
ALTER TABLE "Job" DROP COLUMN "qualifications";
ALTER TABLE "Job" DROP COLUMN "responsibilities";

-- Rename new columns
ALTER TABLE "Job" RENAME COLUMN "requirements_json" TO "requirements";
ALTER TABLE "Job" RENAME COLUMN "qualifications_json" TO "qualifications";
ALTER TABLE "Job" RENAME COLUMN "responsibilities_json" TO "responsibilities"; 