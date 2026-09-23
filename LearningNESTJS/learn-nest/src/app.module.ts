import { MiddlewareConsumer, Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersModules } from './users/users.modules.js';
// import { UsersModules } from './users/users.modules.js';
// import { UserController } from './users/users.controllers.js';
// import { UsersService } from './users/users.service.js';
// import { UsersModule } from './users/users.module.js';
// import { ProductsController } from './products/products.controller.js';
import { ProductsModule } from './products/products.module.js';
import { LoggerMiddleware } from './logger/logger.middleware.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [ProductsModule,UsersModules],//this came from the users models file i just created.
  controllers: [AppController], //controllers also handles paths
  providers: [AppService],
  exports:[]
})  
export class AppModule {
  configure(consumer:MiddlewareConsumer){
    consumer
    .apply(LoggerMiddleware)
    .forRoutes('*')//means this middleware is for all endpoints
  }
}
