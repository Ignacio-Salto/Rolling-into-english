import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from './user.entity';
import { Enrollment } from '../enrollments/enrollment.entity';
import { Video } from '../videos/video.entity';
import { Progress } from '../progress/progress.entity';

import { UsersService } from './users.service';
import { UsersController } from './users.controller';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            User,
            Enrollment,
            Video,
            Progress,
        ]),
    ],
    providers: [UsersService],
    controllers: [UsersController],
    exports: [UsersService],
})
export class UsersModule { }