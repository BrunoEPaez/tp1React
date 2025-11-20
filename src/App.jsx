// src/App.jsx (CÓDIGO COMPLETO REQUERIDO)

import React, { useState } from 'react'; // 👈 Asegúrate de que useState esté importado
import Navbar from './components/Navbar';
import Contenedor from './components/Contenedor';
import CarruselPeliculas from './components/CarruselPeliculas'; 
import CarruselMusica from './components/CarruselMusica'; 
import CarruselSeries from './components/CarruselSeries'; 
import DetalleVideo from './components/DetalleVideo'; 
import Hero from './components/Hero'; 
import './App.css';

function App() {
  // 🚨 1. ESTADO: Debe estar definido aquí
  const [itemSeleccionado, setItemSeleccionado] = useState(null); 

  // 🚨 2. HANDLER: Debe estar definido aquí
  const handleSeleccionarItem = (item) => {
    // Si el ítem ya está seleccionado, lo quitamos (ponemos null)
    if (itemSeleccionado && itemSeleccionado.id === item.id) {
      setItemSeleccionado(null);
    } else {
      // Si es un ítem nuevo, lo seleccionamos
      setItemSeleccionado(item);
    }
  };
  
  return (
    <>
      <Navbar />
      <Hero /> 
      {/* ... (el resto es como lo tenías) */}
      {itemSeleccionado && (
        <DetalleVideo 
          item={itemSeleccionado} 
          onCerrar={() => setItemSeleccionado(null)} 
        />
      )}
      
      <Contenedor>
        {/* CARRUSEL 1: PELÍCULAS */}
        <CarruselPeliculas onItemClick={handleSeleccionarItem} />
        
        {/* 🚨 2. AGREGAR EL CARRUSEL DE SERIES */}
        <CarruselSeries onItemClick={handleSeleccionarItem} />
        
        {/* CARRUSEL 3: MÚSICA / DOCUMENTALES */}
        <CarruselMusica onItemClick={handleSeleccionarItem} />
      </Contenedor>
    </>
  );
}

export default App;
