import { IsNotEmpty, IsString, IsNumber, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateServiceDto {
    @ApiProperty({ example: 'Diseño de logo profesional' })
    @IsNotEmpty()
    @IsString()
    title: string;

    @ApiProperty({ example: 'Diseño' })
    @IsNotEmpty()
    @IsString()
    category: string;

    @ApiProperty({ example: 'Incluye tres propuestas de diseño de logo' })
    @IsNotEmpty()
    @IsString()
    description: string;

    @ApiProperty({ example: 150.00 })
    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    price: number;
}