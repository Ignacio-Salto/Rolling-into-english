import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ActivitySubmissionsService } from './activity-submissions.service';
import { ActivitySubmissionsController } from './activity-submissions.controller';
import { ActivitySubmission } from './activity-submission.entity';
import { ActivitiesModule } from '../activities/activities.module';
import { UsersModule } from '../users/users.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([ActivitySubmission]),
        ActivitiesModule,
        UsersModule,
    ],
    controllers: [ActivitySubmissionsController],
    providers: [ActivitySubmissionsService],
    exports: [ActivitySubmissionsService],
})
export class ActivitySubmissionsModule { }