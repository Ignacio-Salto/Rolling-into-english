import {
    Injectable,
    NotFoundException,
    ForbiddenException,
    BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Activity } from './activity.entity';
import { Question } from './question.entity';
import { Video } from '../videos/video.entity';
import { CreateActivityDto } from './dto/create-activity.dto';

@Injectable()
export class ActivitiesService {
    constructor(
        @InjectRepository(Activity)
        private activityRepository: Repository<Activity>,

        @InjectRepository(Question)
        private questionRepository: Repository<Question>,

        @InjectRepository(Video)
        private videoRepository: Repository<Video>,
    ) { }

    async create(
        createActivityDto: CreateActivityDto,
        teacherId: number,
    ): Promise<Activity> {
        const video = await this.videoRepository.findOne({
            where: { id: createActivityDto.videoId },
            relations: ['activity', 'course', 'course.teacher'],
        });

        if (!video) {
            throw new NotFoundException('Video no encontrado');
        }

        if (video.course.teacher.id !== teacherId) {
            throw new ForbiddenException(
                'No tienes permiso para agregar actividades a este video',
            );
        }

        if (video.activity) {
            throw new BadRequestException(
                'Este video ya tiene una actividad asignada',
            );
        }

        if (
            !createActivityDto.questions ||
            createActivityDto.questions.length === 0
        ) {
            throw new BadRequestException(
                'La actividad debe tener al menos una pregunta',
            );
        }

        const activity = this.activityRepository.create({
            minScore: createActivityDto.minScore || 70,
            video,
        });

        const savedActivity = await this.activityRepository.save(activity);

        const questions = createActivityDto.questions.map((q) =>
            this.questionRepository.create({
                question: q.question,
                options: q.options,
                correctAnswer: q.correctAnswer,
                activity: savedActivity,
            }),
        );

        await this.questionRepository.save(questions);

        const createdActivity = await this.activityRepository.findOne({
            where: { id: savedActivity.id },
            relations: ['questions', 'video'],
        });

        if (!createdActivity) {
            throw new NotFoundException('Error al crear la actividad');
        }

        return createdActivity;
    }

    async findByVideo(videoId: number): Promise<any> {
        const activity = await this.activityRepository.findOne({
            where: { video: { id: videoId }, isActive: true },
            relations: ['questions'],
        });

        if (!activity) {
            throw new NotFoundException('Este video no tiene actividad');
        }

        // No enviar correctAnswer al alumno
        return {
            id: activity.id,
            minScore: activity.minScore,
            questions: activity.questions.map((q) => ({
                id: q.id,
                question: q.question,
                options: q.options,
            })),
        };
    }

    async findById(id: number): Promise<Activity> {
        const activity = await this.activityRepository.findOne({
            where: { id, isActive: true },
            relations: ['questions', 'video'],
        });

        if (!activity) {
            throw new NotFoundException('Actividad no encontrada');
        }

        return activity;
    }

    async getActivityWithAnswers(id: number): Promise<Activity> {
        const activity = await this.activityRepository.findOne({
            where: { id, isActive: true },
            relations: ['questions', 'video'],
        });

        if (!activity) {
            throw new NotFoundException('Actividad no encontrada');
        }

        return activity;
    }
}