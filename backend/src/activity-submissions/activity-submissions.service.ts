import {
    Injectable,
    NotFoundException,
    ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActivitySubmission } from './activity-submission.entity';
import { SubmitActivityDto } from './dto/submit-activity.dto';
import { ActivitiesService } from '../activities/activities.service';
import { UsersService } from '../users/users.service';

@Injectable()
export class ActivitySubmissionsService {
    constructor(
        @InjectRepository(ActivitySubmission)
        private submissionRepository: Repository<ActivitySubmission>,
        private activitiesService: ActivitiesService,
        private usersService: UsersService,
    ) { }

    async submitActivity(
        studentId: number,
        submitActivityDto: SubmitActivityDto,
    ): Promise<ActivitySubmission> {
        const student = await this.usersService.getUserById(studentId);
        const activity =
            await this.activitiesService.getActivityWithAnswers(
                submitActivityDto.activityId,
            );

        // Calcular puntaje
        let correctAnswers = 0;
        const answers: Record<number, number> = {};

        submitActivityDto.answers.forEach((answer) => {
            const question = activity.questions.find(
                (q) => q.id === answer.questionId,
            );

            if (question) {
                answers[answer.questionId] = answer.selectedOption;

                // Verificar si la respuesta es correcta
                if (question.correctAnswer === answer.selectedOption) {
                    correctAnswers++;
                }
            }
        });

        const score = Math.round(
            (correctAnswers / activity.questions.length) * 100,
        );
        const passed = score >= activity.minScore;

        const submission = this.submissionRepository.create({
            student,
            activity,
            answers,
            score,
            passed,
            feedback: passed
                ? '¡Felicidades! Pasaste la actividad correctamente.'
                : `Puntuación: ${score}%. Necesitabas ${activity.minScore}% para pasar. Intenta nuevamente.`,
        });

        return this.submissionRepository.save(submission);
    }

    async getActivitySubmission(submissionId: number, studentId: number) {
        const submission = await this.submissionRepository.findOne({
            where: { id: submissionId, student: { id: studentId } },
            relations: ['activity', 'activity.questions', 'student'],
        });

        if (!submission) {
            throw new NotFoundException('Envío no encontrado');
        }

        return submission;
    }

    async getStudentActivitySubmissions(
        activityId: number,
        studentId: number,
    ) {
        return this.submissionRepository.find({
            where: {
                activity: { id: activityId },
                student: { id: studentId },
            },
            order: { submittedAt: 'DESC' },
        });
    }

    async getActivitySubmissionsForTeacher(
        activityId: number,
        teacherId: number,
    ) {
        const activity =
            await this.activitiesService.getActivityWithAnswers(activityId);

        // Verificar que el docente sea el dueño del video
        const video = activity.video;
        const course = video.course;

        if (course.teacher.id !== teacherId) {
            throw new ForbiddenException(
                'No tienes permiso para ver estas respuestas',
            );
        }

        return this.submissionRepository.find({
            where: { activity: { id: activityId } },
            relations: ['student'],
            order: { submittedAt: 'DESC' },
        });
    }

    async getStudentProgress(
        courseId: number,
        studentId: number,
        teacherId: number,
    ) {
        // Verificar que el docente es dueño del curso
        const submissions = await this.submissionRepository
            .createQueryBuilder('submission')
            .leftJoinAndSelect('submission.activity', 'activity')
            .leftJoinAndSelect('activity.video', 'video')
            .leftJoinAndSelect('video.course', 'course')
            .where('course.id = :courseId', { courseId })
            .andWhere('submission.student.id = :studentId', { studentId })
            .orderBy('video.order', 'ASC')
            .getMany();

        return submissions;
    }
}