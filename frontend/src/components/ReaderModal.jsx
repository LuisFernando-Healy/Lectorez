import './ReaderModal.css'

export default function ReaderModel({item,onClose}) {

    if(!item){
        return null;
    }

    const isUniverse = Boolean(item.name && !item.title)

    return (
        <div className="reader-modal-overlay" onClick={onClose}>
            <div className="reader-modal-box" onClick={(e) => e.stopPropagation()}>
                <button className="reader-modal-close" onClick={onClose} aria-label="Cerrar">
                    &times;
                </button>

                <header className="reader-modal-header">
                    <span className={`reader-modal-badge ${isUniverse ? 'universe' : ''}`}>
                        {isUniverse ? (item.genre || 'Universo Narrativo') : 'Lectura Librox'}
                    </span>

                    <h2 className="reader-modal-title">
                        {isUniverse ? item.name : item.title}
                    </h2>

                    <p className="reader-modal-meta">
                        {isUniverse ? 'Creado por ' : 'Escrito por '}
                        <strong>{item.author || '@Jess'}</strong>
                        {item.createdAt && ` • ${new Date(item.createdAt).toLocaleDateString()}`}
                    </p>
                </header>

                {isUniverse ? (
                    <div className="reader-modal-universe-body">
                        <h4>Premisa y reglas del mundo</h4>
                        <p>
                            {item.description || 'Este universo aún no cuenta con una descripción detallada.'}
                        </p>
                    </div>
                ) : (
                    <div
                        className="reader-modal-article-body"
                        dangerouslySetInnerHTML={{ __html: item.content }}
                    />
                )}
            </div>
        </div>
    );

}