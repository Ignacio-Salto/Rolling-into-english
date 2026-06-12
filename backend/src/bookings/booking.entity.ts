import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    CreateDateColumn,
    UpdateDateColumn,
} from 'typeorm';
import { User } from '../users/user.entity';
import { Schedule } from '../schedules/schedule.entity';

export enum BookingStatus {
    CONFIRMED = 'CONFIRMED',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED',
}

@Entity()
export class Booking {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Schedule, (schedule) => schedule.bookings, {
        onDelete: 'CASCADE',
    })
    schedule: Schedule;

    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    student: User;

    @Column({ type: 'timestamp' })
    bookingTime: Date;

    @Column({
        type: 'enum',
        enum: BookingStatus,
        default: BookingStatus.CONFIRMED,
    })
    status: BookingStatus;

    @Column({ type: 'text', nullable: true })
    zoomLink: string;

    @Column({ type: 'text', nullable: true })
    notes: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}