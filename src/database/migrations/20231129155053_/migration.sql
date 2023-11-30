-- AlterTable
ALTER TABLE `anamnesis` ADD COLUMN `purpose` VARCHAR(191) NULL,
    ADD COLUMN `whyBlock` VARCHAR(200) NULL,
    MODIFY `status` VARCHAR(191) NOT NULL DEFAULT 'DOING';

-- CreateTable
CREATE TABLE `user` (
    `user_id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(100) NOT NULL,
    `email` VARCHAR(100) NOT NULL,
    `image` VARCHAR(191) NULL,
    `googleId` VARCHAR(255) NOT NULL,

    PRIMARY KEY (`user_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `user_token` (
    `user_id` VARCHAR(191) NOT NULL,
    `token_id` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `user_token_token_id_key`(`token_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
