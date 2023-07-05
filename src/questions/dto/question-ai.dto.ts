export class QuestionAiDto {
  constructor(seq: number, question: string, options: string[]) {
    this.seq = seq;
    this.question = question;
    this.options = options;
  }

  seq: number;
  question: string;
  options: string[];
}
