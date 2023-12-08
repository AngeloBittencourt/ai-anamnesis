export class CreateChoiceDto {
  constructor(questionId: string, choiceText: string, aiQuestion: boolean) {
    this.questionId = questionId;
    this.choiceText = choiceText;
    this.aiQuestion = aiQuestion;
  }
  questionId: string;
  choiceText: string;
  aiQuestion: boolean;
}
