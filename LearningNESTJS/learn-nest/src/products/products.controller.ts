import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';    


@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService) {}
//controllers handles the http requests!
  @Get()//this will show all the products as a home page
  findAll() {
    return this.productsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(Number(id));
  }

  @Post()//this is to create a new post
  create(@Body() dto:CreateProductDto) {
    return this.productsService.create(dto);
  }
}