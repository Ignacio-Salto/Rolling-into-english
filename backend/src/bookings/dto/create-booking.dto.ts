import { IsNumber, IsDateString, Min } from 'class-validator';

export class CreateBookingDto {
    @IsNumber({}, { message: 'scheduleId debe ser un número' })
    @Min(1)
    scheduleId: number;

    @IsDateString(
        {},
        { message: 'bookingTime debe ser una fecha válida en ISO 8601' },
    )
    bookingTime: string;
}