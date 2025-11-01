import React from 'react';
import styles from './Hero.module.css';

const Hero = () => {
    return (
        <div className={styles.heroSection}>
            <div className={styles.heroContent}>
                <h2>Tendencia Hoy: La Aventura Cósmica</h2>
                <p>El documental que redefine el espacio. Disponible ahora.</p>
                <div className={styles.actions}>
                    <button className={styles.playBtn}>Reproducir</button>
                    <button className={styles.infoBtn}>Más Información</button>
                </div>
            </div>
        </div>
    );
};
export default Hero; 
