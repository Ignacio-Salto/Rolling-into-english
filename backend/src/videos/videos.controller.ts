import {
    Controller,
    Post,
    Body,
    Get,
    Param,
    Delete,
    UseGuards,
} from '@nestjs/common';
import { VideosService } from './videos.service';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles/roles.guard';
import { Roles } from '../auth/roles/roles.decorator';
import { UserRole } from '../users/user.entity';

@Controller('videos')
export class VideosController {
    constructor(private readonly videosService: VideosService) { }

    @Post('/:courseId')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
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
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    deleteVideo(@Param('id') id: number) {
        return this.videosService.deleteVideo(Number(id));
    }
}