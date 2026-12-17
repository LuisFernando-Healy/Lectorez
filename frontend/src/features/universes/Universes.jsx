import { useEffect, useState } from "react";
import './Universes.css';
import ReaderModel from "../../components/ReaderModal.jsx";
export default function Universes (){

    const [universes,setUniverses]= useState([]);
    const [isModalOpen,setIsmodalOpen]=useState(false)

    const [Name,setName]= useState('')
    const [Description,setDescription]= useState('')
    const [Genere,setGenere]=useState('')

    const [loading,setLoading] =useState(false)
    const [deletingId, setDeletingId] = useState(null)

    const [fetching,setFetching]=useState(false);
    const [selectedUniverse,setSelectedUniverse]= useState(null);

 useEffect(()=>{

        const fetchUniverses = async()=>{

            try {
                setFetching(true);
                const response = await fetch('http://localhost:5000/api/universes');
                const result = await response.json()
                if(response.ok && result.success){
                    setUniverses(Array.isArray(result) ? result : (result.data || []))
                }
                

            } catch (error) {
                console.log('Error al cargar los universos')
                alert('Error al cargar los universos')
                
            } finally{
                setFetching(false)
            }
        }
        fetchUniverses()


    },[])


const HandleDeleteUniverse = async (id,Universename)=>{
    if(!id){
        alert("Identificador de universo no válido");
        return;
    }

    if(deletingId) return;

    if(!window.confirm(`¿Seguro que deseas eliminar el universo "${Universename}"?`)) return;

    try {
        setDeletingId(id);
        const response = await fetch(`http://localhost:5000/api/universes/${id}`,{
            method:'DELETE'
        });

        const result = await response.json();

        if(!response.ok || (!result.success && !result.succes)){
            alert(result.message || "No se pudo encontrar el universo a eliminar");
            return;
        }

        setUniverses((prev) => prev.filter((item) => (item.id || item._id) !== id));

    } catch (error) {
        console.error('Error al eliminar universo:', error);
        alert('Error de conexión al intentar eliminar.');
    } finally {
        setDeletingId(null);
    }

}
   


    const handleSaveUniverse = async () => {
        if(loading) return;

        if(!Name.trim()){
            alert("El titulo es obligatorio")
            return;
        }

        try {
            
            setLoading(true);
            const payload = {
                name:Name.trim(),
                description:Description.trim(),
                genre:Genere,
                author:'@Jess'


            }
            console.log("📤 Preparando envío a MongoDB:", payload);

            const response = await fetch('http://localhost:5000/api/universes', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            const result = await response.json()

            if(!response.ok || !result.success){
                alert(`Error del servidor: ${result.message || 'no se pudo crear el universo'}`)
                return;

            }

           const rawData = result.data || {};
           const universeId = rawData.id || rawData._id || String(Date.now());
           const newUniverse = {
               ...rawData,
               id: universeId,
               _id: universeId,
               ...payload
           };

           
            setUniverses((prev) => [...prev, newUniverse]);
            
            alert("¡Universo preparado! (Revisa la consola)");
            
            
            setName('');
            setDescription('');
            setGenere('');
            setIsmodalOpen(false);


        } catch (error) {
            console.error("Error al guardar:", error);
            alert("Ocurrió un error al intentar guardar.");
            
        } finally {
            setLoading(false); 
        }
        
    } 



    return(
        <div className="view-container">
            {/*Encabezado */}

            <header className="view-header">
                <div>
                    <h1 className="view-title" >Mis universos</h1>
                    <p> Construye tus mundo, define reglas y organiza tus historias</p>
                </div>
            </header>


            {/*boton de accion  principal (Call to action)*/}
            

            {/*Area de contenido*/}
            <div className="View-content">
                

               { fetching ? (
                <div className="loading-state"> cargando universos 
                </div>
               ) : universes.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">🪐</div>
                        <h2> Aun no has creado nigun universo </h2>
                        <p> Los universos te permiten agrupar historias que comparten los mismos personajes, lugares o reglas </p>
                        <button
                            className="btn-primary"
                            style={{ marginTop: '1.5rem' }}
                            onClick={() => setIsmodalOpen(true)}
                        >
                            Crear universos
                        </button>
                    </div>
                ) : (
                   <div className="grid-list">
                        <h3>Tus universos creados:</h3>
                        <div className="universes-grid">
                            {universes.map((u) => {
                                const universeId = u.id || u._id;
                                const isDeletingThis = deletingId === universeId;
                                return (
                                <article key={universeId} className="universe-card">
                                    <div>
                                        <span className="universe-genre-badge">{u.genre || 'General'}</span>
                                        <h3 className="universe-card-title">{u.name}</h3>
                                        <p className="universe-card-desc">
                                            {u.description || 'Sin descripción narrativa definida aún.'}
                                        </p>
                                    </div>

                                    <div className="universe-card-footer">
                                        <span className="universe-author">Por {u.author || '@Jess'}</span>
                                            <div style={{display:"flex", gap:'0.5rem'}}>
                                                <button
                                                    type="button"
                                                    className="btn-explore-universe"
                                                    onClick={()=> setSelectedUniverse(u)}
                                                >
                                                Explorar
                                                </button>

                                                <button
                                                    type="button"
                                                    className="btn-delete-universe"
                                                    disabled={isDeletingThis}
                                                    onClick={()=> HandleDeleteUniverse(universeId, u.name)}
                                                >
                                                {isDeletingThis ? 'Eliminando...' : 'Eliminar'}
                                                </button>
                                            </div>
                                    </div>
                                </article>
                            )})}
                        </div>

                    </div>
                 )}

                   <button
                            className="btn-primary"
                            style={{ marginTop: '1.5rem' }}
                            onClick={() => setIsmodalOpen(true)}
                        >
                            Crear universos
                        </button>

            </div>

                <br />
                <br />


                {/*renderizado de modal si es true se dibuja si es falso lo ignora*/}

                { isModalOpen && (
                    <div className="modal-overlay">
                        <div className="modal-dark-content">

                                <button className="modal-close-btn" onClick={()=> setIsmodalOpen(false)}>&times;</button>

                            <div>
                                    <h3 style={{color:'white'}}>Crea un nuevo universo</h3>
                                    <div className="form-group">
                                        <input 
                                            type="text"
                                            placeholder="Ej: La luna creciente"
                                            className="dark-input"
                                            maxLength={70}
                                            value={Name}
                                            onChange={(e)=>setName(e.target.value)}
                                        />
                                        <div className="char-counter">{Name.length}/70 </div>
                                    </div>

                                    <div className="form-group">
                                        <label style={{color:'#2d2929e8'}}> Descripcion </label>
                                        <textarea 
                                            placeholder="Describe tu serie o universo narrativo..."
                                            className="dark-textarea"
                                            maxLength={250}
                                            value={Description}
                                            onChange={(e)=>setDescription(e.target.value)}
                                        >

                                        </textarea>
                                    </div>

                                <div className="form-group">
                                        <label>Género</label>
                                        <select 
                                            className="dark-select" 
                                            value={Genere} 
                                            onChange={(e) => setGenere(e.target.value)}
                                        >
                                            <option value="">Selecciona un género</option>
                                            <option value="Fantasia">Fantasía</option>
                                            <option value="Ciencia Ficcion">Ciencia Ficción</option>
                                            <option value="Misterio">Misterio</option>
                                        </select>
                                </div>

                                <div className="form-group">
                                    <label style={{color:'#2d2929e8'}}>Imagen de fondo</label>
                                    <div className="file-upload-container">
                                        <label className="btn-upload-file" style={{color:'gray'}}>
                                             Seleccionar imagen
                                            <input type="file" accept="image/*" style={{ display: 'none' }} />
                                        </label>
                                    </div>
                                    <span className="file-helper">Formato panorámico 2:1 recomendado para las tarjetas.</span>
                                </div>

                                <div className="modal-light-buttons">
                                    <button 
                                    type="button"
                                    className="btn-dark-cancel"
                                    disabled={loading}
                                    onClick={()=> setIsmodalOpen(false)}> 
                                    cancelar 
                                    </button>
                                    <button
                                     type="button"
                                     className="btn-dark-submit"
                                     disabled={loading}
                                     onClick={ handleSaveUniverse}>
                                     {loading?'Guardando..':'Guardar'}
                                    </button>
                                </div>

                            </div>

                        </div>
                    </div>
                )}

                <ReaderModel 
                item={selectedUniverse} 
                onClose={() => setSelectedUniverse(null)} 
                />

        </div>
    );





}

