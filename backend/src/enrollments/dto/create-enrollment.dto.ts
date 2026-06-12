import { IsNumber, Min } from 'class-validator';

export class CreateEnrollmentDto {
    @IsNumber({}, { message: 'courseId debe ser un número' })
    @Min(1)
    courseId: number;
}