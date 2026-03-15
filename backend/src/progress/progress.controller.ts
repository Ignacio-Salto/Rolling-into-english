import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { ProgressService } from './progress.service';

@Controller('progress')
export class ProgressController {
    constructor(private readonly progressService: ProgressService) { }

    @Post()
    saveProgress(@Body() body: any) {
        return this.progressService.saveProgress(body);
    }

    @Get('/user/:userId')
    getUserProgress(@Param('userId') userId: number) {
        return this.progressService.getUserProgress(Number(userId));
    }

    @Get('/video/:userId/:videoId')
    getVideoProgress(
        @Param('userId') userId: number,
        @Param('videoId') videoId: number,
    ) {
        return this.progressService.getVideoProgress(
            Number(userId),
            Number(videoId),
        );
    }

    @Get('/course/:courseId/user/:userId')
    getCourseProgress(
        @Param('courseId') courseId: number,
        @Param('userId') userId: number,
    ) {
        return this.progressService.getCourseProgress(
            Number(courseId),
            Number(userId),
        );
    }
}