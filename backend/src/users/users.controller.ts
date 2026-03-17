import {
    Controller,
    Get,
    Param,
    UseGuards,
    Request,
} from '@nestjs/common';

import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @UseGuards(JwtAuthGuard)
    @Get('/my-courses/:userId')
    getMyCourses(@Param('userId') userId: number) {
        return this.usersService.getMyCourses(Number(userId));
    }
}