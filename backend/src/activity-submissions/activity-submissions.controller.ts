import {
    Controller,
    Post,
    Body,
    Get,
    Param,
    UseGuards,
    Request,
    ParseIntPipe,
} from '@nestjs/common';
import { ActivitySubmissionsService } from './activity-submissions.service';
import { SubmitActivityDto } from './dto/submit-activity.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';

@Controller('activity-submissions')
export class ActivitySubmissionsController {
    constructor(
        private activitySubmissionsService: ActivitySubmissionsService,
    ) { }

    @Post()
    @UseGuards(JwtAuthGuard)
    async submitActivity(
        @Body() submitActivityDto: SubmitActivityDto,
        @Request() req: any,
    ) {
        return this.activitySubmissionsService.submitActivity(
            req.user.userId,
            submitActivityDto,
        );
    }

    @Get(':submissionId')
    @UseGuards(JwtAuthGuard)
    async getSubmission(
        @Param('submissionId', ParseIntPipe) submissionId: number,
        @Request() req: any,
    ) {
        return this.activitySubmissionsService.getActivitySubmission(
            submissionId,
            req.user.userId,
        );
    }

    @Get('activity/:activityId/my-submissions')
    @UseGuards(JwtAuthGuard)
    async getMySubmissions(
        @Param('activityId', ParseIntPipe) activityId: number,
        @Request() req: any,
    ) {
        return this.activitySubmissionsService.getStudentActivitySubmissions(
            activityId,
            req.user.userId,
        );
    }

    @Get('activity/:activityId/teacher')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    async getSubmissionsForTeacher(
        @Param('activityId', ParseIntPipe) activityId: number,
        @Request() req: any,
    ) {
        return this.activitySubmissionsService.getActivitySubmissionsForTeacher(
            activityId,
            req.user.userId,
        );
    }

    @Get('student-progress/:courseId/:studentId')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    async getStudentProgress(
        @Param('courseId', ParseIntPipe) courseId: number,
        @Param('studentId', ParseIntPipe) studentId: number,
        @Request() req: any,
    ) {
        return this.activitySubmissionsService.getStudentProgress(
            courseId,
            studentId,
            req.user.userId,
        );
    }
}