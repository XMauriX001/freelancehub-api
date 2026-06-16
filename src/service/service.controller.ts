import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';
import { ServicesService } from './service.service';
import { CreateServiceDto } from './create-service.dto';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Protected Services')
@Controller('services')
@UseGuards(JwtAuthGuard) 
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Post()
  create(@Body() createServiceDto: CreateServiceDto, @Request() req) {
    const ownerId = req.user.id; 
    return this.servicesService.create(createServiceDto, ownerId);
  }
}