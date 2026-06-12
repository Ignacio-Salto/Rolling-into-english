import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    OneToMany,
} from 'typeorm';
import { Course } from '../courses/course.entity';
import { Enrollment } from '../enrollments/enrollment.entity';
import { Schedule } from '../schedules/schedule.entity';

export enum UserRole {
    ALUMNO = 'ALUMNO',
    DOCENTE = 'DOCENTE',
}

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ unique: true })
    email: string;

    @Column()
    password: string;

    @Column({
        type: 'enum',
        enum: UserRole,
        default: UserRole.ALUMNO,
    })
    role: UserRole;

    @Column({ type: 'text', nullable: true })
    profileImage: string;

    @Column({ default: true })
    isActive: boolean;

    @OneToMany(() => Course, (course) => course.teacher)
    coursesTeached: Course[];

    @OneToMany(() => Enrollment, (enrollment) => enrollment.student)
    enrollments: Enrollment[];

    @OneToMany(() => Schedule, (schedule) => schedule.teacher)
    schedules: Schedule[];

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}