import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    CreateDateColumn,
} from 'typeorm';

import { User } from '../users/user.entity';
import { Video } from '../videos/video.entity';

@Entity()
export class Progress {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    user: User;

    @ManyToOne(() => Video, { onDelete: 'CASCADE' })
    video: Video;

    @Column()
    score: number;

    @Column()
    passed: boolean;

    @CreateDateColumn()
    createdAt: Date;
}