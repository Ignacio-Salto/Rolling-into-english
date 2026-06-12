import {
    Injectable,
    NotFoundException,
    ForbiddenException,
    BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual, MoreThanOrEqual } from 'typeorm';
import { Schedule, DayOfWeek } from './schedule.entity';
import { CreateScheduleDto } from './dto/create-schedule.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class SchedulesService {
    constructor(
        @InjectRepository(Schedule)
        private scheduleRepository: Repository<Schedule>,
        private usersService: UsersService,
    ) { }

    async createSchedule(
        createScheduleDto: CreateScheduleDto,
        teacherId: number,
    ): Promise<Schedule> {
        const teacher = await this.usersService.getUserById(teacherId);

        // Validar que start < end
        if (createScheduleDto.startTime >= createScheduleDto.endTime) {
            throw new BadRequestException(
                'La hora de inicio debe ser menor que la hora de fin',
            );
        }

        const schedule = this.scheduleRepository.create({
            teacher,
            dayOfWeek: createScheduleDto.dayOfWeek,
            startTime: createScheduleDto.startTime,
            endTime: createScheduleDto.endTime,
            durationMinutes: createScheduleDto.durationMinutes || 60,
        });

        return this.scheduleRepository.save(schedule);
    }

    async getTeacherSchedules(teacherId: number): Promise<Schedule[]> {
        return this.scheduleRepository.find({
            where: {
                teacher: { id: teacherId },
                isActive: true,
            },
            relations: ['bookings'],
            order: { dayOfWeek: 'ASC', startTime: 'ASC' },
        });
    }

    async getAvailableSchedules(teacherId: number) {
        const schedules = await this.scheduleRepository.find({
            where: {
                teacher: { id: teacherId },
                isActive: true,
            },
            relations: ['bookings'],
            order: { dayOfWeek: 'ASC', startTime: 'ASC' },
        });

        // Generar próximas 4 semanas con slots disponibles
        const now = new Date();
        const availableSlots: {
            scheduleId: number;
            startTime: Date;
            endTime: Date;
            dayOfWeek: DayOfWeek;
        }[] = [];

        for (let weekOffset = 0; weekOffset < 4; weekOffset++) {
            schedules.forEach((schedule) => {
                const targetDate = new Date(now);
                targetDate.setDate(
                    targetDate.getDate() +
                    ((schedule.dayOfWeek + 7 - now.getDay()) % 7 +
                        7 * weekOffset),
                );

                // Generar slots de 1 hora (o duración configurada)
                const [startHour, startMin] = schedule.startTime
                    .split(':')
                    .map(Number);
                const [endHour, endMin] = schedule.endTime
                    .split(':')
                    .map(Number);

                let slotStart = new Date(targetDate);
                slotStart.setHours(startHour, startMin, 0);

                let slotEnd = new Date(slotStart);
                slotEnd.setMinutes(
                    slotEnd.getMinutes() + schedule.durationMinutes,
                );

                const scheduleEnd = new Date(targetDate);
                scheduleEnd.setHours(endHour, endMin, 0);

                while (slotEnd <= scheduleEnd) {
                    // Verificar si el slot no está ya reservado
                    const isBooked = schedule.bookings.some((booking) => {
                        const bookingStart = new Date(booking.bookingTime);
                        const bookingEnd = new Date(bookingStart);
                        bookingEnd.setMinutes(
                            bookingEnd.getMinutes() + schedule.durationMinutes,
                        );
                        return (
                            slotStart >= bookingStart &&
                            slotStart < bookingEnd
                        );
                    });

                    if (!isBooked && slotStart > now) {
                        availableSlots.push({
                            scheduleId: schedule.id,
                            startTime: slotStart,
                            endTime: slotEnd,
                            dayOfWeek: schedule.dayOfWeek,
                        });
                    }

                    slotStart = new Date(slotEnd);
                    slotEnd.setMinutes(
                        slotEnd.getMinutes() + schedule.durationMinutes,
                    );
                }
            });
        }

        return availableSlots;
    }

    async getScheduleById(id: number): Promise<Schedule> {
        const schedule = await this.scheduleRepository.findOne({
            where: { id, isActive: true },
            relations: ['bookings', 'teacher'],
        });

        if (!schedule) {
            throw new NotFoundException('Horario no encontrado');
        }

        return schedule;
    }

    async deleteSchedule(id: number, teacherId: number): Promise<void> {
        const schedule = await this.scheduleRepository.findOne({
            where: { id },
            relations: ['teacher'],
        });

        if (!schedule) {
            throw new NotFoundException('Horario no encontrado');
        }

        if (schedule.teacher.id !== teacherId) {
            throw new ForbiddenException(
                'No tienes permiso para eliminar este horario',
            );
        }

        schedule.isActive = false;
        await this.scheduleRepository.save(schedule);
    }
}