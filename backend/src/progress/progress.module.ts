import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Progress } from './progress.entity';
import { ProgressService } from './progress.service';
import { ProgressController } from './progress.controller';

import { User } from '../users/user.entity';
import { Video } from '../videos/video.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Progress, User, Video])],
    providers: [ProgressService],
    controllers: [ProgressController],
})
export class ProgressModule { }