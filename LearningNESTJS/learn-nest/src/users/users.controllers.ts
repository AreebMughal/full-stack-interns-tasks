import { Controller, Get } from "@nestjs/common";
import { UsersService } from "./users.service.js";

@Controller('users')//this is the paht like "/users".
export class UserController{
    constructor(private userServices:UsersService){}
     @Get()
     getUser(){
        return this.userServices.getUsers() //getUsers is coming from the users.Sevices.ts file
     }
    //  @Get('profile')
    //  getProfile(){
    //     return "User Profile"//means if we go to '/users/profile' we will see this.
    //  }
}
