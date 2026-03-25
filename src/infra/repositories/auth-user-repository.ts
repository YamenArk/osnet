import { Injectable } from "@nestjs/common";
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';


import { AuthUser } from "../entities/AuthUser";
import { AuthUserRepository } from "lib/types";

@Injectable()
export class SqlUserRepository implements AuthUserRepository {
    constructor(
        @InjectRepository(AuthUser)
        private readonly authUserRepository: Repository<AuthUser>,
    ){}
    
    async getUserByUsername(username : string):Promise<AuthUser>{
        return this.authUserRepository.findOne({
            where :{
                username : username
            }
        })
    }
}