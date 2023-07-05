/*
  Warnings:

  - Added the required column `age` to the `tutor` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `tutor` ADD COLUMN `age` INTEGER NOT NULL;
