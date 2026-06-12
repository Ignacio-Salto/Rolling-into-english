import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    OneToMany,
    CreateDateColumn,
    UpdateDateColumn,
} from 'typeorm';
import { User } from '../users/user.entity';
import { Video } from '../videos/video.entity';
import { Enrollment } from '../enrollments/enrollment.entity';

@Entity()
export class Course {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column('text')
    description: string;

    @Column('decimal', { precision: 10, scale: 2 })
    price: number;

    @Column({ default: 0 })
    minVideosForMeeting: number;

    @Column('text', { nullable: true })
    imageUrl: string;

    @Column({ default: true })
    isActive: boolean;

    @ManyToOne(() => User, (user) => user.coursesTeached)
    teacher: User;

    @OneToMany(() => Video, (video) => video.course, { cascade: true })
    videos: Video[];

    @OneToMany(() => Enrollment, (enrollment) => enrollment.course, {
        cascade: true,
    })
    enrollments: Enrollment[];

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}