import { IsNumber, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class AnswerDto {
    @IsNumber()
    questionId: number;

    @IsNumber()
    answer: number;
}

export class SubmitActivityDto {
    @IsNumber()
    userId: number;

    @IsNumber()
    activityId: number;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => AnswerDto)
    answers: AnswerDto[];
}