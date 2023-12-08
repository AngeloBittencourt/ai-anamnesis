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

export class CreateAnamnesisWithTokenDto {
  constructor(problem: string, languageId: string, tokenId: string) {
    this.problem = problem;
    this.languageId = languageId;
    this.tokenId = tokenId;
  }

  @ApiProperty()
  problem: string;

  @ApiProperty()
  tokenId: string;

  @ApiProperty()
  languageId: string;
}
