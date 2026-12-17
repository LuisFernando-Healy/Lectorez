import ProtectedRoute from './components/ProtectedRoute.jsx'
import Home from './features/landing/home.jsx'
import Editor from './features/editor/Editor.jsx'
import Universes from './features/universes/Universes.jsx';
import Biblioteca from './features/Library/Biblioteca.jsx';
import ReadingGroups from './features/grupos/ReadingGroups.jsx';
import AuthPage from './features/auth/authPage.jsx';
import { BrowserRouter,Link,Routes,Route, } from 'react-router-dom';
import Challenge from './features/challenges/Challenge.jsx';
import './App.css'
import { useAuth } from './context/AuthContext.jsx';

function AppLayout() {
const {user,logout} = useAuth();
  return (
     <div className='app-wrapper' >
           {/* Barra de Navegación Superior */}

       <nav className="navbar">
            
            <strong style={{ fontSize: '1.8rem', color: '#2c2b2b', letterSpacing: '-1px' }}>
              <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
                <span style={{color:'black'}}>Libr</span><span style={{ color: '#f99d2cf8' }}>ox</span>
              </Link>
            </strong>

            <div style={{ flex: 1, maxWidth: '600px', margin: '0 2rem' }}>
                {/* Aquí puedes mantener tu buscador si ya lo conectaste */}
            </div>


            <div className='navbar-actions'>
                {/* Usamos Link en lugar de button para navegar al Editor */}
                <Link to="/Editor" className="btn-escribir">
                    Escribe
                </Link>
                <div className='user-avatar'></div>
                </div>

       </nav>

        <div className='main-layout'>
            
            {/* MENÚ LATERAL IZQUIERDO GLOBAL (Siempre visible) */}
            <aside className='global-sidebar'>
                {/* Usamos <Link> en lugar de <li> de texto para que React Router haga la navegación sin recargar */}
                <ul className='sidebar-nav'>
                    <Link to="/" className='sidebar-link'>Inicio</Link>
                    <Link to="/grupos" className='sidebar-link'>Grupos de lectura</Link>
                    <Link to="/universos" className='sidebar-link'>Universos</Link>
                    <Link to="/challenges" className='sidebar-link'>LibroxChallenge</Link>
                    <Link to="/biblioteca" className='sidebar-link'>Biblioteca</Link>
                  
                </ul>

                {user && (
                    <div style={{ padding: '1rem', borderTop: '1px solid #eaeaea' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                            <img
                                src={user.avatar}
                                alt={user.name}
                                style={{ width: '34px', height: '34px', borderRadius: '50%' }}
                            />
                            <div>
                                <div style={{ fontWeight: '700', fontSize: '0.9rem', color: '#2c2b2b' }}>{user.name}</div>
                                <div style={{ fontSize: '0.78rem', color: '#f99d2c', fontWeight: '600' }}>{user.username}</div>
                            </div>
                        </div>
                        <button
                            onClick={logout}
                            style={{
                                width: '100%',
                                padding: '0.45rem',
                                borderRadius: '20px',
                                border: '1px solid #d1d5db',
                                background: '#fff',
                                color: '#374151',
                                fontWeight: '600',
                                cursor: 'pointer'
                            }}
                        >
                            Cerrar sesión
                        </button>
                    </div>
                )}
            </aside>

            {/* ÁREA DE CONTENIDO DINÁMICO (Aquí se inyectan Home, Editor, etc.) */}
            <div className='routes-container'>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/Editor" element={<Editor />} />
                    <Route path="/grupos" element={<ReadingGroups />} />  
                    <Route path='/universos' element={<Universes/>}/>
                    <Route path='/biblioteca' element={<Biblioteca/>} />
                    <Route path='/challenges' element={<Challenge/>}/>

                </Routes>
            </div>
           

        </div>
  </div>
  );
}

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<AuthPage />} />
                <Route
                    path="/*"
                    element={
                        <ProtectedRoute>
                            <AppLayout />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}





