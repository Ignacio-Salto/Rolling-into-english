import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CoursesService } from './courses.service';
import { CoursesController } from './courses.controller';
import { Course } from './course.entity';
import { UsersModule } from '../users/users.module';
import { Enrollment } from '../enrollments/enrollment.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([Course]),
        UsersModule,
        TypeOrmModule.forFeature([Course, Enrollment])
    ],
    controllers: [CoursesController],
    providers: [CoursesService],
    exports: [CoursesService],
})
export class CoursesModule { }
