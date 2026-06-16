import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './service.entity';
import { CreateServiceDto } from './create-service.dto';

@Injectable()
export class ServicesService {
    constructor(
        @InjectRepository(Service)
        private readonly serviceRepository: Repository<Service>,
    ) { }

    async findAllPublic() {
        return this.serviceRepository.find({
            relations: {owner: true },
            select: {
                id: true,
                title: true,
                category: true,
                price: true,
                owner: {
                    name: true,
                },
            },
        });
    }

    async create(createServiceDto: CreateServiceDto, ownerId: number) {
        const newService = this.serviceRepository.create({
            ...createServiceDto,
            owner: { id: ownerId },
        });
        return this.serviceRepository.save(newService);
    }
}