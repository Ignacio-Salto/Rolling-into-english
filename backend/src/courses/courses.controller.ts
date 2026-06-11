import {
    Controller,
    Post,
    Body,
    Get,
    Param,
    UseGuards,
    Request,
} from '@nestjs/common';

import { CoursesService } from './courses.service';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles/roles.guard';
import { Roles } from '../auth/roles/roles.decorator';
import { UserRole } from '../users/user.entity';

import { CreateCourseDto } from './dto/create-course.dto';

@Controller('courses')
export class CoursesController {
    constructor(private coursesService: CoursesService) { }

    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    createCourse(
        @Body() body: CreateCourseDto,
        @Request() req: any,
    ) {
        return this.coursesService.createCourse(
            body.title,
            body.description,
            body.price,
            body.minVideosForMeeting,
            req.user.userId,
        );
    }

    @Get()
    findAll() {
        return this.coursesService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.coursesService.findOne(Number(id));
    }

    @Get(':id/students')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    getStudents(@Param('id') id: number) {
        return this.coursesService.getStudents(Number(id));
    }
}