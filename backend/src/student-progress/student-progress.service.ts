import {
    Injectable,
    NotFoundException,
    ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StudentProgress } from './student-progress.entity';
import { VideosService } from '../videos/videos.service';
import { EnrollmentsService } from '../enrollments/enrollments.service';
import { UpdateProgressDto } from './dto/update-progress.dto';

@Injectable()
export class StudentProgressService {
    constructor(
        @InjectRepository(StudentProgress)
        private progressRepository: Repository<StudentProgress>,
        private videosService: VideosService,
        private enrollmentsService: EnrollmentsService,
    ) { }

    async updateProgress(
        studentId: number,
        updateProgressDto: UpdateProgressDto,
    ): Promise<StudentProgress> {
        const video = await this.videosService.findOne(
            updateProgressDto.videoId,
        );
        const enrollment = await this.enrollmentsService.getEnrollmentById(
            updateProgressDto.enrollmentId,
        );

        if (enrollment.student.id !== studentId) {
            throw new ForbiddenException(
                'No tienes permiso para actualizar este progreso',
            );
        }

        let progress = await this.progressRepository.findOne({
            where: {
                student: { id: studentId },
                video: { id: updateProgressDto.videoId },
            },
        });

        if (!progress) {
            progress = this.progressRepository.create({
                student: { id: studentId },
                video,
                enrollment,
            });
        }

        progress.watched = true;
        progress.watchedPercentage =
            updateProgressDto.watchedPercentage || 100;

        if (updateProgressDto.watchedPercentage === 100) {
            progress.completed = true;
            progress.completedAt = new Date();
        }

        return this.progressRepository.save(progress);
    }

    async getVideoProgress(videoId: number, studentId: number) {
        return this.progressRepository.findOne({
            where: {
                video: { id: videoId },
                student: { id: studentId },
            },
        });
    }

    async getCourseProgress(courseId: number, studentId: number) {
        const progress = await this.progressRepository
            .createQueryBuilder('progress')
            .leftJoinAndSelect('progress.video', 'video')
            .leftJoinAndSelect('video.course', 'course')
            .where('course.id = :courseId', { courseId })
            .andWhere('progress.student.id = :studentId', { studentId })
            .orderBy('video.order', 'ASC')
            .getMany();

        return progress;
    }

    async markVideoAsCompleted(
        videoId: number,
        studentId: number,
        enrollmentId: number,
    ): Promise<StudentProgress> {
        let progress = await this.progressRepository.findOne({
            where: {
                student: { id: studentId },
                video: { id: videoId },
            },
        });

        if (!progress) {
            progress = this.progressRepository.create({
                student: { id: studentId },
                video: { id: videoId },
                enrollment: { id: enrollmentId },
            });
        }

        progress.completed = true;
        progress.watched = true;
        progress.watchedPercentage = 100;
        progress.completedAt = new Date();

        return this.progressRepository.save(progress);
    }
}