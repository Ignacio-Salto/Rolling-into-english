import {
    Injectable,
    NotFoundException,
    ConflictException,
    ForbiddenException,
    BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Enrollment, EnrollmentStatus } from './enrollment.entity';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';
import { UsersService } from '../users/users.service';
import { CoursesService } from '../courses/courses.service';

@Injectable()
export class EnrollmentsService {
    constructor(
        @InjectRepository(Enrollment)
        private enrollmentRepository: Repository<Enrollment>,
        private usersService: UsersService,
        private coursesService: CoursesService,
    ) { }

    async createEnrollment(
        createEnrollmentDto: CreateEnrollmentDto,
        studentId: number,
    ): Promise<Enrollment> {
        const student = await this.usersService.getUserById(studentId);
        const course = await this.coursesService.findOne(
            createEnrollmentDto.courseId,
        );

        // Verificar que el estudiante no esté ya inscrito
        const existingEnrollment = await this.enrollmentRepository.findOne({
            where: { student: { id: studentId }, course: { id: course.id } },
        });

        if (existingEnrollment) {
            throw new ConflictException(
                'Ya estás inscrito en este curso',
            );
        }

        const enrollment = this.enrollmentRepository.create({
            student,
            course,
            amountPaid: course.price,
            status: EnrollmentStatus.PENDING,
        });

        return this.enrollmentRepository.save(enrollment);
    }

    async approveEnrollment(
        enrollmentId: number,
        teacherId: number,
    ): Promise<Enrollment> {
        const enrollment = await this.enrollmentRepository.findOne({
            where: { id: enrollmentId },
            relations: ['course', 'course.teacher'],
        });

        if (!enrollment) {
            throw new NotFoundException('Inscripción no encontrada');
        }

        if (enrollment.course.teacher.id !== teacherId) {
            throw new ForbiddenException(
                'No tienes permiso para aprobar esta inscripción',
            );
        }

        enrollment.status = EnrollmentStatus.ACTIVE;
        enrollment.enabledAt = new Date();

        return this.enrollmentRepository.save(enrollment);
    }

    async cancelEnrollment(enrollmentId: number, userId: number): Promise<void> {
        const enrollment = await this.enrollmentRepository.findOne({
            where: { id: enrollmentId },
            relations: ['student'],
        });

        if (!enrollment) {
            throw new NotFoundException('Inscripción no encontrada');
        }

        if (enrollment.student.id !== userId) {
            throw new ForbiddenException(
                'No tienes permiso para cancelar esta inscripción',
            );
        }

        enrollment.status = EnrollmentStatus.CANCELLED;
        await this.enrollmentRepository.save(enrollment);
    }

    async getStudentCourses(studentId: number): Promise<Enrollment[]> {
        return this.enrollmentRepository.find({
            where: {
                student: { id: studentId },
                status: EnrollmentStatus.ACTIVE,
            },
            relations: ['course', 'course.videos', 'progress'],
            order: { createdAt: 'DESC' },
        });
    }

    async getCoursePendingEnrollments(
        courseId: number,
        teacherId: number,
    ): Promise<Enrollment[]> {
        const course = await this.coursesService.findOne(courseId);

        if (course.teacher.id !== teacherId) {
            throw new ForbiddenException(
                'No tienes permiso para ver esta información',
            );
        }

        return this.enrollmentRepository.find({
            where: {
                course: { id: courseId },
                status: EnrollmentStatus.PENDING,
            },
            relations: ['student'],
            order: { createdAt: 'ASC' },
        });
    }

    async getEnrollmentById(id: number): Promise<Enrollment> {
        const enrollment = await this.enrollmentRepository.findOne({
            where: { id },
            relations: ['course', 'student', 'progress'],
        });

        if (!enrollment) {
            throw new NotFoundException('Inscripción no encontrada');
        }

        return enrollment;
    }
}