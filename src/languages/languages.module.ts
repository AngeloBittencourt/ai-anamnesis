import { Module } from '@nestjs/common';
import { LanguagesService } from './languages.service';
import { PrismaModule } from 'src/database/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [LanguagesService],
})
export class LanguagesModule {}
