import {
    Injectable,
    NotFoundException,
    ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from './course.entity';
import { UsersService } from '../users/users.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CoursesService {
    constructor(
        @InjectRepository(Course)
        private courseRepository: Repository<Course>,
        private usersService: UsersService,
    ) { }

    async createCourse(
        createCourseDto: CreateCourseDto,
        teacherId: number,
    ): Promise<Course> {
        const teacher = await this.usersService.getUserById(teacherId);

        const course = this.courseRepository.create({
            title: createCourseDto.title,
            description: createCourseDto.description,
            price: createCourseDto.price,
            minVideosForMeeting: createCourseDto.minVideosForMeeting || 0,
            imageUrl: createCourseDto.imageUrl,
            teacher,
        });

        return this.courseRepository.save(course);
    }

    async findAll(): Promise<Course[]> {
        return this.courseRepository.find({
            where: { isActive: true },
            relations: ['teacher', 'videos', 'enrollments'],
            order: { createdAt: 'DESC' },
        });
    }

    async findOne(id: number): Promise<Course> {
        const course = await this.courseRepository.findOne({
            where: { id, isActive: true },
            relations: ['teacher', 'videos', 'videos.activity', 'enrollments'],
        });

        if (!course) {
            throw new NotFoundException('Curso no encontrado');
        }

        return course;
    }

    async findByTeacher(teacherId: number): Promise<Course[]> {
        return this.courseRepository.find({
            where: { teacher: { id: teacherId }, isActive: true },
            relations: ['videos', 'enrollments'],
            order: { createdAt: 'DESC' },
        });
    }

    async updateCourse(
        id: number,
        updateCourseDto: UpdateCourseDto,
        teacherId: number,
    ): Promise<Course> {
        const course = await this.courseRepository.findOne({
            where: { id },
            relations: ['teacher'],
        });

        if (!course) {
            throw new NotFoundException('Curso no encontrado');
        }

        if (course.teacher.id !== teacherId) {
            throw new ForbiddenException(
                'No tienes permiso para editar este curso',
            );
        }

        Object.assign(course, updateCourseDto);
        return this.courseRepository.save(course);
    }

    async deleteCourse(id: number, teacherId: number): Promise<void> {
        const course = await this.courseRepository.findOne({
            where: { id },
            relations: ['teacher'],
        });

        if (!course) {
            throw new NotFoundException('Curso no encontrado');
        }

        if (course.teacher.id !== teacherId) {
            throw new ForbiddenException(
                'No tienes permiso para eliminar este curso',
            );
        }

        course.isActive = false;
        await this.courseRepository.save(course);
    }

    async getCoursesWithStudentCount(): Promise<any[]> {
        const courses = await this.courseRepository
            .createQueryBuilder('course')
            .leftJoin('course.enrollments', 'enrollment')
            .where('course.isActive = :isActive', { isActive: true })
            .select('course.id')
            .addSelect('course.title')
            .addSelect('course.price')
            .addSelect('COUNT(enrollment.id)', 'studentCount')
            .groupBy('course.id')
            .orderBy('course.createdAt', 'DESC')
            .getRawMany();

        return courses;
    }
}