export class QuestionAiDto {
  constructor(question: string, options: string[]) {
    this.question = question;
    this.options = options;
  }

  question: string;
  options: string[];
}
