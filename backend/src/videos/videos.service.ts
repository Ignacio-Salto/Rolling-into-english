import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Video } from './video.entity';
import { Course } from '../courses/course.entity';
import { Progress } from '../progress/progress.entity';

@Injectable()
export class VideosService {
    constructor(
        @InjectRepository(Video)
        private videoRepository: Repository<Video>,

        @InjectRepository(Course)
        private courseRepository: Repository<Course>,

        @InjectRepository(Progress)
        private progressRepository: Repository<Progress>,
    ) { }

    async createVideo(courseId: number, data: any) {
        const course = await this.courseRepository.findOne({
            where: { id: courseId },
        });

        if (!course) {
            throw new NotFoundException('Curso no encontrado');
        }

        const video = this.videoRepository.create({
            title: data.title,
            url: data.url,
            order: data.order,
            course,
        });

        return this.videoRepository.save(video);
    }

    async getVideosByCourse(courseId: number, userId: number) {
        const videos = await this.videoRepository.find({
            where: { course: { id: courseId } },
            order: { order: 'ASC' },
        });

        if (!videos.length) return [];

        const progress = await this.progressRepository.find({
            where: { user: { id: userId } },
            relations: ['video'],
        });

        const completedVideoIds = progress
            .filter((p) => p.passed)
            .map((p) => p.video.id);

        const result = videos.map((video, index) => {
            let locked = true;

            if (index === 0) {
                locked = false;
            } else {
                const previousVideo = videos[index - 1];

                if (completedVideoIds.includes(previousVideo.id)) {
                    locked = false;
                }
            }

            return {
                id: video.id,
                title: video.title,
                url: video.url,
                order: video.order,
                locked,
                completed: completedVideoIds.includes(video.id), // 🔥 CLAVE
            };
        });

        return result;
    }

    async getVideo(id: number) {
        const video = await this.videoRepository.findOne({
            where: { id },
            relations: ['course'],
        });

        if (!video) {
            throw new NotFoundException('Video no encontrado');
        }

        return video;
    }

    async deleteVideo(id: number) {
        const video = await this.videoRepository.findOne({
            where: { id },
        });

        if (!video) {
            throw new NotFoundException('Video no encontrado');
        }

        return this.videoRepository.remove(video);
    }
}