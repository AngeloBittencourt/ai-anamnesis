import { ApiProperty } from '@nestjs/swagger'
import { IPromptField } from 'src/prompts/interfaces/prompt.interface'

export class CreateFieldDto {
  @ApiProperty()
  field: string

  @ApiProperty()
  content: string
}

export class TranslationDto {
  language: string
  prompt: IPromptField
}
