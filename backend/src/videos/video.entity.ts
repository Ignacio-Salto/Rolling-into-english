import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    OneToOne,
    JoinColumn,
    CreateDateColumn,
} from 'typeorm';
import { Course } from '../courses/course.entity';
import { Activity } from '../activities/activity.entity';

@Entity()
export class Video {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column()
    url: string;

    @Column()
    order: number;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ default: true })
    isActive: boolean;

    @ManyToOne(() => Course, (course) => course.videos, {
        onDelete: 'CASCADE',
    })
    course: Course;

    @OneToOne(() => Activity, (activity) => activity.video, {
        nullable: true,
        cascade: true,
    })
    @JoinColumn()
    activity: Activity;

    @CreateDateColumn()
    createdAt: Date;
}