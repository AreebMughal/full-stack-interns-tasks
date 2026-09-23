import { Injectable } from '@nestjs/common';

@Injectable()//this tells the controller that this file can be injected in the controller, without this word "injectable" the controller will treat as a provider that we dont want
export class UsersService {
    getUsers(){
        return ["ali","ahmad","zain","mohid"]
    }
}
