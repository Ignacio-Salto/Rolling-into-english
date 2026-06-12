import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    CreateDateColumn,
} from 'typeorm';
import { User } from '../users/user.entity';
import { Activity } from '../activities/activity.entity';

@Entity()
export class ActivitySubmission {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    student: User;

    @ManyToOne(() => Activity, (activity) => activity.submissions, {
        onDelete: 'CASCADE',
    })
    activity: Activity;

    @Column('json')
    answers: Record<number, number>; // { questionId: answerIndex }

    @Column('float')
    score: number;

    @Column('boolean')
    passed: boolean;

    @Column({ type: 'text', nullable: true })
    feedback: string;

    @CreateDateColumn()
    submittedAt: Date;
}