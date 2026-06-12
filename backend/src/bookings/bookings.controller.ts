import {
    Controller,
    Post,
    Body,
    Get,
    Param,
    Delete,
    UseGuards,
    Request,
    ParseIntPipe,
} from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';

@Controller('bookings')
export class BookingsController {
    constructor(private bookingsService: BookingsService) { }

    @Post()
    @UseGuards(JwtAuthGuard)
    async createBooking(
        @Body() createBookingDto: CreateBookingDto,
        @Request() req: any,
    ) {
        return this.bookingsService.createBooking(
            createBookingDto,
            req.user.userId,
        );
    }

    @Get('my-bookings')
    @UseGuards(JwtAuthGuard)
    async getMyBookings(@Request() req: any) {
        return this.bookingsService.getStudentBookings(req.user.userId);
    }

    @Get('teacher/my-bookings')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    async getTeacherBookings(@Request() req: any) {
        return this.bookingsService.getTeacherBookings(req.user.userId);
    }

    @Get(':id')
    @UseGuards(JwtAuthGuard)
    async getBookingById(@Param('id', ParseIntPipe) id: number) {
        return this.bookingsService.getBookingById(id);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    async cancelBooking(
        @Param('id', ParseIntPipe) id: number,
        @Request() req: any,
    ) {
        await this.bookingsService.cancelBooking(id, req.user.userId);
        return { message: 'Reserva cancelada correctamente' };
    }
}