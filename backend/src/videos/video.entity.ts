import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    OneToOne,
    JoinColumn,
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

    @ManyToOne(() => Course, (course) => course.videos, {
        onDelete: 'CASCADE',
    })
    course: Course;

    @OneToOne(() => Activity, { nullable: true })
    @JoinColumn()
    activity: Activity;
}