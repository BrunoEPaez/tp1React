// src/components/CarruselSeries.jsx (CÓDIGO CORREGIDO)

import React from 'react';
import CardContenido from './CardContenido';
import useFetchSeries from '../hooks/useFetchSeries'; 
import styles from './CarruselContenido.module.css';

const CarruselSeries = ({ onItemClick }) => {
    // Usamos el hook de series
    const { data: contenido, isLoading, isError, error } = useFetchSeries();
    
    if (isLoading) return <p className={styles.mensajeEstado}>Cargando Series...</p>;
    if (isError) return <p className={styles.mensajeError}>Error al cargar series: {error.message}</p>;

    // 🚨 FIX CRÍTICO: Si 'contenido' es null, undefined, o un array vacío, no intentamos mapear.
    if (!Array.isArray(contenido) || contenido.length === 0) {
        return <p className={styles.mensajeEstado}>No hay series disponibles en este momento.</p>;
    }
    // ----------------------------------------------------------------------

    return (
        <div className={styles.carruselSection}>
            <h2>Series Populares</h2>
            <div className={styles.carruselList}>
                {contenido.map((item) => ( 
                    <CardContenido key={item.id} item={item} onItemClick={onItemClick} />
                ))}
            </div>
        </div>
    );
};
export default CarruselSeries;
