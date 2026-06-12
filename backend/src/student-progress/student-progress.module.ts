import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudentProgressService } from './student-progress.service';
import { StudentProgressController } from './student-progress.controller';
import { StudentProgress } from './student-progress.entity';
import { VideosModule } from '../videos/videos.module';
import { EnrollmentsModule } from '../enrollments/enrollments.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([StudentProgress]),
        VideosModule,
        EnrollmentsModule,
    ],
    controllers: [StudentProgressController],
    providers: [StudentProgressService],
    exports: [StudentProgressService],
})
export class StudentProgressModule { }