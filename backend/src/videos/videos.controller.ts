import {
    Controller,
    Post,
    Body,
    Param,
    Get,
    Delete,
    Put,
    UseGuards,
    Request,
    ParseIntPipe,
} from '@nestjs/common';
import { VideosService } from './videos.service';
import { CreateVideoDto } from './dto/create-video.dto';
import { UpdateVideoDto } from './dto/update-video.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';

@Controller('videos')
export class VideosController {
    constructor(private readonly videosService: VideosService) { }

    @Post(':courseId')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    async create(
        @Param('courseId', ParseIntPipe) courseId: number,
        @Body() data: CreateVideoDto,
        @Request() req: any,
    ) {
        return this.videosService.create(courseId, data, req.user.userId);
    }

    @Get('course/:courseId')
    async findByCourse(@Param('courseId', ParseIntPipe) courseId: number) {
        return this.videosService.findByCourse(courseId);
    }

    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
        return this.videosService.findOne(id);
    }

    @Put(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body() data: UpdateVideoDto,
        @Request() req: any,
    ) {
        return this.videosService.update(id, data, req.user.userId);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    async remove(
        @Param('id', ParseIntPipe) id: number,
        @Request() req: any,
    ) {
        await this.videosService.remove(id, req.user.userId);
        return { message: 'Video eliminado correctamente' };
    }
}