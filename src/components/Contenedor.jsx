import React from 'react';
import styles from './Contenedor.module.css';

// Recibe 'children' como prop para envolver cualquier contenido
const Contenedor = ({ titulo, children }) => {
  return (
    <div className={styles.contenedor}>
      {/* Si pasamos un título, lo mostramos */}
      {titulo && <h2 className={styles.contenedorTitulo}>{titulo}</h2>}
      
      {/* Aquí se renderiza el contenido que envuelve el componente */}
      {children} 
    </div>
  );
};

export default Contenedor; 
