import { Module } from "@nestjs/common";
import { UserController } from "./users.controllers.js";
import { UsersService } from "./users.service.js";

@Module({
    controllers:[UserController],
    providers:[UsersService]
})
export class UsersModules{}
//now we will import this moudle file in our main app.modules.ts file