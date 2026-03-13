import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { MeetingsService } from './meetings.service';
import { MeetingsController } from './meetings.controller';

import { MeetingSlot } from './meeting-slot.entity';
import { MeetingBooking } from './meeting-booking.entity';
import { User } from '../users/user.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            MeetingSlot,
            MeetingBooking,
            User
        ]),
    ],
    providers: [MeetingsService],
    controllers: [MeetingsController],
})
export class MeetingsModule { }