import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Activity } from './activity.entity';

@Entity()
export class Question {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    question: string;

    @Column('simple-array')
    options: string[];

    @Column()
    correctAnswer: number;

    @ManyToOne(() => Activity, (activity) => activity.questions, {
        onDelete: 'CASCADE',
    })
    activity: Activity;

    @Column({ default: 'multiple' })
    type: string;
}