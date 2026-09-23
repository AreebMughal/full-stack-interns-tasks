import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';


async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    
    instrument: ObserveInstrument,
  });
    app.useGlobalPipes(new ValidationPipe({
      whitelist:true,//Strip out any extra fields the client sends that aren't in the DTO.
      forbidNonWhitelisted:true,//it uses the whitelist and actullay displays the error instead of silencing it.
      transform:true//Automatically convert incoming data into the types your DTO expects.
    }));   //this is the validation pipeline

  await app.listen(process.env.PORT ?? 3000);
} 

await bootstrap();
