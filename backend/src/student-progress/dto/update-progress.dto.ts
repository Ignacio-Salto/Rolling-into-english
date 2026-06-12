import { IsNumber, Min, Max, IsOptional } from 'class-validator';

export class UpdateProgressDto {
    @IsNumber({}, { message: 'videoId debe ser un número' })
    @Min(1)
    videoId: number;

    @IsNumber({}, { message: 'enrollmentId debe ser un número' })
    @Min(1)
    enrollmentId: number;

    @IsOptional()
    @IsNumber({}, { message: 'watchedPercentage debe ser un número' })
    @Min(0)
    @Max(100)
    watchedPercentage?: number;
}