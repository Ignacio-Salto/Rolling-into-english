import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Progress } from './progress.entity';
import { User } from '../users/user.entity';
import { Video } from '../videos/video.entity';
import { Course } from '../courses/course.entity';

import { ProgressService } from './progress.service';
import { ProgressController } from './progress.controller';

@Module({
    imports: [
        TypeOrmModule.forFeature([Progress, User, Video, Course]),
    ],
    providers: [ProgressService],
    controllers: [ProgressController],
})
export class ProgressModule { }