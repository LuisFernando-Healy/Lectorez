import { User } from "../../../Domain/User.js";
import { UserReposotory } from "../../../Application/Ports/UserRepository.js";
import { IUserDocument,UserModel } from '../Models/UserModel.js'
import { UniverseModel } from "../Models/UniverseModel.js";

export class MongoUserRepository implements UserReposotory{

    private toDomain(doc: IUserDocument): User {
        return{
            id:doc._id.toString(),
            name: doc.name,
            username: doc.username,
            email: doc.email,
            passwordHash: doc.passwordHash,
            bio:doc.bio,
            avatar:doc.avatar,
            createdAt:doc.createdAt

        }
    }

    async save(user: User): Promise<User> {
        const saved =  await UserModel.create(user)
        return this.toDomain(saved);

    }

    async findByEmail(email: string): Promise<User | null> {
        const doc = await UserModel.findOne({ email: email.toLowerCase() });
        return doc ? this.toDomain(doc) : null;
    }

    async findById(id: string): Promise<User | null> {
        
        const doc = await UserModel.findById(id);
        return  doc? this.toDomain(doc) : null;
    }

    async findByUserName(userName: string): Promise<User | null > {
        const doc = await UserModel.findOne({username: userName})
        return doc? this.toDomain(doc) : null
    }
    

}