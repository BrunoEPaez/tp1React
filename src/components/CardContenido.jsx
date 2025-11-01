import React from 'react';
import styles from './CardContenido.module.css';

const CardContenido = ({ item, onItemClick }) => {
  return (
    // Agregamos la función de clic aquí
    <div className={styles.card} onClick={() => onItemClick(item)}>
      
      {/* 1. SIMULACIÓN DE LA MINIATURA */}
      {/* Este div usa el estilo 'thumbnailPlaceholder' que tiene el degradado y el efecto 'Play' */}
      <div className={styles.thumbnailPlaceholder}>
        {/* Usamos un dato del ítem (categoría) */}
        <span className={styles.categoryBadge}>{item.categoria}</span>
      </div>
      
      {/* 2. INFORMACIÓN DE TEXTO */}
      <div className={styles.info}>
        {/* Usamos el título del ítem */}
        <h3 className={styles.title}>{item.titulo}</h3>
        {/* Usamos la duración del ítem */}
        <p className={styles.duration}>Duración: {item.duracion}</p>
      </div>
      
    </div>
  );
};

export default CardContenido;
