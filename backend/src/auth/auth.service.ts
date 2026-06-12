import {
    Injectable,
    UnauthorizedException,
    ConflictException,
    BadRequestException,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from '../users/user.entity';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) { }

    async register(name: string, email: string, password: string) {
        if (!name || !email || !password) {
            throw new BadRequestException('Todos los campos son requeridos');
        }

        if (password.length < 6) {
            throw new BadRequestException(
                'La contraseña debe tener mínimo 6 caracteres',
            );
        }

        const existingUser = await this.usersService.findByEmail(email);

        if (existingUser) {
            throw new ConflictException('El email ya está registrado');
        }

        const user = await this.usersService.createAlumno(name, email, password);

        return this.generateToken(user);
    }

    async login(email: string, password: string) {
        if (!email || !password) {
            throw new BadRequestException('Email y contraseña son requeridos');
        }

        const user = await this.usersService.findByEmail(email);

        if (!user) {
            throw new UnauthorizedException('Credenciales inválidas');
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            throw new UnauthorizedException('Credenciales inválidas');
        }

        return this.generateToken(user);
    }

    private generateToken(user: User) {
        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role,
            name: user.name,
        };

        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        };
    }
}