import {
    Controller,
    Post,
    Body,
    Patch,
    Param,
    Get,
    UseGuards,
} from '@nestjs/common';
import { EnrollmentsService } from './enrollments.service';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles/roles.guard';
import { Roles } from '../auth/roles/roles.decorator';
import { UserRole } from '../users/user.entity';

@Controller('enrollments')
export class EnrollmentsController {
    constructor(private readonly enrollmentsService: EnrollmentsService) { }

    @Post()
    requestEnrollment(@Body() body: any) {
        return this.enrollmentsService.requestEnrollment(
            body.userId,
            body.courseId,
        );
    }

    @Patch('/enable/:id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    enableEnrollment(@Param('id') id: number) {
        return this.enrollmentsService.enableEnrollment(Number(id));
    }

    @Get('/user/:userId')
    getUserCourses(@Param('userId') userId: number) {
        return this.enrollmentsService.getUserCourses(Number(userId));
    }

    @Get('/pending')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    getPendingEnrollments() {
        return this.enrollmentsService.getPendingEnrollments();
    }
}