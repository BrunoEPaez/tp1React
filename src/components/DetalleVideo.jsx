import React from 'react';
import styles from './DetalleVideo.module.css';

const DetalleVideo = ({ item, onCerrar }) => {
  return (
    <div className={styles.overlay}>
      <div className={styles.detalleCard}>
        
        <button className={styles.cerrarBtn} onClick={onCerrar}>
          X
        </button>
        
        {/* SIMULACIÓN DEL REPRODUCTOR DE YOUTUBE */}
        <div className={styles.videoPlaceholder}>
          {/* Aquí es donde, en el futuro, iría el <iframe> de YouTube */}
          <h2>{item.titulo}</h2>
          <p>Reproduciendo en **380p**...</p> 
        </div>

        <div className={styles.info}>
          <h3>{item.titulo}</h3>
          <p><strong>Categoría:</strong> {item.categoria}</p>
          <p><strong>Duración:</strong> {item.duracion}</p>
          <p className={styles.descripcion}>
            Esta es la descripción del ítem seleccionado. 
            Aquí podría poner el sinopsis de la película o información de la canción.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DetalleVideo; 
