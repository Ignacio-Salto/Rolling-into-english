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
import { ActivitiesService } from './activities.service';
import { CreateActivityDto } from './dto/create-activity.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';

@Controller('activities')
export class ActivitiesController {
    constructor(private readonly activitiesService: ActivitiesService) { }

    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    async create(
        @Body() createActivityDto: CreateActivityDto,
        @Request() req: any,
    ) {
        return this.activitiesService.create(
            createActivityDto,
            req.user.userId,
        );
    }

    @Get('video/:videoId')
    async getByVideo(@Param('videoId', ParseIntPipe) videoId: number) {
        return this.activitiesService.findByVideo(videoId);
    }

    @Get(':id')
    @UseGuards(JwtAuthGuard)
    async getById(@Param('id', ParseIntPipe) id: number) {
        return this.activitiesService.findById(id);
    }
}