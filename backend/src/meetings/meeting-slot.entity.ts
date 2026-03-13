import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
} from 'typeorm';

@Entity()
export class MeetingSlot {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    date: string;

    @Column()
    time: string;

    @Column()
    zoomLink: string;

    @Column({ default: false })
    booked: boolean;

    @CreateDateColumn()
    createdAt: Date;
}