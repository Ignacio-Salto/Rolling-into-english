import {
    Injectable,
    NotFoundException,
    ForbiddenException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { MeetingSlot } from './meeting-slot.entity';
import { MeetingBooking } from './meeting-booking.entity';
import { User } from '../users/user.entity';

@Injectable()
export class MeetingsService {
    constructor(
        @InjectRepository(MeetingSlot)
        private slotRepository: Repository<MeetingSlot>,

        @InjectRepository(MeetingBooking)
        private bookingRepository: Repository<MeetingBooking>,

        @InjectRepository(User)
        private userRepository: Repository<User>,
    ) { }

    // ✅ CREAR SLOT (evita duplicados)
    async createSlot(data: any) {
        try {
            const slot = this.slotRepository.create({
                date: data.date,
                time: data.time,
                zoomLink: data.zoomLink || '',
            });

            return await this.slotRepository.save(slot);

        } catch (error) {
            throw new ForbiddenException("Ese horario ya existe");
        }
    }

    async getAllSlots() {
        return this.slotRepository.find({
            relations: ['booking'],
        });
    }

    // (opcional, si lo seguís usando en otro lado)
    async getAvailableSlots() {
        return this.slotRepository.find({
            where: { booked: false },
        });
    }

    // ✅ RESERVAR
    async bookSlot(data: any) {
        const user = await this.userRepository.findOne({
            where: { id: data.userId },
        });

        if (!user) {
            throw new NotFoundException('Usuario no encontrado');
        }

        const slot = await this.slotRepository.findOne({
            where: { id: data.slotId },
        });

        if (!slot) {
            throw new NotFoundException('Horario no encontrado');
        }

        if (slot.booked) {
            throw new ForbiddenException('Este horario ya fue reservado');
        }

        const booking = this.bookingRepository.create({
            user, // ✅ ESTE ES EL PUNTO CLAVE
            slot,
        });

        slot.booked = true;

        await this.slotRepository.save(slot);
        await this.bookingRepository.save(booking);

        return booking;
    }

    // ✅ TRAER RESERVAS (IMPORTANTE: CON RELACIONES)
    async getBookings() {
        return this.bookingRepository.find({
            relations: ['user', 'slot'],
        });
    }

    // ✅ ELIMINAR SLOT
    async deleteSlot(id: number) {
        const slot = await this.slotRepository.findOne({
            where: { id },
        });

        if (!slot) {
            throw new NotFoundException('Horario no encontrado');
        }

        if (slot.booked) {
            throw new ForbiddenException(
                'No puedes eliminar un horario reservado',
            );
        }

        await this.slotRepository.delete(id);

        return { message: 'Horario eliminado' };
    }

    // ✅ CANCELAR RESERVA (CORRECTO)
    async cancelBooking(bookingId: number, userId: number) {
        const booking = await this.bookingRepository.findOne({
            where: { id: bookingId },
            relations: ['slot', 'user'],
        });

        if (!booking) {
            throw new NotFoundException('Reserva no encontrada');
        }

        if (booking.user.id !== userId) {
            throw new ForbiddenException(
                'No podés cancelar esta reserva',
            );
        }

        booking.slot.booked = false;

        await this.slotRepository.save(booking.slot);
        await this.bookingRepository.remove(booking);

        return { message: 'Reserva cancelada' };
    }
}