import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { MongooseModule } from "@nestjs/mongoose";
import { Product, productschema } from
"./product.schema";
import { productsService } from './products.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      {name: Product.name, schema: productschema},]),],
  controllers: [ProductsController],
  providers: [productsService]
})
export class ProductsModule {}
 
