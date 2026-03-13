import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    OneToMany,
    CreateDateColumn,
} from 'typeorm';
import { User } from '../users/user.entity';
import { Video } from '../videos/video.entity';

@Entity()
export class Course {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column('text')
    description: string;

    @Column('decimal')
    price: number;

    @Column()
    minVideosForMeeting: number;

    @ManyToOne(() => User)
    teacher: User;

    @OneToMany(() => Video, (video) => video.course)
    videos: Video[];

    @CreateDateColumn()
    createdAt: Date;
}