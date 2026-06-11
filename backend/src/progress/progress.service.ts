import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Progress } from './progress.entity';
import { User } from '../users/user.entity';
import { Video } from '../videos/video.entity';
import { Course } from '../courses/course.entity';

@Injectable()
export class ProgressService {
    constructor(
        @InjectRepository(Progress)
        private progressRepository: Repository<Progress>,

        @InjectRepository(User)
        private userRepository: Repository<User>,

        @InjectRepository(Video)
        private videoRepository: Repository<Video>,

        @InjectRepository(Course)
        private courseRepository: Repository<Course>,
    ) { }

    async saveProgress(data: any) {
        const user = await this.userRepository.findOne({
            where: { id: data.userId },
        });

        if (!user) throw new NotFoundException('Usuario no encontrado');

        const video = await this.videoRepository.findOne({
            where: { id: data.videoId },
        });

        if (!video) throw new NotFoundException('Video no encontrado');

        let progress = await this.progressRepository.findOne({
            where: {
                user: { id: data.userId },
                video: { id: data.videoId },
            },
        });

        if (progress) {
            // 🔥 actualizar intento
            progress.score = data.score;
            progress.passed = data.passed;
        } else {
            // 🔥 crear nuevo
            progress = this.progressRepository.create({
                user,
                video,
                score: data.score,
                passed: data.passed,
            });
        }

        return this.progressRepository.save(progress);
    }

    async getUserProgress(userId: number) {
        return this.progressRepository.find({
            where: { user: { id: userId } },
            relations: ['video'],
        });
    }

    async getVideoProgress(userId: number, videoId: number) {
        return this.progressRepository.findOne({
            where: {
                user: { id: userId },
                video: { id: videoId },
            },
            relations: ['video'],
        });
    }

    async getCourseProgress(courseId: number, userId: number) {
        const course = await this.courseRepository.findOne({
            where: { id: courseId },
        });

        if (!course) {
            throw new NotFoundException('Curso no encontrado');
        }

        const videos = await this.videoRepository.find({
            where: { course: { id: courseId } },
            order: { order: 'ASC' },
        });

        const totalVideos = videos.length;

        if (totalVideos === 0) {
            return {
                courseId,
                totalVideos: 0,
                completedVideos: 0,
                progress: 0,
                nextVideoId: null,
            };
        }

        const progressRecords = await this.progressRepository.find({
            where: {
                user: { id: userId },
            },
            relations: ['video'],
        });

        const passedVideoIds = progressRecords
            .filter((p) => p.passed)
            .map((p) => p.video.id);

        const completedVideos = videos.filter((v) =>
            passedVideoIds.includes(v.id),
        ).length;

        const progress = Math.floor((completedVideos / totalVideos) * 100);

        const nextVideo = videos.find(
            (video) => !passedVideoIds.includes(video.id),
        );

        return {
            courseId,
            totalVideos,
            completedVideos,
            progress,
            nextVideoId: nextVideo ? nextVideo.id : null,
        };
    }
}