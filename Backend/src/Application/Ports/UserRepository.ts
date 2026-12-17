import { User } from "../../Domain/User.js";

export interface UserReposotory {

    save(user:User):Promise<User>;
    findByEmail(email:string): Promise<User | null>
    findById(id:string):Promise<User | null>
    findByUserName(userName:string): Promise<User | null>

}