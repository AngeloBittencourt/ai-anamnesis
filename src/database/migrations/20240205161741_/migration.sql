-- DropForeignKey
ALTER TABLE `choice` DROP FOREIGN KEY `choice_question_id_fkey`;

-- AddForeignKey
ALTER TABLE `choice` ADD CONSTRAINT `choice_question_id_fkey` FOREIGN KEY (`question_id`) REFERENCES `question`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
