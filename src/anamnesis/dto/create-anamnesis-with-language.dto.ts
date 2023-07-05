export class CreateAnamnesisWithLanguageDto {
  constructor(problem: string, languageId: string) {
    this.problem = problem;
    this.languageId = languageId;
  }

  problem: string;
  languageId: string;
}
