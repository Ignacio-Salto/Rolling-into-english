import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Video } from './video.entity';
import { Course } from '../courses/course.entity';
import { CreateVideoDto } from './dto/create-video.dto';

@Injectable()
export class VideosService {
    constructor(
        @InjectRepository(Video)
        private videoRepository: Repository<Video>,

        @InjectRepository(Course)
        private courseRepository: Repository<Course>,
    ) { }

    async create(courseId: number, data: CreateVideoDto) {
        const course = await this.courseRepository.findOne({
            where: { id: courseId },
        });

        if (!course) {
            throw new NotFoundException('Curso no encontrado');
        }

        const lastVideo = await this.videoRepository.findOne({
            where: { course: { id: courseId } },
            order: { order: 'DESC' },
        });

        const order = lastVideo ? lastVideo.order + 1 : 1;

        const video = this.videoRepository.create({
            title: data.title,
            url: data.url,
            order,
            course,
        });

        return this.videoRepository.save(video);
    }

    async findByCourse(courseId: number) {
        return this.videoRepository.find({
            where: { course: { id: courseId } },
            order: { order: 'ASC' },
            relations: ['activity'],
        });
    }

    async findOne(id: number) {
        const video = await this.videoRepository.findOne({
            where: { id },
            relations: ['activity', 'course'],
        });

        if (!video) {
            throw new NotFoundException('Video no encontrado');
        }

        return video;
    }

    async remove(id: number) {
        const video = await this.findOne(id);
        return this.videoRepository.remove(video);
    }
}