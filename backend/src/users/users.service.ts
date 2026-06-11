import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from './user.entity';
import { Enrollment } from '../enrollments/enrollment.entity';
import { Video } from '../videos/video.entity';
import { Progress } from '../progress/progress.entity';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,

        @InjectRepository(Enrollment)
        private enrollmentRepository: Repository<Enrollment>,

        @InjectRepository(Video)
        private videoRepository: Repository<Video>,

        @InjectRepository(Progress)
        private progressRepository: Repository<Progress>,
    ) { }

    async findByEmail(email: string) {
        return this.userRepository.findOne({
            where: { email },
        });
    }

    async findById(id: number) {
        return this.userRepository.findOne({
            where: { id },
        });
    }

    async createAlumno(name: string, email: string, password: string) {
        const user = this.userRepository.create({
            name,
            email,
            password,
            role: UserRole.ALUMNO,
        });

        return this.userRepository.save(user);
    }

    async createDocenteIfNotExists() {
        const email = 'docentetest@academia.com';

        const existing = await this.userRepository.findOne({
            where: { email },
        });

        if (existing) return;

        const hashedPassword = await bcrypt.hash('123456', 10);

        const teacher = this.userRepository.create({
            name: 'Docente',
            email,
            password: hashedPassword,
            role: UserRole.DOCENTE,
        });

        await this.userRepository.save(teacher);

        console.log('Docente creado correctamente');
    }

    async getMyCourses(userId: number) {
        const enrollments = await this.enrollmentRepository.find({
            where: {
                user: { id: userId },
                enabled: true,
            },
            relations: ['course'],
        });

        const result: any[] = [];

        for (const enrollment of enrollments) {
            const course = enrollment.course;

            const videos = await this.videoRepository.find({
                where: { course: { id: course.id } },
            });

            const totalVideos = videos.length;

            const progress = await this.progressRepository.find({
                where: {
                    user: { id: userId },
                },
                relations: ['video'],
            });

            const passedVideoIds = progress
                .filter((p) => p.passed)
                .map((p) => p.video.id);

            const completedVideos = videos.filter((v) =>
                passedVideoIds.includes(v.id),
            ).length;

            const percentage =
                totalVideos === 0
                    ? 0
                    : Math.floor((completedVideos / totalVideos) * 100);

            result.push({
                courseId: course.id,
                title: course.title,
                progress: percentage,
            });
        }

        return result;
    }
}