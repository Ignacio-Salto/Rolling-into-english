import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from './course.entity';
import { UsersService } from '../users/users.service';
import { Enrollment } from '../enrollments/enrollment.entity';

@Injectable()
export class CoursesService {
    constructor(
        @InjectRepository(Course)
        private courseRepository: Repository<Course>,
        private usersService: UsersService,

        @InjectRepository(Enrollment)
        private enrollmentRepository: Repository<Enrollment>,
    ) { }

    async createCourse(
        title: string,
        description: string,
        price: number,
        minVideosForMeeting: number,
        teacherId: number,
    ): Promise<Course> {
        const teacher = await this.usersService.findById(teacherId);

        if (!teacher) {
            throw new NotFoundException('Docente no encontrado');
        }

        const course = this.courseRepository.create({
            title,
            description,
            price,
            minVideosForMeeting,
            teacher,
        });

        return this.courseRepository.save(course);
    }

    async findAll(): Promise<Course[]> {
        return this.courseRepository.find({
            relations: ['teacher'],
        });
    }

    async findOne(id: number): Promise<Course> {
        const course = await this.courseRepository.findOne({
            where: { id },
            relations: ['teacher'],
        });

        if (!course) {
            throw new NotFoundException('Curso no encontrado');
        }

        return course;
    }

    async getStudents(courseId: number) {

        const enrollments = await this.enrollmentRepository.find({
            where: {
                course: { id: courseId },
                enabled: true,
            },
            relations: ['user', 'course'],
        });

        return enrollments.map((enrollment) => ({
            id: enrollment.user.id,
            name: enrollment.user.name,
            email: enrollment.user.email,
        }));
    }
}
