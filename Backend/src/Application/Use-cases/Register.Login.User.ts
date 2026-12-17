import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { SafeUser} from '../../Domain/User.js';
import { UserReposotory } from '../Ports/UserRepository.js';


interface RegisterInput{
    name: string;
    username: string;
    email: string;
    password: string;
}

export class RegisterUser {
    constructor(private userRepository: UserReposotory){

    }

    async execute(input: RegisterInput): Promise<{token: string, user:SafeUser}> {

        const cleanName = input.name?.trim();
        const cleanEmail = input.email?.trim().toLowerCase();
        let cleanUsername = input.username?.trim() ?? '';
        
        if(cleanUsername && !cleanUsername.startsWith('@')){
            cleanUsername = `@${cleanUsername}`;
        }
        if (!cleanName || !cleanUsername || !cleanEmail || !input.password) {
            throw new Error('Todos los campos son obligatorios.');
        }

        if (input.password.length < 6) {
            throw new Error('La contraseña debe tener al menos 6 caracteres.');
        }

        const existingEmail = await this.userRepository.findByEmail(cleanEmail);
        if (existingEmail) {
            throw new Error('Este correo electrónico ya está registrado.');
        }

        const existingUsername = await this.userRepository.findByUserName(cleanUsername);
        if (existingUsername) {
            throw new Error('Ese nombre de usuario ya está en uso.');
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(input.password,salt);

        const created = await this.userRepository.save({
            name: cleanName,
            username: cleanUsername,
            email:cleanEmail,
            passwordHash: passwordHash,
            bio: "Escritor y lector de Librox",
            avatar:`https://ui-avatars.com/api/?name=${encodeURIComponent(cleanName)}&background=f99d2c&color=fff`

        })

        const secret = process.env.JWT_SECRET || 'librox_dev_secret';
        const token = jwt.sign({
            userId: created.id, username: created.username, email: created.email
        }, secret,
        { expiresIn:'7d'
          
        }
        )

        return { token, user: {  

            id: created.id!,
            name:created.name,
            username:created.username,
            email:created.email,
            bio: created.bio || '',
            avatar: created.avatar || '',
            createdAt:created.createdAt

        }}

    }


}


export class LoginUser{

    constructor(private userRepository : UserReposotory){}

    async execute(email:string,password:string) : Promise<{token:string,user:SafeUser}> {

        const cleanEmail = email?.trim().toLowerCase();

        if(!cleanEmail || !password){
            throw new Error("Ingresa el correo y contraseña")
        }

        const user = await this.userRepository.findByEmail(cleanEmail);
        if(!user || !user.passwordHash){
            throw new Error("Credenciales invalidas")
            
        }

        const isMatch = await bcrypt.compare(password,user.passwordHash)
        if(!isMatch){
            throw new Error("la contraseña es incorrecta")
        }

        const secret = process.env.JWT_SECRET || 'librox_dev_secret'

        const token = jwt.sign(
            { 
                userId: user.id,
                username: user.username,
                email:user.email

            },secret,{
                    expiresIn: '7d'
            }
        )

        return {
            token, user:{

                id:user.id!,
                name:user.name,
                username:user.username,
                email:user.email,
                bio:user.bio || '',
                avatar: user.avatar ||'',
                createdAt:user.createdAt
            }
        }




        
    }
}


export class GetCurrentUser{

    constructor(private userRepository: UserReposotory){

    }

    async execute(Userid:string) : Promise<SafeUser>{
        
        const user = await this.userRepository.findById(Userid)
        
        if(!user) {
            throw new Error("El usuario no fue encontrado o no existe")
        }

        return {
            id:user.id!,
            name: user.name,
            username:user.username,
            email: user.email,
            bio: user.bio || '',
            avatar:user.avatar || '',
            createdAt: user.createdAt

        }
        

    }
    
}

