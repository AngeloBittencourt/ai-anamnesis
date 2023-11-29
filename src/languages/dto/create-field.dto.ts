import { ApiProperty } from '@nestjs/swagger';

export class CreateFieldDto {
  @ApiProperty()
  field: string;

  @ApiProperty()
  content: string;
}
