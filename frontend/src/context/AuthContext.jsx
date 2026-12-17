import { createContext,useEffect,useState,useContext } from "react";
import { apiRequest } from "../services/apiClient";

const AuthContex = createContext(null);




export function AuthProvider({children}){
    const [user,setUser]= useState(null)
    const [loadingAuth,setLoadingAuth]=useState(true)


    useEffect(()=>{
        const verifySession = async()=>{
            const token = localStorage.getItem('librox_token')
            if(!token){
                setLoadingAuth(false)
                return;
            }

            try {
                
                const res = await apiRequest('/auth/me');
                setUser(res.data)

            } catch (error) {
                localStorage.removeItem('librox_token')
                setUser(null);
            }
            finally{
                setLoadingAuth(false)
            }
        }

        verifySession()
    },[])

    const login = async(email,password)=>{
        const res = await apiRequest('/auth/login',{
            method: 'POST',
            body: JSON.stringify({
                email,password
            })
        })

        localStorage.setItem('librox_token', res.data.token)
        setUser(res.data.user);
        return res.data.user
    }

    const register = async(name,username,email,password)=>{
        const res = await apiRequest('/auth/register',{
            method: 'POST',
            body: JSON.stringify({
                name,username,email,password
            })
        })

        localStorage.setItem('librox_token',res.data.token)
        setUser(res.data.user)
        return res.data.user
    }

    const logout=()=>{
        localStorage.removeItem('librox_token')
        setUser(null)
    }

    return(
        <AuthContex.Provider value={{user,loadingAuth,login,register,logout}}>
            {children}
        </AuthContex.Provider>
    )
}
    export const useAuth =()=> useContext(AuthContex);
