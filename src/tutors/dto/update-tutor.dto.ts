import { ApiProperty } from '@nestjs/swagger';

export class UpdateTutorDto {
  @ApiProperty()
  avatar?: string;

  @ApiProperty()
  explainMore?: string;
}
