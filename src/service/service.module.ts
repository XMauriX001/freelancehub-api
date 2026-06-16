import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Service } from './service.entity';
import { ServicesService } from './service.service';
import { ServicesController } from './service.controller';
import { PublicController } from './public.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Service])],
  controllers: [ServicesController, PublicController],
  providers: [ServicesService],
})
export class ServicesModule {}