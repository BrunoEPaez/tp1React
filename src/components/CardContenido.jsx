import React from 'react';
import styles from './CardContenido.module.css';

// URL BASE OFICIAL DE TMDB PARA IMÁGENES
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const CardContenido = ({ item, onItemClick }) => {
  // Construye la URL completa del póster
  const imageUrl = item.posterPath 
    ? `${TMDB_IMAGE_BASE_URL}${item.posterPath}` 
    : 'placeholder.jpg'; 

  return (
    <div className={styles.card} onClick={() => onItemClick(item)}>
      
      {/* 1. MOSTRAR EL PÓSTER REAL */}
      <div 
          className={styles.thumbnailContainer} 
          style={{ backgroundImage: `url(${imageUrl})` }}
      >
        <span className={styles.categoryBadge}>{item.categoria}</span>
      </div>
      
      {/* 2. INFORMACIÓN DE TEXTO */}
      <div className={styles.info}>
        <h3 className={styles.title}>{item.titulo}</h3>
        <p className={styles.duration}>Duración: {item.duracion}</p>
      </div>
    </div>
  );
};

export default CardContenido;
