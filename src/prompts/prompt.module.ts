import { PromptService } from './prompt.service'
import { PromptRepository } from './prompt.repository'
import { Module } from '@nestjs/common'
import { PrismaModule } from 'src/database/prisma.module'

@Module({
  imports: [PrismaModule],
  providers: [PromptRepository, PromptService]
})
export class PromptsModule {}
