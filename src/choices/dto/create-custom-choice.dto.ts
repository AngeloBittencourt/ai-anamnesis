import { ApiProperty } from '@nestjs/swagger'

export class CreateCustomChoiceDto {
  @ApiProperty()
  choiceText: string

  @ApiProperty({ example: false })
  aiQuestion: boolean
}

export class ChoseCustomChoiceDto {
  @ApiProperty({ example: ['a', 'b', 'c'] })
  choices: string[]
}
