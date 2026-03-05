-- AlterTable
ALTER TABLE "WorkExperience" ADD COLUMN     "isCurrent" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "linkedinUrl" TEXT,
ADD COLUMN     "location" TEXT,
ADD COLUMN     "thumbnailUrl" TEXT,
ADD COLUMN     "websiteUrl" TEXT;
