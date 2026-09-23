import { Controller, Get, UnauthorizedException, UseGuards } from '@nestjs/common';
import { AppService } from './app.service.js';
import { AuthGuard } from './auth/auth.guard.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('profile')
  @UseGuards(AuthGuard)
  getProfile(){
    return {
      message:"Welcome to Profile!"
    }
  }

  //this to practic the execptions in nestJs
  @Get('admin')
  getAdmin(){
    const isAdmin=false
    if(!isAdmin){
      throw new UnauthorizedException(
        "unauthorized access, only admins are allowed here!"
      )
    }
    return{
      message:"Admin logged in successfully"
    } 
  }
}
