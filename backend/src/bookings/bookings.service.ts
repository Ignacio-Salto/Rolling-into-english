import {
    Injectable,
    NotFoundException,
    BadRequestException,
    ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking, BookingStatus } from './booking.entity';
import { CreateBookingDto } from './dto/create-booking.dto';
import { SchedulesService } from '../schedules/schedules.service';
import { UsersService } from '../users/users.service';

@Injectable()
export class BookingsService {
    constructor(
        @InjectRepository(Booking)
        private bookingRepository: Repository<Booking>,
        private schedulesService: SchedulesService,
        private usersService: UsersService,
    ) { }

    async createBooking(
        createBookingDto: CreateBookingDto,
        studentId: number,
    ): Promise<Booking> {
        const student = await this.usersService.getUserById(studentId);
        const schedule =
            await this.schedulesService.getScheduleById(
                createBookingDto.scheduleId,
            );

        const bookingTime = new Date(createBookingDto.bookingTime);

        // Verificar que no esté en el pasado
        if (bookingTime < new Date()) {
            throw new BadRequestException(
                'No puedes reservar una clase en el pasado',
            );
        }

        // Verificar que no haya conflicto
        const existingBooking = await this.bookingRepository.findOne({
            where: {
                schedule: { id: createBookingDto.scheduleId },
                bookingTime,
                status: BookingStatus.CONFIRMED,
            },
        });

        if (existingBooking) {
            throw new ConflictException(
                'Este horario ya está reservado',
            );
        }

        // Verificar que el estudiante no tenga otra clase a la misma hora
        const conflictingBooking = await this.bookingRepository.findOne({
            where: {
                student: { id: studentId },
                bookingTime,
                status: BookingStatus.CONFIRMED,
            },
        });

        if (conflictingBooking) {
            throw new ConflictException(
                'Ya tienes una clase reservada a esta hora',
            );
        }

        const booking = this.bookingRepository.create({
            schedule,
            student,
            bookingTime,
            zoomLink: this.generateZoomLink(),
        });

        return this.bookingRepository.save(booking);
    }

    async cancelBooking(bookingId: number, studentId: number): Promise<void> {
        const booking = await this.bookingRepository.findOne({
            where: { id: bookingId, student: { id: studentId } },
        });

        if (!booking) {
            throw new NotFoundException('Reserva no encontrada');
        }

        if (
            booking.status === BookingStatus.CANCELLED ||
            booking.status === BookingStatus.COMPLETED
        ) {
            throw new BadRequestException(
                'No puedes cancelar una reserva ya completada o cancelada',
            );
        }

        booking.status = BookingStatus.CANCELLED;
        await this.bookingRepository.save(booking);
    }

    async getStudentBookings(studentId: number): Promise<Booking[]> {
        return this.bookingRepository.find({
            where: {
                student: { id: studentId },
                status: BookingStatus.CONFIRMED,
            },
            relations: ['schedule', 'schedule.teacher'],
            order: { bookingTime: 'ASC' },
        });
    }

    async getTeacherBookings(teacherId: number): Promise<Booking[]> {
        return this.bookingRepository
            .createQueryBuilder('booking')
            .leftJoinAndSelect('booking.schedule', 'schedule')
            .leftJoinAndSelect('booking.student', 'student')
            .where('schedule.teacher.id = :teacherId', { teacherId })
            .andWhere('booking.status = :status', {
                status: BookingStatus.CONFIRMED,
            })
            .orderBy('booking.bookingTime', 'ASC')
            .getMany();
    }

    async getBookingById(id: number): Promise<Booking> {
        const booking = await this.bookingRepository.findOne({
            where: { id },
            relations: ['schedule', 'student'],
        });

        if (!booking) {
            throw new NotFoundException('Reserva no encontrada');
        }

        return booking;
    }

    private generateZoomLink(): string {
        // En producción, aquí integrarías con la API de Zoom
        // Por ahora, generamos un link ficticio
        const meetingId = Math.random().toString(36).substring(7);
        return `https://zoom.us/j/${meetingId}`;
    }
}