import {
    IsString,
    IsNumber,
    IsOptional,
    Min,
    MinLength,
    MaxLength,
} from 'class-validator';

export class CreateCourseDto {
    @IsString({ message: 'El título debe ser un string' })
    @MinLength(3, { message: 'El título debe tener mínimo 3 caracteres' })
    @MaxLength(100, { message: 'El título no puede exceder 100 caracteres' })
    title: string;

    @IsString({ message: 'La descripción debe ser un string' })
    @MinLength(10, {
        message: 'La descripción debe tener mínimo 10 caracteres',
    })
    description: string;

    @IsNumber({}, { message: 'El precio debe ser un número' })
    @Min(0, { message: 'El precio no puede ser negativo' })
    price: number;

    @IsOptional()
    @IsNumber({}, { message: 'minVideosForMeeting debe ser un número' })
    @Min(0)
    minVideosForMeeting?: number;

    @IsOptional()
    @IsString()
    imageUrl?: string;
}