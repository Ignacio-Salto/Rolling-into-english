import {
    Controller,
    Post,
    Body,
    Param,
    Get,
    Delete,
    ParseIntPipe,
} from '@nestjs/common';
import { VideosService } from './videos.service';
import { CreateVideoDto } from './dto/create-video.dto';

@Controller('videos')
export class VideosController {
    constructor(private readonly videosService: VideosService) { }

    @Post(':courseId')
    create(
        @Param('courseId', ParseIntPipe) courseId: number,
        @Body() data: CreateVideoDto,
    ) {
        return this.videosService.create(courseId, data);
    }

    @Get('course/:courseId')
    findByCourse(@Param('courseId', ParseIntPipe) courseId: number) {
        return this.videosService.findByCourse(courseId);
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.videosService.findOne(id);
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.videosService.remove(id);
    }
}