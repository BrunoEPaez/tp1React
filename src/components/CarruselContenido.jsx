import React from 'react';
import CardContenido from './CardContenido';
import { CONTENIDO_MOCKEADO } from '../data/mockData';
import styles from './CarruselContenido.module.css';

// 👈 Recibe el prop onItemClick
const CarruselContenido = ({ onItemClick }) => {
  return (
    <div className={styles.carruselSection}>
      <h2>Contenido Destacado</h2>
      <div className={styles.carruselList}>
        {CONTENIDO_MOCKEADO.map((item) => (
          <CardContenido 
            key={item.id} 
            item={item} 
            // 👈 Pasa la función a cada tarjeta
            onItemClick={onItemClick} 
          />
        ))}
      </div>
    </div>
  );
};

export default CarruselContenido;
