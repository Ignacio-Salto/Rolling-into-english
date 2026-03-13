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

    async createSlot(data: any) {
        const slot = this.slotRepository.create({
            date: data.date,
            time: data.time,
            zoomLink: data.zoomLink,
        });

        return this.slotRepository.save(slot);
    }

    async getAvailableSlots() {
        return this.slotRepository.find({
            where: { booked: false },
        });
    }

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
            user,
            slot,
        });

        slot.booked = true;

        await this.slotRepository.save(slot);

        return this.bookingRepository.save(booking);
    }

    async getBookings() {
        return this.bookingRepository.find({
            relations: ['user', 'slot'],
        });
    }
}