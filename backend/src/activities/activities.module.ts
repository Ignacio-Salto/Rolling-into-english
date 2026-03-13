import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ActivitiesService } from './activities.service';
import { ActivitiesController } from './activities.controller';

import { Activity } from './activity.entity';
import { Question } from './question.entity';
import { Video } from '../videos/video.entity';

import { Progress } from '../progress/progress.entity';
import { User } from '../users/user.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            Activity,
            Question,
            Video,
            Progress,
            User,
        ]),
    ],
    providers: [ActivitiesService],
    controllers: [ActivitiesController],
})
export class ActivitiesModule { }