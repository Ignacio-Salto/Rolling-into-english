import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { UsersService } from '../users/users.service';

@Injectable()
export class SeedService implements OnModuleInit {

    private readonly logger = new Logger(SeedService.name);

    constructor(private readonly usersService: UsersService) { }

    async onModuleInit() {

        this.logger.log('Ejecutando seed...');

        await this.usersService.createDocenteIfNotExists();

        this.logger.log('Seed terminado');

    }

}