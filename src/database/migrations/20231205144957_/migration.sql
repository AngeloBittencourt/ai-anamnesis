/*
  Warnings:

  - Added the required column `keywords` to the `tutor` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `tutor` ADD COLUMN `keywords` VARCHAR(512) NOT NULL;
