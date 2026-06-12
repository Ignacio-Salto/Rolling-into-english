import {
    Injectable,
    NotFoundException,
    ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Video } from './video.entity';
import { Course } from '../courses/course.entity';
import { CreateVideoDto } from './dto/create-video.dto';
import { UpdateVideoDto } from './dto/update-video.dto';

@Injectable()
export class VideosService {
    constructor(
        @InjectRepository(Video)
        private videoRepository: Repository<Video>,

        @InjectRepository(Course)
        private courseRepository: Repository<Course>,
    ) { }

    async create(
        courseId: number,
        data: CreateVideoDto,
        teacherId: number,
    ): Promise<Video> {
        const course = await this.courseRepository.findOne({
            where: { id: courseId },
            relations: ['teacher'],
        });

        if (!course) {
            throw new NotFoundException('Curso no encontrado');
        }

        if (course.teacher.id !== teacherId) {
            throw new ForbiddenException(
                'No tienes permiso para agregar videos a este curso',
            );
        }

        const lastVideo = await this.videoRepository.findOne({
            where: { course: { id: courseId } },
            order: { order: 'DESC' },
        });

        const order = lastVideo ? lastVideo.order + 1 : 1;

        const video = this.videoRepository.create({
            title: data.title,
            url: data.url,
            description: data.description,
            order,
            course,
        });

        return this.videoRepository.save(video);
    }

    async findByCourse(courseId: number): Promise<Video[]> {
        return this.videoRepository.find({
            where: { course: { id: courseId }, isActive: true },
            order: { order: 'ASC' },
            relations: ['activity', 'activity.questions'],
        });
    }

    async findOne(id: number): Promise<Video> {
        const video = await this.videoRepository.findOne({
            where: { id, isActive: true },
            relations: ['activity', 'activity.questions', 'course'],
        });

        if (!video) {
            throw new NotFoundException('Video no encontrado');
        }

        return video;
    }

    async update(
        id: number,
        data: UpdateVideoDto,
        teacherId: number,
    ): Promise<Video> {
        const video = await this.videoRepository.findOne({
            where: { id },
            relations: ['course', 'course.teacher'],
        });

        if (!video) {
            throw new NotFoundException('Video no encontrado');
        }

        if (video.course.teacher.id !== teacherId) {
            throw new ForbiddenException(
                'No tienes permiso para editar este video',
            );
        }

        Object.assign(video, data);
        return this.videoRepository.save(video);
    }

    async remove(id: number, teacherId: number): Promise<void> {
        const video = await this.videoRepository.findOne({
            where: { id },
            relations: ['course', 'course.teacher'],
        });

        if (!video) {
            throw new NotFoundException('Video no encontrado');
        }

        if (video.course.teacher.id !== teacherId) {
            throw new ForbiddenException(
                'No tienes permiso para eliminar este video',
            );
        }

        video.isActive = false;
        await this.videoRepository.save(video);
    }
}