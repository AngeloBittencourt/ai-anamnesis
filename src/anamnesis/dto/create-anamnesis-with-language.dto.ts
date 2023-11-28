import { ApiProperty } from '@nestjs/swagger';

export class CreateAnamnesisWithLanguageDto {
  constructor(problem: string, languageId: string) {
    this.problem = problem;
    this.languageId = languageId;
  }

  @ApiProperty()
  problem: string;

  @ApiProperty()
  tokenId: string;

  @ApiProperty()
  languageId: string;
}
