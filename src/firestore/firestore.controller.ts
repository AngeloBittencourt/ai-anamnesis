import { TestDocumentDto } from './dto/create-firestore.dto'
import { FirestoreTestService } from './firestore.service'
import { Controller, Post, Body } from '@nestjs/common'
import { ApiOperation, ApiTags } from '@nestjs/swagger'

@ApiTags('Firestore Teste')
@Controller('firestore')
export class FirestoreController {
  constructor(private readonly firestoreTestService: FirestoreTestService) {}

  @ApiOperation({ summary: 'Firestore controller test' })
  @Post('test')
  async createTestFirestore(@Body() data: string) {
    return await this.firestoreTestService.create(data)
  }
}
