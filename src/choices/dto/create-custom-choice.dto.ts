import { ApiProperty } from '@nestjs/swagger';

export class CreateCustomChoiceDto {
  @ApiProperty()
  choiceText: string;

  @ApiProperty()
  aiQuestion: boolean;
}
