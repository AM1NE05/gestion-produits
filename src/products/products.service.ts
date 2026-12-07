import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Product, ProductDocument } from
"./product.schema";
@Injectable()
export class productsService {
constructor(
@InjectModel(Product.name) private productModel:
Model<ProductDocument>,
) {}
create(data: Product) {
return this.productModel.create(data);
}
}