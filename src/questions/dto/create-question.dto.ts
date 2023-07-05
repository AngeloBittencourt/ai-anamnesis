export class CreateQuestionDto {
  constructor(anamnesisId: string, stem: string) {
    this.anamnesisId = anamnesisId;
    this.stem = stem;
  }

  anamnesisId: string;
  stem: string;
}
