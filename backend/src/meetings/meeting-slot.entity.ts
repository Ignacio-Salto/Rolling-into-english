import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    OneToOne,
    Index
} from "typeorm";

import { MeetingBooking } from "./meeting-booking.entity";

@Entity()
@Index(["date", "time"], { unique: true }) // 🔥 CLAVE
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

    @OneToOne(() => MeetingBooking, (booking) => booking.slot)
    booking: MeetingBooking;

    @CreateDateColumn()
    createdAt: Date;
}