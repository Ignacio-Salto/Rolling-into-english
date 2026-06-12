import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    OneToMany,
    CreateDateColumn,
    UpdateDateColumn,
    Unique,
} from 'typeorm';
import { User } from '../users/user.entity';
import { Course } from '../courses/course.entity';
import { StudentProgress } from '../student-progress/student-progress.entity';

export enum EnrollmentStatus {
    PENDING = 'PENDING',
    ACTIVE = 'ACTIVE',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED',
}

@Entity()
@Unique(['student', 'course'])
export class Enrollment {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, (user) => user.enrollments, {
        onDelete: 'CASCADE',
    })
    student: User;

    @ManyToOne(() => Course, (course) => course.enrollments, {
        onDelete: 'CASCADE',
    })
    course: Course;

    @Column({
        type: 'enum',
        enum: EnrollmentStatus,
        default: EnrollmentStatus.PENDING,
    })
    status: EnrollmentStatus;

    @Column('decimal', { precision: 10, scale: 2 })
    amountPaid: number;

    @Column({ nullable: true })
    paymentId: string;

    @Column({ nullable: true })
    enabledAt: Date;

    @OneToMany(
        () => StudentProgress,
        (progress) => progress.enrollment,
        { cascade: true },
    )
    progress: StudentProgress[];

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}