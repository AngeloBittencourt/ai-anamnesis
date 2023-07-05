/*
  Warnings:

  - Added the required column `anamnesis_id` to the `tutor` table without a default value. This is not possible if the table is not empty.
  - Added the required column `gender` to the `tutor` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `tutor` ADD COLUMN `anamnesis_id` VARCHAR(191) NOT NULL,
    ADD COLUMN `gender` VARCHAR(191) NOT NULL;
