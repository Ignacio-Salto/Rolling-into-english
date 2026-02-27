import { Injectable, OnModuleInit } from '@nestjs/common';
import { UsersService } from '../users/users.service';

@Injectable()
export class SeedService implements OnModuleInit {
    constructor(private usersService: UsersService) { }

    async onModuleInit() {
        await this.usersService.createDocenteIfNotExists();
    }
}
