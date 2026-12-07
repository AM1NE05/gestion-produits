import * as dns from 'node:dns';
import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module';
dns.setServers(['8.8.8.8', '1.1.1.1']);
async function bootstrap() {
const app = await NestFactory.create(AppModule, {
instrument: ObserveInstrument,
});
await app.listen(3000);
}
bootstrap();