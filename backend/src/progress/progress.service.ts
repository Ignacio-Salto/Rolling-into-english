import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Progress } from './progress.entity';
import { User } from '../users/user.entity';
import { Video } from '../videos/video.entity';

@Injectable()
export class ProgressService {
    constructor(
        @InjectRepository(Progress)
        private progressRepository: Repository<Progress>,

        @InjectRepository(User)
        private userRepository: Repository<User>,

        @InjectRepository(Video)
        private videoRepository: Repository<Video>,
    ) { }

    async saveProgress(data: any) {
        const user = await this.userRepository.findOne({
            where: { id: data.userId },
        });

        if (!user) {
            throw new NotFoundException('Usuario no encontrado');
        }

        const video = await this.videoRepository.findOne({
            where: { id: data.videoId },
        });

        if (!video) {
            throw new NotFoundException('Video no encontrado');
        }

        const progress = this.progressRepository.create({
            user,
            video,
            score: data.score,
            passed: data.passed,
        });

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
}