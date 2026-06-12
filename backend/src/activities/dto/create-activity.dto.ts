import {
    IsArray,
    IsNumber,
    IsString,
    IsOptional,
    Min,
    Max,
    ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

class QuestionDto {
    @IsString({ message: 'La pregunta debe ser un string' })
    question: string;

    @IsArray({ message: 'Las opciones deben ser un array' })
    @IsString({ each: true })
    options: string[];

    @IsNumber({}, { message: 'La respuesta correcta debe ser un número' })
    @Min(0)
    correctAnswer: number;
}

export class CreateActivityDto {
    @IsNumber({}, { message: 'videoId debe ser un número' })
    videoId: number;

    @IsOptional()
    @IsNumber({}, { message: 'minScore debe ser un número' })
    @Min(0, { message: 'minScore no puede ser negativo' })
    @Max(100, { message: 'minScore no puede ser mayor a 100' })
    minScore?: number;

    @IsArray({ message: 'Las preguntas deben ser un array' })
    @ValidateNested({ each: true })
    @Type(() => QuestionDto)
    questions: QuestionDto[];
}