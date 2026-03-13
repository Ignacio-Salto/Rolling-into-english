import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { VideosService } from './videos.service';
import { VideosController } from './videos.controller';

import { Video } from './video.entity';
import { Course } from '../courses/course.entity';
import { Progress } from '../progress/progress.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            Video,
            Course,
            Progress
        ]),
    ],
    providers: [VideosService],
    controllers: [VideosController],
})
export class VideosModule { }