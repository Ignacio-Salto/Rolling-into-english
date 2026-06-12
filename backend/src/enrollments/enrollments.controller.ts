import {
    Controller,
    Post,
    Body,
    Get,
    Param,
    UseGuards,
    Request,
    Delete,
    ParseIntPipe,
    Put,
} from '@nestjs/common';
import { EnrollmentsService } from './enrollments.service';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';

@Controller('enrollments')
export class EnrollmentsController {
    constructor(private enrollmentsService: EnrollmentsService) { }

    @Post()
    @UseGuards(JwtAuthGuard)
    async createEnrollment(
        @Body() createEnrollmentDto: CreateEnrollmentDto,
        @Request() req: any,
    ) {
        return this.enrollmentsService.createEnrollment(
            createEnrollmentDto,
            req.user.userId,
        );
    }

    @Get('my-courses')
    @UseGuards(JwtAuthGuard)
    async getMyEnrollments(@Request() req: any) {
        return this.enrollmentsService.getStudentCourses(req.user.userId);
    }

    @Get('pending/:courseId')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    async getPendingEnrollments(
        @Param('courseId', ParseIntPipe) courseId: number,
        @Request() req: any,
    ) {
        return this.enrollmentsService.getCoursePendingEnrollments(
            courseId,
            req.user.userId,
        );
    }

    @Put(':id/approve')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    async approveEnrollment(
        @Param('id', ParseIntPipe) id: number,
        @Request() req: any,
    ) {
        return this.enrollmentsService.approveEnrollment(id, req.user.userId);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    async cancelEnrollment(
        @Param('id', ParseIntPipe) id: number,
        @Request() req: any,
    ) {
        await this.enrollmentsService.cancelEnrollment(id, req.user.userId);
        return { message: 'Inscripción cancelada correctamente' };
    }

    @Get(':id')
    @UseGuards(JwtAuthGuard)
    async getEnrollmentById(@Param('id', ParseIntPipe) id: number) {
        return this.enrollmentsService.getEnrollmentById(id);
    }
}