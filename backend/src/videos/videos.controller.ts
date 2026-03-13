import { Controller, Post, Body, Get, Param, Delete } from '@nestjs/common';
import { VideosService } from './videos.service';

@Controller('videos')
export class VideosController {
    constructor(private readonly videosService: VideosService) { }

    @Post('/:courseId')
    createVideo(
        @Param('courseId') courseId: number,
        @Body() body: any,
    ) {
        return this.videosService.createVideo(Number(courseId), body);
    }

    @Get('/course/:courseId/:userId')
    getVideosByCourse(
        @Param('courseId') courseId: number,
        @Param('userId') userId: number,
    ) {
        return this.videosService.getVideosByCourse(
            Number(courseId),
            Number(userId),
        );
    }

    @Get('/:id')
    getVideo(@Param('id') id: number) {
        return this.videosService.getVideo(Number(id));
    }

    @Delete('/:id')
    deleteVideo(@Param('id') id: number) {
        return this.videosService.deleteVideo(Number(id));
    }
}