import { useEffect, useState } from "react";
import './Biblioteca.css'
import ReaderModel from "../../components/ReaderModal.jsx";

export default function Biblioteca() {

    const [articles, setArticles] = useState([]);
    const [universes, setUniverses] = useState([]);


    const [activeTab, setActiveTab] = useState('articles')
    const [loading, setLoading] = useState(false)

    const [selectedItem, setSelectedItem] = useState(null);

    useEffect(() => {

        const fetchLibraryData = async () => {
            try {
                setLoading(true);

                const resArticles = await fetch('http://localhost:5000/api/articles')
                if (resArticles.ok) {
                    const dataArticles = await resArticles.json();
                    setArticles(Array.isArray(dataArticles) ? dataArticles : dataArticles.data || []);

                }

                const resUniverses = await fetch('http://localhost:5000/api/universes');
                if (resUniverses.ok) {
                    const dataUniverses = await resUniverses.json()
                    setUniverses(Array.isArray(dataUniverses) ? dataUniverses : dataUniverses.data || []);

                }


            } catch (error) {
                console.log('Error al cargar la biblioteca', error);

            } finally {
                setLoading(false)

            }
        }
        fetchLibraryData();
    }, []);


    {/*Eliminar Articulo*/ }

    const handleDeleteArticle = async (id, title) => {

        if (!window.confirm(`Seguro que deseas eliminar  el articulo "${title}?"`)) return;

        try {
            const response = await fetch(`http://localhost:5000/api/articles/${id}`, {
                method: 'DELETE'
            })

            const result = await response.json()

            if (!response.ok || !result.success) {
                alert("No se pudo encontrar el elemento a eliminar")
                return;
            }

            setArticles((prev) => prev.filter((item) => (item.id || item._id) !== id))

        } catch (error) {
            console.error('Error al eliminar artículo:', error);
            alert('Error de conexión al intentar eliminar.');
        }

    }

    const handleDeleteUniverse = async (id, name) => {
        if (!window.confirm(`¿Seguro que deseas eliminar el universo "${name}"?`)) return;

        try {
            const response = await fetch(`http://localhost:5000/api/universes/${id}`, {
                method: 'DELETE'
            });
            const result = await response.json();

            if (!response.ok || !result.success) {
                alert(result.message || 'No se pudo eliminar el universo');
                return;
            }

        setUniverses((prev) => prev.filter((item) => (item.id || item._id) !== id));
        } catch (error) {
            console.error('Error al eliminar universo:', error);
            alert('Error de conexión al intentar eliminar.');
        }
    };

    {/*resumen de la targeta */ }

    const getPlainTextPreview = (htmlContent) => {

        if (!htmlContent) return 'sin contenido.....';
        const text = htmlContent.replace(/<[^>]*>?/gm, '').trim();
        return text.length > 120 ? text.substring(0, 120) + '...' : text;

    }


    return (
        <div className="view-container">

            <header className="view-header">
                <div>
                    <h1 className="view-title"> Mi biblioteca</h1>
                    <p className="view-subtitle"> Administra tus historias publicadas,borradores y universos narrativos.</p>
                </div>
            </header>

            <div className="library-tabs">
                <button className={`tab-btn ${activeTab === 'articles' ? 'active' : ''}`}
                    onClick={() => setActiveTab('articles')}>
                    Artículos e Historias ({articles.length})
                </button>

                <button className={`tab-btn ${activeTab === 'universes' ? 'active' : ''}`}
                    onClick={() => setActiveTab('universes')}
                >
                    Universos ({universes.length})
                </button>
            </div>

            {/*seccion de contenido*/}
            <div className="library-content">

                {
                    loading ? (<div className="loading-state"> Cargando tu estanceria....</div>

                    ) : activeTab === 'articles'

                        ? (<div className="library-grid">
                            {articles.map((article) => {
                                const articleId = article.id || article._id;
                                return (
                                    <article key={articleId} className="library-card">
                                        <div>
                                            <div className="card-badge">Artículo</div>
                                            <h3 className="card-title">{article.title}</h3>
                                            <p className="card-excerpt">{getPlainTextPreview(article.content)}</p>
                                        </div>
                                        <div className="card-footer">
                                            <span className="card-author">Por {article.author || '@Jess'}</span>
                                            <div className="card-actions-group">
                                                <button
                                                    className="btn-read-more"
                                                    onClick={() => setSelectedItem(article)}
                                                >
                                                    Leer
                                                </button>
                                                <button
                                                    className="btn-delete-card"
                                                    onClick={() => handleDeleteArticle(articleId, article.title)}
                                                    title="Eliminar artículo"
                                                >
                                                    Eliminar
                                                </button>
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>

                        ) :

                        (
                            <div className="library-grid">
                                {universes.map((universe) => {
                                    const universeId = universe.id || universe._id;
                                    return (
                                        <article key={universeId} className="library-card universe-card">
                                            <div>
                                                <div className="card-badge universe-badge">{universe.genre || 'Universo'}</div>
                                                <h3 className="card-title">{universe.name}</h3>
                                                <p className="card-excerpt">{universe.description || 'Sin descripción definida.'}</p>
                                            </div>
                                            <div className="card-footer">
                                                <span className="card-author">Creador: {universe.author || '@Jess'}</span>
                                                <div className="card-actions-group">
                                                    <button
                                                        className="btn-read-more"
                                                        onClick={() => setSelectedItem(universe)}
                                                    >
                                                        Explorar
                                                    </button>
                                                    <button
                                                        className="btn-delete-card"
                                                        onClick={() => handleDeleteUniverse(universeId, universe.name)}
                                                        title="Eliminar universo"
                                                    >
                                                        Eliminar
                                                    </button>
                                                </div>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        )


                }

            </div>

            <ReaderModel item={selectedItem} onClose={() => setSelectedItem(null)} />

        </div>
    );



}