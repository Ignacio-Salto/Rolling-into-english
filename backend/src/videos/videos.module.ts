import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VideosService } from './videos.service';
import { VideosController } from './videos.controller';
import { Video } from './video.entity';
import { Course } from '../courses/course.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Video, Course])],
    providers: [VideosService],
    controllers: [VideosController],
    exports: [VideosService],
})
export class VideosModule { }