import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    CreateDateColumn,
    Unique,
} from 'typeorm';
import { User } from '../users/user.entity';
import { Video } from '../videos/video.entity';
import { Enrollment } from '../enrollments/enrollment.entity';

@Entity()
@Unique(['student', 'video'])
export class StudentProgress {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    student: User;

    @ManyToOne(() => Video, { onDelete: 'CASCADE' })
    video: Video;

    @ManyToOne(() => Enrollment, (enrollment) => enrollment.progress, {
        onDelete: 'CASCADE',
    })
    enrollment: Enrollment;

    @Column({ type: 'boolean', default: false })
    watched: boolean;

    @Column({ type: 'float', nullable: true })
    watchedPercentage: number;

    @Column({ type: 'boolean', default: false })
    completed: boolean;

    @CreateDateColumn()
    completedAt: Date;
}