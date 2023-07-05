/*
  Warnings:

  - You are about to drop the column `skipped` on the `choice` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[languageShortCode]` on the table `language` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `choice` DROP COLUMN `skipped`;

-- AlterTable
ALTER TABLE `question` ADD COLUMN `answered` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `skipped` BOOLEAN NOT NULL DEFAULT false;

-- CreateIndex
CREATE UNIQUE INDEX `language_languageShortCode_key` ON `language`(`languageShortCode`);
