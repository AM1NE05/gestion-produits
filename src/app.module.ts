import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller';
import { ConfigModule } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
imports: [ConfigModule.forRoot(), 
    MongooseModule.forRoot(process.env.MONGODB_URI || ""),
    ProductsModule

],
controllers: [AppController],
providers: [AppService],
})
export class AppModule {}
 