/*
  Warnings:

  - You are about to drop the column `language_short_code` on the `language` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[tld]` on the table `language` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `tld` to the `language` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX `language_language_short_code_key` ON `language`;

-- AlterTable
ALTER TABLE `anamnesis` ADD COLUMN `token_id` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `choice` ADD COLUMN `ai_question` BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE `language` DROP COLUMN `language_short_code`,
    ADD COLUMN `tld` VARCHAR(191) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `language_tld_key` ON `language`(`tld`);


INSERT INTO `language` (id, tld, language_description, country, language) VALUES
  (1, 'es-AR', 'Español de Argentina', 'Argentina', 'Español'),
  (2, 'en-AU', 'Australia English', 'Australia', 'English'),
  (3, 'nl-BE', 'Nederlands van België', 'België', 'Nederlands'),
  (4, 'fr-BE', 'Français de Belgique', 'Belgique', 'Français'),
  (5, 'pt-BR', 'Português do Brasil', 'Brasil', 'Português'),
  (6, 'en-CA', 'Canadian English', 'Canada', 'English'),
  (7, 'fr-CA', 'Français du Canada', 'Canada', 'Français'),
  (8, 'es-CL', 'Español de Chile', 'Chile', 'Español'),
  (9, 'es-CO', 'Español de Colombia', 'Colombia', 'Español'),
  (10, 'de-DE', 'Deutschland Deutsch', 'Deutschland', 'Deutsch'),
  (11, 'es-ES', 'Español de España', 'España', 'Español'),
  (12, 'es-US', 'Español de Estados Unidos', 'Estados Unidos', 'Español'),
  (13, 'fr-FR', 'Français de France', 'France', 'Français'),
  (14, 'en-HK', 'Hong Kong English', 'Hong Kong', 'English'),
  (15, 'en-IN', 'India English', 'India', 'English'),
  (16, 'hi-IN', 'हिंदी भारत में', 'India', 'हिंदी'),
  (17, 'en-IE', 'Ireland English', 'Ireland', 'English'),
  (18, 'en-IL', 'Israel English', 'Israel', 'English'),
  (19, 'it-IT', 'Italiano dItalia', 'Italia', 'Italiano'),
  (20, 'en-MY', 'Malaysia English', 'Malaysia', 'English'),
  (21, 'es-MX', 'Español de México', 'México', 'Español'),
  (22, 'nl-NL', 'Nederlands van Nederland', 'Nederland', 'Nederlands'),
  (23, 'en-NZ', 'New Zealand English', 'New Zealand', 'English'),
  (24, 'de-AT', 'Deutsch von Österreich', 'Österreich', 'Deutsch'),
  (25, 'en-PK', 'Pakistan English', 'Pakistan', 'English'),
  (26, 'es-PE', 'Español de Perú', 'Perú', 'Español'),
  (27, 'en-PH', 'Philippines English', 'Philippines', 'English'),
  (28, 'pl-PL', 'Polski z Polski', 'Polska', 'Polski'),
  (29, 'pt-PT', 'Português de Portugal', 'Portugal', 'Português'),
  (30, 'de-CH', 'Deutsch von der Schweiz', 'Schweiz', 'Deutsch'),
  (31, 'en-SG', 'Singapore English', 'Singapore', 'English'),
  (32, 'en-ZA', 'South Africa English', 'South Africa', 'English'),
  (33, 'fr-CH', 'Suisse Français', 'Suisse', 'Français'),
  (34, 'it-CH', 'Italiano della Svizzera', 'Svizzera', 'Italiano'),
  (35, 'tr-TR', 'Türkiye Türkçe', 'Türkiye', 'Türkçe'),
  (36, 'en-AE', 'United Arab Emirates English', 'United Arab Emirates', 'English'),
  (37, 'en-GB', 'United Kingdom English', 'United Kingdom', 'English'),
  (38, 'en-US', 'United States English', 'United States', 'English'),
  (39, 'es-VE', 'Español de Venezuela', 'Venezuela', 'Español'),
  (40, 'el-GR', 'Ελληνικά της Ελλάδας', 'Ελλάδα', 'Ελληνικά'),
  (41, 'ar-AE', 'العربية في الإمارات العربية المتحدة', 'الإمارات العربية المتحدة', 'اللغة العربية'),
  (42, 'ko-KR', '한국어의 대한민국', '대한민국', '한국어'),
  (43, 'zh-TW', '繁體中文的台灣', '台灣', '繁體中文'),
  (44, 'zh-SG', '简体中文 新加坡', '新加坡', '简体中文'),
  (45, 'ja-JP', '日本語 日本', '日本', '日本語'),
  (46, 'zh-HK', '繁體中文的香港', '香港', '繁體中文'),
  (47, 'ru-RU', 'Русский в России', 'Россия', 'Русский'),
  (48, 'ar-SA', 'العربية في المملكة العربية السعودية', 'المملكة العربية السعودية', 'العربية'),
  (49, 'zh-CN', '普通话（中文） 中国', '中国', '普通话'),
  (50, 'uk-UA', 'Українська України', 'Україна', 'Українська'),
  (51, 'th-TH', 'ไทย ไทย', 'ไทย', 'ภาษาไทย'),
  (52, 'he-IL', 'עברית בישראל', 'ישראל', 'עברית');
