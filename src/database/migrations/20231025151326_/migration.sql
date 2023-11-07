-- AlterTable
ALTER TABLE `anamnesis` ADD COLUMN `explain` VARCHAR(1000) NULL;

-- AlterTable
ALTER TABLE `question` MODIFY `stem` VARCHAR(512) NOT NULL;

-- AlterTable
ALTER TABLE `tutor` ADD COLUMN `explain_more` VARCHAR(1000) NULL;
