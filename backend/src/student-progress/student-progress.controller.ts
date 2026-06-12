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
import { StudentProgressService } from './student-progress.service';
import { UpdateProgressDto } from './dto/update-progress.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('progress')
export class StudentProgressController {
    constructor(private progressService: StudentProgressService) { }

    @Post('update')
    @UseGuards(JwtAuthGuard)
    async updateProgress(
        @Body() updateProgressDto: UpdateProgressDto,
        @Request() req: any,
    ) {
        return this.progressService.updateProgress(
            req.user.userId,
            updateProgressDto,
        );
    }

    @Get('video/:videoId')
    @UseGuards(JwtAuthGuard)
    async getVideoProgress(
        @Param('videoId', ParseIntPipe) videoId: number,
        @Request() req: any,
    ) {
        return this.progressService.getVideoProgress(videoId, req.user.userId);
    }

    @Get('course/:courseId')
    @UseGuards(JwtAuthGuard)
    async getCourseProgress(
        @Param('courseId', ParseIntPipe) courseId: number,
        @Request() req: any,
    ) {
        return this.progressService.getCourseProgress(
            courseId,
            req.user.userId,
        );
    }
}