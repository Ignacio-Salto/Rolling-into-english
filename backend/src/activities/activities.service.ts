import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Activity } from './activity.entity';
import { Question } from './question.entity';
import { Video } from '../videos/video.entity';

import { Progress } from '../progress/progress.entity';
import { User } from '../users/user.entity';

@Injectable()
export class ActivitiesService {
    constructor(
        @InjectRepository(Activity)
        private activityRepository: Repository<Activity>,

        @InjectRepository(Question)
        private questionRepository: Repository<Question>,

        @InjectRepository(Video)
        private videoRepository: Repository<Video>,

        @InjectRepository(Progress)
        private progressRepository: Repository<Progress>,

        @InjectRepository(User)
        private userRepository: Repository<User>,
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
                type: q.type || 'multiple', // 🔥 CLAVE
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

        return {
            id: activity.id,
            minScore: activity.minScore,
            questions: activity.questions.map((q) => ({
                id: q.id,
                question: q.question,
                options: q.options,
                type: q.type, // 🔥 CLAVE
            }))
        };
    }

    async submitActivity(data: any) {
        const activity = await this.activityRepository.findOne({
            where: { id: data.activityId },
            relations: ['questions', 'video'],
        });

        if (!activity) {
            throw new NotFoundException('Actividad no encontrada');
        }

        const user = await this.userRepository.findOne({
            where: { id: data.userId },
        });

        if (!user) {
            throw new NotFoundException('Usuario no encontrado');
        }

        let correct = 0;

        const results: { questionId: number; correct: boolean }[] = [];

        for (const answer of data.answers) {
            const question = activity.questions.find(
                (q) => q.id === answer.questionId,
            );

            if (!question) continue;

            const isCorrect = question.correctAnswer === answer.answer;

            if (isCorrect) correct++;

            results.push({
                questionId: question.id,
                correct: isCorrect,
            });
        }

        const total = activity.questions.length;

        const score = Math.round((correct / total) * 100);

        const passed = score >= activity.minScore;

        let progress = await this.progressRepository.findOne({
            where: {
                user: { id: user.id },
                video: { id: activity.video.id },
            },
        });

        if (progress) {
            // Si ya existe, actualizar
            progress.score = score;
            progress.passed = passed;
        } else {
            // Si no existe, crear
            progress = this.progressRepository.create({
                user,
                video: activity.video,
                score,
                passed,
            });
        }

        await this.progressRepository.save(progress);

        return {
            score,
            passed,
            results,
        };
    }
}