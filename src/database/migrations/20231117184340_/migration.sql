/*
  Warnings:

  - You are about to alter the column `field` on the `language_fields` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `VarChar(100)`.

*/
-- AlterTable
ALTER TABLE `language_fields` MODIFY `field` VARCHAR(100) NOT NULL,
    MODIFY `content` VARCHAR(500) NOT NULL;
