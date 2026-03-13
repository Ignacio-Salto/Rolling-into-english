import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { ActivitiesService } from './activities.service';

@Controller('activities')
export class ActivitiesController {
    constructor(private readonly activitiesService: ActivitiesService) { }

    @Post()
    create(@Body() body: any) {
        return this.activitiesService.create(body);
    }

    @Get('/video/:videoId')
    getByVideo(@Param('videoId') videoId: number) {
        return this.activitiesService.findByVideo(Number(videoId));
    }

    @Post('/submit')
    submit(@Body() body: any) {
        return this.activitiesService.submitActivity(body);
    }
}