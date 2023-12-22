import { ApiProperty } from '@nestjs/swagger'

export class UpdatePromptsDto {
  @ApiProperty()
  id: number

  @ApiProperty()
  json: string

  @ApiProperty()
  context: string

  @ApiProperty()
  request: string

  @ApiProperty()
  complement: string
}
