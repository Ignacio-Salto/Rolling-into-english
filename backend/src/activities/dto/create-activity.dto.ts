import { IsNumber, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class QuestionDto {
    question: string;
    options: string[];
    correctAnswer: number;
}

export class CreateActivityDto {
    @IsNumber()
    minScore: number;

    @IsNumber()
    videoId: number;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => QuestionDto)
    questions: QuestionDto[];
}