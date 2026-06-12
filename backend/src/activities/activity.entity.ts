import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToOne,
    JoinColumn,
    OneToMany,
    CreateDateColumn,
} from 'typeorm';
import { Video } from '../videos/video.entity';
import { Question } from './question.entity';
import { ActivitySubmission } from '../activity-submissions/activity-submission.entity';

@Entity()
export class Activity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'int', default: 70 })
    minScore: number;

    @Column({ type: 'boolean', default: true })
    isActive: boolean;

    @OneToOne(() => Video, (video) => video.activity, { onDelete: 'CASCADE' })
    @JoinColumn()
    video: Video;

    @OneToMany(() => Question, (question) => question.activity, {
        cascade: true,
    })
    questions: Question[];

    @OneToMany(
        () => ActivitySubmission,
        (submission) => submission.activity,
        { cascade: true },
    )
    submissions: ActivitySubmission[];

    @CreateDateColumn()
    createdAt: Date;
}