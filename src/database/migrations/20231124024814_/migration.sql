/*
  Warnings:

  - Added the required column `country` to the `language` table without a default value. This is not possible if the table is not empty.
  - Added the required column `language` to the `language` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `language` ADD COLUMN `country` VARCHAR(191) NOT NULL,
    ADD COLUMN `language` VARCHAR(191) NOT NULL;


