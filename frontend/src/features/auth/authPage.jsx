import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './authPage.css';

export default function AuthPage() {
    const [isRegisterMode, setIsRegisterMode] = useState(false);
    const [name,setName] = useState('');
    const [username,setUsername]= useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMsg,setErrorMsg] = useState('');
    const [submitting,setSubmitting] = useState(false);

    const {login,register} = useAuth();
    const navigate = useNavigate();


    const handleSubmit = async(e) => {
        e.preventDefault()
        setErrorMsg('');
        try {
                setSubmitting(true)
                if(isRegisterMode){
                    await register(name,username,email,password)
                } else{
                    await login(email,password)
                }
                navigate('/', { replace: true})

        } catch (error) {
            setErrorMsg(error.message)
        } finally {
               setSubmitting(false) 
        }


    }

    return(
        <div className="auth-screen">
            <div className="auth-card">
                <div className="auth-brand">
                    <span className="auth-logo">Librox</span>
                    <p className="auth-tagline">
                        {isRegisterMode
                            ? 'Crea tu cuenta y comienza a construir tus mundos narrativos.'
                            : 'Inicia sesión para acceder a tus historias, grupos y comunidad.'}
                    </p>
                </div>

                {errorMsg && <div className="auth-error-banner">{errorMsg}</div>}

                <form onSubmit={handleSubmit} className="auth-form">
                    {isRegisterMode && (
                        <>
                            <div className="auth-field">
                                <label>Nombre completo *</label>
                                <input
                                    type="text"
                                    placeholder="Ej: Jess García"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="auth-field">
                                <label>Nombre de usuario (handle) *</label>
                                <input
                                    type="text"
                                    placeholder="Ej: @Jess"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                />
                            </div>
                        </>
                    )}

                    <div className="auth-field">
                        <label>Correo electrónico *</label>
                        <input
                            type="email"
                            placeholder="correo@ejemplo.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="auth-field">
                        <label>Contraseña *</label>
                        <input
                            type="password"
                            placeholder="Mínimo 6 caracteres"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="auth-submit-btn" disabled={submitting}>
                        {submitting
                            ? 'Procesando...'
                            : isRegisterMode
                            ? 'Crear cuenta'
                            : 'Iniciar sesión'}
                    </button>
                </form>

                <div className="auth-switch">
                    <span>
                        {isRegisterMode ? '¿Ya tienes una cuenta?' : '¿Aún no tienes cuenta en Librox?'}
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setIsRegisterMode(!isRegisterMode);
                            setErrorMsg('');
                        }}
                    >
                        {isRegisterMode ? 'Inicia sesión' : 'Regístrate gratis'}
                    </button>
                </div>
            </div>
        </div>
    );
}