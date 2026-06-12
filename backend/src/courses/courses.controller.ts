import {
    Controller,
    Post,
    Body,
    Get,
    Param,
    UseGuards,
    Request,
    Put,
    Delete,
    ParseIntPipe,
} from '@nestjs/common';
import { CoursesService } from './courses.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Controller('courses')
export class CoursesController {
    constructor(private coursesService: CoursesService) { }

    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    async createCourse(
        @Body() createCourseDto: CreateCourseDto,
        @Request() req: any,
    ) {
        return this.coursesService.createCourse(
            createCourseDto,
            req.user.userId,
        );
    }

    @Get()
    async findAll() {
        return this.coursesService.findAll();
    }

    @Get('stats/all')
    async getCoursesWithStats() {
        return this.coursesService.getCoursesWithStudentCount();
    }

    @Get('teacher/my-courses')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    async getTeacherCourses(@Request() req: any) {
        return this.coursesService.findByTeacher(req.user.userId);
    }

    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
        return this.coursesService.findOne(id);
    }

    @Put(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    async updateCourse(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateCourseDto: UpdateCourseDto,
        @Request() req: any,
    ) {
        return this.coursesService.updateCourse(
            id,
            updateCourseDto,
            req.user.userId,
        );
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCENTE)
    async deleteCourse(
        @Param('id', ParseIntPipe) id: number,
        @Request() req: any,
    ) {
        await this.coursesService.deleteCourse(id, req.user.userId);
        return { message: 'Curso eliminado correctamente' };
    }
}