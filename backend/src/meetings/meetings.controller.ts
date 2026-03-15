import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { MeetingsService } from './meetings.service';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles/roles.guard';
import { Roles } from '../auth/roles/roles.decorator';
import { UserRole } from '../users/user.entity';

@Controller('meetings')
export class MeetingsController {
    constructor(private readonly meetingsService: MeetingsService) { }

    @Post('/slot')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    createSlot(@Body() body: any) {
        return this.meetingsService.createSlot(body);
    }

    @Get('/slots')
    getAvailableSlots() {
        return this.meetingsService.getAvailableSlots();
    }

    @Post('/book')
    bookSlot(@Body() body: any) {
        return this.meetingsService.bookSlot(body);
    }

    @Get('/bookings')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    getBookings() {
        return this.meetingsService.getBookings();
    }
}