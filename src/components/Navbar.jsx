import React from 'react';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <span className={styles.logoRed}>Stream</span>App
      </div>
      <ul className={styles.navLinks}>
        <li>Películas</li>
        <li>Series</li>
        <li>Música</li>
      </ul>
    </nav>
  );
};

export default Navbar; 
