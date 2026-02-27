import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Activity } from './activity.entity';
import { Question } from './question.entity';
import { Video } from '../videos/video.entity';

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

    async create(data: any) {
        const video = await this.videoRepository.findOne({
            where: { id: data.videoId },
            relations: ['activity'],
        });

        if (!video) {
            throw new NotFoundException('Video no encontrado');
        }

        if (video.activity) {
            throw new Error('Este video ya tiene una actividad');
        }

        const activity = this.activityRepository.create({
            minScore: data.minScore,
            video,
        });

        const savedActivity = await this.activityRepository.save(activity);

        const questions = data.questions.map((q) =>
            this.questionRepository.create({
                question: q.question,
                options: q.options,
                correctAnswer: q.correctAnswer,
                activity: savedActivity,
            }),
        );

        await this.questionRepository.save(questions);

        return this.activityRepository.findOne({
            where: { id: savedActivity.id },
            relations: ['questions', 'video'],
        });
    }

    async findByVideo(videoId: number) {
        const activity = await this.activityRepository.findOne({
            where: { video: { id: videoId } },
            relations: ['questions'],
        });

        if (!activity) {
            throw new NotFoundException('Este video no tiene actividad');
        }

        // Muy importante: no enviamos correctAnswer al alumno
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
}