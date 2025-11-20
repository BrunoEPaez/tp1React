// src/components/CarruselPeliculas.jsx
import React from 'react';
import CardContenido from './CardContenido';
import useFetchContenido from '../hooks/useFetchContenido'; // Hook de películas
import styles from './CarruselContenido.module.css';

const CarruselPeliculas = ({ onItemClick }) => {
    const { data: contenido, isLoading, isError, error } = useFetchContenido();
    // ... (Manejo de Loading, Error, etc. es el mismo)
    if (isLoading) return <p className={styles.mensajeEstado}>Cargando Películas...</p>;
    if (isError) return <p className={styles.mensajeError}>Error: {error.message}</p>;

    return (
        <div className={styles.carruselSection}>
            <h2>Películas Destacadas</h2> {/* Título específico */}
            <div className={styles.carruselList}>
                {contenido.map((item) => ( 
                    <CardContenido key={item.id} item={item} onItemClick={onItemClick} />
                ))}
            </div>
        </div>
    );
};
export default CarruselPeliculas; 
