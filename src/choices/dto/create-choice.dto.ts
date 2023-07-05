export class CreateChoiceDto {
  constructor(questionId: string, choiceText: string) {
    this.questionId = questionId;
    this.choiceText = choiceText;
  }
  questionId: string;
  choiceText: string;
}
