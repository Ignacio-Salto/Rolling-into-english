import { Controller, Post, Body, Get } from '@nestjs/common';
import { MeetingsService } from './meetings.service';

@Controller('meetings')
export class MeetingsController {
    constructor(private readonly meetingsService: MeetingsService) { }

    @Post('/slot')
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
    getBookings() {
        return this.meetingsService.getBookings();
    }
}