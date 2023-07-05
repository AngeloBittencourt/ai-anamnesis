import { Module } from '@nestjs/common';
import { AiInterfaceModule } from 'src/ai-interface/ai-interface.module';
import { AnamnesisService } from './anamnesis.service';
import { AnamnesisController } from './anamnesis.controller';
import { PrismaModule } from 'src/database/prisma.module';
import { AiInterfaceService } from 'src/ai-interface/ai-interface.service';
import { LanguagesModule } from 'src/languages/languages.module';
import { LanguagesService } from 'src/languages/languages.service';
import { AnamnesisAiService } from './anamnesis-ai.service';

@Module({
  imports: [PrismaModule, AiInterfaceModule, LanguagesModule],
  controllers: [AnamnesisController],
  providers: [
    AnamnesisService,
    AiInterfaceService,
    AnamnesisAiService,
    LanguagesService,
  ],
})
export class AnamnesisModule {}
