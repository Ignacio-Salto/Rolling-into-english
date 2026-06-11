import {
    Controller,
    Post,
    Body,
    Get,
    UseGuards,
    Req,
    Delete,
    Param,
} from '@nestjs/common';

import { MeetingsService } from './meetings.service';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles/roles.guard';
import { Roles } from '../auth/roles/roles.decorator';
import { UserRole } from '../users/user.entity';

@Controller('meetings')
export class MeetingsController {
    constructor(private readonly meetingsService: MeetingsService) { }

    // ✅ CREAR HORARIO (DOCENTE)
    @Post('/slot')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    createSlot(@Body() body: any) {
        return this.meetingsService.createSlot(body);
    }

    // ✅ 🔥 TRAER TODOS LOS SLOTS (NO SOLO DISPONIBLES)
    @Get('/slots')
    getAllSlots() {
        return this.meetingsService.getAllSlots();
    }

    // ✅ RESERVAR CLASE
    @Post('/book')
    @UseGuards(JwtAuthGuard)
    bookSlot(@Req() req, @Body() body: any) {
        return this.meetingsService.bookSlot({
            userId: req.user.userId, // ✅ CORRECTO
            slotId: body.slotId,
        });
    }

    // ✅ TRAER TODAS LAS RESERVAS
    @Get('/bookings')
    @UseGuards(JwtAuthGuard)
    getBookings() {
        return this.meetingsService.getBookings();
    }

    // ✅ ELIMINAR SLOT
    @Delete('/slot/:id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    deleteSlot(@Param('id') id: number) {
        return this.meetingsService.deleteSlot(Number(id));
    }

    // ✅ CANCELAR RESERVA
    @Delete('/booking/:id')
    @UseGuards(JwtAuthGuard)
    cancelBooking(@Req() req, @Param('id') id: number) {
        return this.meetingsService.cancelBooking(
            Number(id),
            req.user.userId // ✅ CORRECTO
        );
    }
}