import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule } from '@nestjs/throttler';

import { typeOrmConfig } from './config/typeorm.config';

import { UsersModule } from './users/users.module';
import { SeedModule } from './seed/seed.module';
import { AuthModule } from './auth/auth.module';
import { CoursesModule } from './courses/courses.module';
import { VideosModule } from './videos/videos.module';
import { ActivitiesModule } from './activities/activities.module';
import { ProgressModule } from './progress/progress.module';
import { EnrollmentsModule } from './enrollments/enrollments.module';
import { MeetingsModule } from './meetings/meetings.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60000,
          limit: 20,
        },
      ],
    }),

    TypeOrmModule.forRootAsync(typeOrmConfig),

    UsersModule,
    SeedModule,
    AuthModule,
    CoursesModule,
    VideosModule,
    ActivitiesModule,
    ProgressModule,
    EnrollmentsModule,
    MeetingsModule,
  ],
})
export class AppModule { }