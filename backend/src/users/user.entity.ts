import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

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

    @CreateDateColumn()
    createdAt: Date;
}
