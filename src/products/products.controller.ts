import {Body, Controller, Delete,Get, Param, Post, Put,} from "@nestjs/common";
import { Product } from "./product.schema";
import { productsService } from "./products.service";
@Controller("products")
export class ProductsController {
constructor(private readonly productsService: productsService) {}
@Post()
create(@Body() body: Product) {
return this.productsService.create(body);}
}