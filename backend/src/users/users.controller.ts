import {
    Controller,
    Get,
    UseGuards,
    Request,
    Param,
    ParseIntPipe,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from './user.entity';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) { }

    @Get('me')
    @UseGuards(JwtAuthGuard)
    async getProfile(@Request() req: any) {
        const user = await this.usersService.getUserById(req.user.userId);
        // No retornar la contraseña
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }

    @Get('teachers')
    async getAllTeachers() {
        return this.usersService.getAllTeachers();
    }

    @Get(':id')
    async getUserById(@Param('id', ParseIntPipe) id: number) {
        const user = await this.usersService.getUserById(id);
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }

    @Get('admin/all-students')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    async getAllStudents() {
        return this.usersService.getAllStudents();
    }
}