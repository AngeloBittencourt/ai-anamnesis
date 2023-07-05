import { Module } from '@nestjs/common';
import { ChoicesService } from './choices.service';
import { PrismaModule } from 'src/database/prisma.module';
import { ChoicesController } from './choices.controller';
import { QuestionsService } from 'src/questions/questions.service';

@Module({
  imports: [PrismaModule],
  controllers: [ChoicesController],
  providers: [ChoicesService, QuestionsService],
})
export class ChoicesModule {}
