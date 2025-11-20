// src/components/DetalleVideo.jsx (Código HÍBRIDO FINAL)

import React from 'react';
import styles from './DetalleVideo.module.css';

// 🚨 Necesitamos la URL de la imagen grande para el fallback
const TMDB_IMAGE_BASE_URL_LARGE = 'https://image.tmdb.org/t/p/original'; 

const DetalleVideo = ({ item, onCerrar }) => {
  
  const largeImageUrl = item.posterPath 
    ? `${TMDB_IMAGE_BASE_URL_LARGE}${item.posterPath}` 
    : 'fallback.jpg';

  // 1. Función para abrir la búsqueda del tráiler en una nueva pestaña
  const handlePlayInYoutube = () => {
    const searchQuery = encodeURIComponent(`${item.titulo} trailer oficial`);
    const youtubeUrl = `https://www.youtube.com/results?search_query=${searchQuery}`;
    window.open(youtubeUrl, '_blank');
    onCerrar(); 
  };
    
  // 2. Función para crear la URL de búsqueda de EMBED (para intentar la reproducción in-app)
  const getYouTubeEmbedUrl = () => {
    const searchQuery = encodeURIComponent(`${item.titulo} trailer oficial`);
    // Usamos 'embed?listType=search' para intentar la reproducción directa
    return `https://www.youtube.com/embed?listType=search&list=${searchQuery}&autoplay=1&mute=1`;
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.detalleCard}>
        
        <button className={styles.cerrarBtn} onClick={onCerrar}>
          X
        </button>
        
        {/* 🚨 ESTRUCTURA HÍBRIDA: Intenta cargar el Iframe, si falla, el póster queda de fondo */}
        <div 
            className={styles.videoPlayerContainer}
            // Usamos el póster como fondo por si el iframe está bloqueado
            style={{ backgroundImage: `url(${largeImageUrl})` }} 
        > 
            <iframe
                title={`Reproducir ${item.titulo}`}
                className={styles.iframePlayer}
                src={getYouTubeEmbedUrl()} 
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
            ></iframe>
            
            {/* Botón de Emergencia/Principal si la reproducción directa falla */}
            <div className={styles.placeholderContent}>
                <p>Si el reproductor está bloqueado, usa el botón:</p>
                <button className={styles.playButton} onClick={handlePlayInYoutube}>
                    ▶️ Ver Tráiler en YouTube
                </button>
            </div>
        </div>

        <div className={styles.info}>
          <h3>{item.titulo}</h3>
          <p><strong>Categoría:</strong> {item.categoria}</p>
          <p><strong>Duración:</strong> {item.duracion}</p>
          <p className={styles.descripcion}>
            {item.descripcion || "Descripción no disponible."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default DetalleVideo;
