import { Controller, Post, Body, Get, Param, UseGuards } from '@nestjs/common';
import { ActivitiesService } from './activities.service';

import { CreateActivityDto } from './dto/create-activity.dto';
import { SubmitActivityDto } from './dto/submit-activity.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles/roles.guard';
import { Roles } from '../auth/roles/roles.decorator';
import { UserRole } from '../users/user.entity';

@Controller('activities')
export class ActivitiesController {
    constructor(private readonly activitiesService: ActivitiesService) { }

    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    create(@Body() dto: CreateActivityDto) {
        return this.activitiesService.create(dto);
    }

    @Get('/video/:videoId')
    getByVideo(@Param('videoId') videoId: number) {
        return this.activitiesService.findByVideo(Number(videoId));
    }

    @Post('/submit')
    submit(@Body() dto: SubmitActivityDto) {
        return this.activitiesService.submitActivity(dto);
    }
}