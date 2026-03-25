import { AuthUser } from "src/infra/entities/AuthUser";

export interface AuthUserRepository{
    getUserByUsername(email : string):Promise<AuthUser>;
}
