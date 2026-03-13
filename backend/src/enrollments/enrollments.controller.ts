import { Controller, Post, Body, Patch, Param, Get } from '@nestjs/common';
import { EnrollmentsService } from './enrollments.service';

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
    enableEnrollment(@Param('id') id: number) {
        return this.enrollmentsService.enableEnrollment(Number(id));
    }

    @Get('/user/:userId')
    getUserCourses(@Param('userId') userId: number) {
        return this.enrollmentsService.getUserCourses(Number(userId));
    }

    @Get('/pending')
    getPendingEnrollments() {
        return this.enrollmentsService.getPendingEnrollments();
    }
}