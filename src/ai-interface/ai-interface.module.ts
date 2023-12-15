import { Module } from '@nestjs/common'
import { AiInterfaceService } from './ai-interface.service'

@Module({
  providers: [AiInterfaceService],
})
export class AiInterfaceModule {}
