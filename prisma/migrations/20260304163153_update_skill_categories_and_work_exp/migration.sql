-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "SkillCategory" ADD VALUE 'LANGUAGE';
ALTER TYPE "SkillCategory" ADD VALUE 'FULLSTACK';
ALTER TYPE "SkillCategory" ADD VALUE 'MOBILE';
ALTER TYPE "SkillCategory" ADD VALUE 'CLOUD';
ALTER TYPE "SkillCategory" ADD VALUE 'TESTING';
ALTER TYPE "SkillCategory" ADD VALUE 'DESIGN';
ALTER TYPE "SkillCategory" ADD VALUE 'AI_ML';
ALTER TYPE "SkillCategory" ADD VALUE 'CMS';
ALTER TYPE "SkillCategory" ADD VALUE 'SECURITY';
