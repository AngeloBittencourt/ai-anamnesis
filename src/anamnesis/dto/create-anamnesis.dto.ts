import { ApiProperty } from '@nestjs/swagger';

export class CreateAnamnesisDto {
  @ApiProperty()
  problem: string;

  @ApiProperty()
  language: string;
}
