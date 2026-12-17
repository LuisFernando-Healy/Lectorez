import {Navigate} from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({children}) {
    const {user,loadingAuth} = useAuth();
    if(loadingAuth){
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: '#6b7280'}}>
                 Verificando sesion...
            </div>

        );
    }

    if(!user){
        return <Navigate to={'/login'} replace />

    }

    return children
}