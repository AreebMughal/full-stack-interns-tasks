import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto.js'; 

@Injectable()
export class ProductsService {
  private products = [
    { id: 1, name: 'Guitar', price: 500 },
    { id: 2, name: 'Books', price: 20 },
  ];

  findAll() {//to see all products
    return this.products;
  }

  findOne(id: number) {//to find a specific product
    const product = this.products.find((p) => p.id === id);
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  create(dto: CreateProductDto) {//to create a new product
    const newProduct = { id: Date.now(), name: dto.name, price: dto.price };
    this.products.push(newProduct);
    return newProduct;
  }
}