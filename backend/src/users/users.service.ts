import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from './user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
    ) { }

    async createAlumno(
        name: string,
        email: string,
        password: string,
    ): Promise<User> {
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = this.userRepository.create({
            name,
            email,
            password: hashedPassword,
            role: UserRole.ALUMNO,
        });

        return this.userRepository.save(user);
    }

    async createDocenteIfNotExists(): Promise<void> {
        const existing = await this.userRepository.findOne({
            where: { role: UserRole.DOCENTE },
        });

        if (!existing) {
            const hashedPassword = await bcrypt.hash('admin123', 10);

            const docente = this.userRepository.create({
                name: 'Docente Principal',
                email: 'docente@academia.com',
                password: hashedPassword,
                role: UserRole.DOCENTE,
            });

            await this.userRepository.save(docente);
            console.log('✅ Docente creado correctamente');
        }
    }

    async findByEmail(email: string): Promise<User | null> {
        return this.userRepository.findOne({ where: { email } });
    }

    async findById(id: number): Promise<User | null> {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException('Usuario no encontrado');
        }
        return user;
    }

    async getAllTeachers(): Promise<User[]> {
        return this.userRepository.find({
            where: { role: UserRole.DOCENTE },
        });
    }

    async getAllStudents(): Promise<User[]> {
        return this.userRepository.find({
            where: { role: UserRole.ALUMNO },
        });
    }

    async getUserById(id: number): Promise<User> {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException('Usuario no encontrado');
        }
        return user;
    }
}