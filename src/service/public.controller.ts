import { Controller, Get } from '@nestjs/common';
import { ServicesService } from './service.service';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Public Services')
@Controller('public')
export class PublicController {
    constructor(private readonly servicesService: ServicesService) { }

    @Get('services')
    findAll() {
        return this.servicesService.findAllPublic();
    }
}