// src/components/Hero.jsx (Código FINAL con API)

import React from 'react';
import styles from './Hero.module.css';
import useFetchContenido from '../hooks/useFetchContenido'; // Usamos el hook de películas

const TMDB_IMAGE_BASE_URL_LARGE = 'https://image.tmdb.org/t/p/original'; 

const Hero = () => {
    // Usamos el hook de películas, y tomamos el primer resultado
    const { data: contenido, isLoading, isError } = useFetchContenido();
    
    // Si está cargando o hay error, mostramos un fallback simple
    if (isLoading || isError || !contenido || contenido.length === 0) {
        return (
            <div className={styles.heroSection} style={{ backgroundImage: 'none', backgroundColor: '#333' }}>
                <div className={styles.heroContent}>
                    <h2>Cargando Contenido Principal...</h2>
                </div>
            </div>
        );
    }

    const itemPrincipal = contenido[0]; // Tomamos la primera película
    const heroImageUrl = itemPrincipal.posterPath 
        ? `${TMDB_IMAGE_BASE_URL_LARGE}${itemPrincipal.posterPath}` 
        : 'fallback.jpg';

    return (
        <div 
            className={styles.heroSection}
            // Establecemos la imagen dinámica como fondo
            style={{ backgroundImage: `url(${heroImageUrl})` }} 
        >
            <div className={styles.heroContent}>
                <h2>Tendencia Hoy: {itemPrincipal.titulo}</h2>
                <p>{itemPrincipal.descripcion.substring(0, 150)}...</p> {/* Descripción corta */}
                <div className={styles.actions}>
                    <button className={styles.playBtn}>Reproducir</button>
                    <button className={styles.infoBtn}>Más Información</button>
                </div>
            </div>
        </div>
    );
};
export default Hero;
