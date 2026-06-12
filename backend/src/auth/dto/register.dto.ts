import {
    IsEmail,
    IsString,
    MinLength,
    IsOptional,
    IsEnum,
} from 'class-validator';
import { UserRole } from '../../users/user.entity';

export class RegisterDto {
    @IsString({ message: 'El nombre debe ser un string' })
    @MinLength(3, { message: 'El nombre debe tener mínimo 3 caracteres' })
    name: string;

    @IsEmail({}, { message: 'Email debe ser un correo válido' })
    email: string;

    @IsString()
    @MinLength(6, { message: 'La contraseña debe tener mínimo 6 caracteres' })
    password: string;

    @IsOptional()
    @IsEnum(UserRole, { message: 'El rol debe ser ALUMNO o DOCENTE' })
    role?: UserRole;
}