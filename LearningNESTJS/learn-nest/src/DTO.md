import { Controller, Post, Body } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService) {}

  @Post()
  create(@Body() dto: CreateProductDto) {   // ← typed as CreateProductDto
    return this.productsService.create(dto);
  }
}


so before dto we used to manually write like:
 @Post()
  create(@Body():body{ name: string; price: number }) {  
    return this.productsService.create(dto);
  }

now we just use the dto
so we create a separate folder fo the DTOs


this is how the DTO file looks:

import { IsString, IsNumber, Min, IsOptional } from 'class-validator';

export class CreateProductDto {
  @IsString()
  name: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsString()
  @IsOptional()
  description?: string;
}


DTO file is imported in both files: services and controllers to mention the type of data.
