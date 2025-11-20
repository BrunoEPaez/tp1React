// src/components/CarruselMusica.jsx

import React from 'react';
import CardContenido from './CardContenido';
// 🚨 CORRECCIÓN AQUÍ: Importar sin llaves {}
import useFetchDocumentales from '../hooks/useFetchDocumentales'; // <--- SIN LLAVES
import styles from './CarruselContenido.module.css';

const CarruselMusica = ({ onItemClick }) => {
    // ... (El resto del código sigue igual)
    const { data: contenido, isLoading, isError, error } = useFetchDocumentales();
    
    if (isLoading) return <p className={styles.mensajeEstado}>Cargando Música/Documentales...</p>;
    if (isError) return <p className={styles.mensajeError}>Error: {error.message}</p>;

    return (
        <div className={styles.carruselSection}>
            <h2>Música y Documentales</h2>
            <div className={styles.carruselList}>
                {contenido.map((item) => ( 
                    <CardContenido key={item.id} item={item} onItemClick={onItemClick} />
                ))}
            </div>
        </div>
    );
};
export default CarruselMusica;
