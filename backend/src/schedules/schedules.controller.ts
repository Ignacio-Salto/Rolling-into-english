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
    Query,
} from '@nestjs/common';
import { SchedulesService } from './schedules.service';
import { CreateScheduleDto } from './dto/create-schedule.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';

@Controller('schedules')
export class SchedulesController {
    constructor(private schedulesService: SchedulesService) { }

    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    async createSchedule(
        @Body() createScheduleDto: CreateScheduleDto,
        @Request() req: any,
    ) {
        return this.schedulesService.createSchedule(
            createScheduleDto,
            req.user.userId,
        );
    }

    @Get('teacher/my-schedules')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    async getMySchedules(@Request() req: any) {
        return this.schedulesService.getTeacherSchedules(req.user.userId);
    }

    @Get('teacher/:teacherId/available')
    async getAvailableSchedules(
        @Param('teacherId', ParseIntPipe) teacherId: number,
    ) {
        return this.schedulesService.getAvailableSchedules(teacherId);
    }

    @Get(':id')
    async getScheduleById(@Param('id', ParseIntPipe) id: number) {
        return this.schedulesService.getScheduleById(id);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    async deleteSchedule(
        @Param('id', ParseIntPipe) id: number,
        @Request() req: any,
    ) {
        await this.schedulesService.deleteSchedule(id, req.user.userId);
        return { message: 'Horario eliminado correctamente' };
    }
}