import { Request, Response } from 'express';
import { MongoUserRepository } from '../../Database/Repositories/MongoUserRepository.js';
import { LoginUser,GetCurrentUser,RegisterUser } from '../../../Application/Use-cases/Register.Login.User.js';
import { AuthRequest } from '../middlewares/authMiddleware.js';


const userRepository =  new MongoUserRepository();
const RegisterUserCaseUse = new  RegisterUser(userRepository); 
const LoginUserCaseUse = new LoginUser(userRepository);
const GetUserCaseUse = new GetCurrentUser(userRepository); 

export const Register = async(req:Request,res:Response) : Promise<void> => {

        try {
            const {name,username,email,password} = req.body;
            const result = await RegisterUserCaseUse.execute({
                name,username,email,password
            })

            res.status(201).json({
                success:true,
                message:"Se registro un usuario",
                data: result
            })

        } catch (error:any) {
            res.status(400).json({
                success:false,
                message:error.message || 'Error al registrar el usuario'
            })
            
        }

}

export const  Login = async(req: Request, res: Response) : Promise<void>=>{
    try {
            const {email, password} = req.body
            const result = await LoginUserCaseUse.execute(email,password)
            res.status(200).json({
                success:true,
                message:'Usuario Logeado',
                data:result
            })


    } catch (error:any) {
        res.status(400).json({
            success:false,
            message: error.message || 'Error al iniciar sesión'
        })
    }


}

export const GetMe =  async (req:AuthRequest,res:Response) : Promise<void>=>{
    try {
            if(!req.user?.userId){
                res.status(401).json({
                    success:false,
                    message: 'No autenticado'
                })
                return
            }

            const userr = await GetUserCaseUse.execute(req.user.userId);
            res.status(200).json({
                success: true, message:'usuario autenticado' , data: userr
            })
            
    } catch (error:any) {

        res.status(400).json({
            success:false,
            message:error.message || 'Ocurrió un error al autenticar el usuario'

        })
    }

}