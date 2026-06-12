import { IsArray, IsNumber, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class AnswerDto {
    @IsNumber({}, { message: 'questionId debe ser un número' })
    questionId: number;

    @IsNumber({}, { message: 'selectedOption debe ser un número' })
    selectedOption: number;
}

export class SubmitActivityDto {
    @IsNumber({}, { message: 'activityId debe ser un número' })
    activityId: number;

    @IsArray({ message: 'Las respuestas deben ser un array' })
    @ValidateNested({ each: true })
    @Type(() => AnswerDto)
    answers: AnswerDto[];
}