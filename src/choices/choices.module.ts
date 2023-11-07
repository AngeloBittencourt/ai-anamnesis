import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/database/prisma.module';
import { QuestionsService } from 'src/questions/questions.service';
import { ChoicesController } from './choices.controller';
import { ChoicesService } from './choices.service';

@Module({
  imports: [PrismaModule],
  controllers: [ChoicesController],
  providers: [ChoicesService, QuestionsService],
})
export class ChoicesModule {}
