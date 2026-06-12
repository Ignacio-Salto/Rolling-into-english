import { IsEnum, IsString, IsOptional, IsInt, Min } from 'class-validator';
import { DayOfWeek } from '../schedule.entity';

export class CreateScheduleDto {
    @IsEnum(DayOfWeek, {
        message: 'dayOfWeek debe ser un día válido (0-6)',
    })
    dayOfWeek: DayOfWeek;

    @IsString({ message: 'startTime debe ser en formato HH:MM' })
    startTime: string;

    @IsString({ message: 'endTime debe ser en formato HH:MM' })
    endTime: string;

    @IsOptional()
    @IsInt()
    @Min(15, { message: 'La duración mínima es 15 minutos' })
    durationMinutes?: number;
}