import React from 'react';
import CardContenido from './CardContenido';
// 🚫 ELIMINAR: import { CONTENIDO_MOCKEADO } from '../data/mockData'; 
import useFetchContenido from '../hooks/useFetchContenido'; 
import styles from './CarruselContenido.module.css';

const CarruselContenido = ({ onItemClick }) => {
  // 1. 🎣 USAMOS el custom hook para obtener data y estados
  const { 
      data: contenido, 
      isLoading,       
      isError,         
      error            
  } = useFetchContenido();
  
  // 2. ⏳ MANEJO DEL ESTADO LOADING (Carga)
  if (isLoading) {
    return (
        <div className={styles.carruselSection}>
            <h2>Contenido Destacado</h2>
            <p className={styles.mensajeEstado}>Cargando contenido con React Query, por favor espere...</p>
        </div>
    );
  }

  // 3. ❌ MANEJO DEL ESTADO ERROR
  if (isError) {
    return (
        <div className={styles.carruselSection}>
            <h2>Contenido Destacado</h2>
            <p className={styles.mensajeError}>❌ Error al obtener los datos: {error.message}</p>
            <p className={styles.mensajeError}>Verifica tu API Key de TMDB en src/api/contenidoApi.js.</p>
        </div>
    );
  }

  // 4. 📭 MANEJO DEL ESTADO EMPTY (Vacío/Sin resultados)
  if (!contenido || contenido.length === 0) {
    return (
        <div className={styles.carruselSection}>
            <h2>Contenido Destacado</h2>
            <p className={styles.mensajeVacio}>No hay contenido disponible en este momento. Vuelve pronto.</p>
        </div>
    );
  }

  // 5. ✅ RENDERIZADO NORMAL 
  return (
    <div className={styles.carruselSection}>
      <h2>Contenido Destacado</h2>
      <div className={styles.carruselList}>
        {contenido.map((item) => ( 
          <CardContenido 
            key={item.id} 
            item={item} 
            onItemClick={onItemClick} 
          />
        ))}
      </div>
    </div>
  );
};

export default CarruselContenido;
