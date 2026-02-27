import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from './user.entity';

@Controller('users')
export class UsersController {

    @Get('perfil')
    @UseGuards(JwtAuthGuard)
    getPerfil() {
        return { message: 'Ruta protegida válida con JWT' };
    }

    @Get('solo-docente')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    soloDocente() {
        return { message: 'Acceso permitido solo para DOCENTE' };
    }
}
