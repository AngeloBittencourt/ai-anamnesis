import { ApiProperty } from '@nestjs/swagger'

export class UpdateAnamnesisDto {
  @ApiProperty()
  additionalInformation?: string

  @ApiProperty()
  tutorId?: string

  @ApiProperty()
  duration?: number

  @ApiProperty()
  classes?: number

  @ApiProperty()
  explain?: string

  @ApiProperty()
  purpose?: string

  @ApiProperty()
  country?: string

  @ApiProperty()
  title?: string

  @ApiProperty()
  promise?: string

  status?: string
}
