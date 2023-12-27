import { HttpModule } from '@nestjs/axios'
import { Module } from '@nestjs/common'
import { AiInterfaceService } from './ai-interface.service'

@Module({
  providers: [AiInterfaceService],
  imports: [HttpModule]
})
export class AiInterfaceModule {}
