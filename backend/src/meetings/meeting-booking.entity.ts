import {
    Entity,
    PrimaryGeneratedColumn,
    ManyToOne,
    CreateDateColumn,
} from 'typeorm';

import { User } from '../users/user.entity';
import { MeetingSlot } from './meeting-slot.entity';

@Entity()
export class MeetingBooking {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    user: User;

    @ManyToOne(() => MeetingSlot, { onDelete: 'CASCADE' })
    slot: MeetingSlot;

    @CreateDateColumn()
    createdAt: Date;
}