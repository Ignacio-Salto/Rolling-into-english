import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    OneToMany,
    CreateDateColumn,
} from 'typeorm';
import { User } from '../users/user.entity';
import { Booking } from '../bookings/booking.entity';

export enum DayOfWeek {
    MONDAY = 0,
    TUESDAY = 1,
    WEDNESDAY = 2,
    THURSDAY = 3,
    FRIDAY = 4,
    SATURDAY = 5,
    SUNDAY = 6,
}

@Entity()
export class Schedule {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, (user) => user.schedules, {
        onDelete: 'CASCADE',
    })
    teacher: User;

    @Column({
        type: 'enum',
        enum: DayOfWeek,
    })
    dayOfWeek: DayOfWeek;

    @Column({ type: 'time' })
    startTime: string;

    @Column({ type: 'time' })
    endTime: string;

    @Column({ type: 'int', default: 60 })
    durationMinutes: number;

    @Column({ type: 'boolean', default: true })
    isActive: boolean;

    @OneToMany(() => Booking, (booking) => booking.schedule, {
        cascade: true,
    })
    bookings: Booking[];

    @CreateDateColumn()
    createdAt: Date;
}