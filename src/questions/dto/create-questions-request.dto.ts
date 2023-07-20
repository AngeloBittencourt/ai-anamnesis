import { IsNumber, IsOptional } from 'class-validator';

export class CreateQuestionsRequestDto {
  @IsOptional()
  @IsNumber()
  size: number;
}
