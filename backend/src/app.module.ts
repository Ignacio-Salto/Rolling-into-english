import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmConfig } from './config/typeorm.config';
import { UsersModule } from './users/users.module';
import { SeedModule } from './seed/seed.module';
import { AuthModule } from './auth/auth.module';
import { CoursesModule } from './courses/courses.module';
import { VideosModule } from './videos/videos.module';
import { ActivitiesModule } from './activities/activities.module';
import { EnrollmentsModule } from './enrollments/enrollments.module';
import { StudentProgressModule } from './student-progress/student-progress.module';
import { ActivitySubmissionsModule } from './activity-submissions/activity-submissions.module';
import { SchedulesModule } from './schedules/schedules.module';
import { BookingsModule } from './bookings/bookings.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync(typeOrmConfig),
    UsersModule,
    SeedModule,
    AuthModule,
    CoursesModule,
    VideosModule,
    ActivitiesModule,
    EnrollmentsModule,
    StudentProgressModule,
    ActivitySubmissionsModule,
    SchedulesModule,
    BookingsModule,
  ],
})
export class AppModule { }