import { ApiProperty } from '@nestjs/swagger'

export class GetPromptDto {
  @ApiProperty()
  routine: string

  @ApiProperty()
  method: string
}
