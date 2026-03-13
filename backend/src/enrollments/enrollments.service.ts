import {
    Injectable,
    NotFoundException,
    ForbiddenException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Enrollment } from './enrollment.entity';
import { User } from '../users/user.entity';
import { Course } from '../courses/course.entity';

@Injectable()
export class EnrollmentsService {
    constructor(
        @InjectRepository(Enrollment)
        private enrollmentRepository: Repository<Enrollment>,

        @InjectRepository(User)
        private userRepository: Repository<User>,

        @InjectRepository(Course)
        private courseRepository: Repository<Course>,
    ) { }

    async requestEnrollment(userId: number, courseId: number) {
        const user = await this.userRepository.findOne({
            where: { id: userId },
        });

        if (!user) {
            throw new NotFoundException('Usuario no encontrado');
        }

        const course = await this.courseRepository.findOne({
            where: { id: courseId },
        });

        if (!course) {
            throw new NotFoundException('Curso no encontrado');
        }

        const exists = await this.enrollmentRepository.findOne({
            where: {
                user: { id: userId },
                course: { id: courseId },
            },
        });

        if (exists) {
            throw new ForbiddenException('El alumno ya solicitó este curso');
        }

        const enrollment = this.enrollmentRepository.create({
            user,
            course,
            enabled: false,
        });

        return this.enrollmentRepository.save(enrollment);
    }

    async enableEnrollment(enrollmentId: number) {
        const enrollment = await this.enrollmentRepository.findOne({
            where: { id: enrollmentId },
            relations: ['user', 'course'],
        });

        if (!enrollment) {
            throw new NotFoundException('Inscripción no encontrada');
        }

        enrollment.enabled = true;

        return this.enrollmentRepository.save(enrollment);
    }

    async getUserCourses(userId: number) {
        return this.enrollmentRepository.find({
            where: {
                user: { id: userId },
                enabled: true,
            },
            relations: ['course'],
        });
    }

    async getPendingEnrollments() {
        return this.enrollmentRepository.find({
            where: { enabled: false },
            relations: ['user', 'course'],
        });
    }
}