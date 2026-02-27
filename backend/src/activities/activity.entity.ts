import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToOne,
    JoinColumn,
    OneToMany,
} from 'typeorm';
import { Video } from '../videos/video.entity';
import { Question } from './question.entity';

@Entity()
export class Activity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ default: 70 })
    minScore: number;

    @OneToOne(() => Video, (video) => video.activity, { onDelete: 'CASCADE' })
    @JoinColumn()
    video: Video;

    @OneToMany(() => Question, (question) => question.activity, {
        cascade: true,
    })
    questions: Question[];
}