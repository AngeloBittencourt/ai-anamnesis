-- AlterTable
ALTER TABLE `anamnesis` ADD COLUMN `title` VARCHAR(300) NULL,
    MODIFY `duration` INTEGER NOT NULL DEFAULT 4;

-- AlterTable
ALTER TABLE `language` ADD COLUMN `version` VARCHAR(191) NULL;
