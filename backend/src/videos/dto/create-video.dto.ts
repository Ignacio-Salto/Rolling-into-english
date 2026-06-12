import { IsString, IsUrl, IsOptional, MinLength } from 'class-validator';

export class CreateVideoDto {
    @IsString({ message: 'El título debe ser un string' })
    @MinLength(3, { message: 'El título debe tener mínimo 3 caracteres' })
    title: string;

    @IsUrl({}, { message: 'La URL debe ser válida' })
    url: string;

    @IsOptional()
    @IsString()
    description?: string;
}