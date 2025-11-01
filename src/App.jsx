import React, { useState } from 'react'; 
import Navbar from './components/Navbar';
import Contenedor from './components/Contenedor';
import CarruselContenido from './components/CarruselContenido';
import DetalleVideo from './components/DetalleVideo'; 
import './App.css';

function App() {
  //   CREA EL ESTADO: null significa que no hay nada seleccionado inicialmente
  const [itemSeleccionado, setItemSeleccionado] = useState(null);

  //  CREA LA FUNCIÓN PARA MANEJAR EL CLIC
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

      {/* RENDERIZADO CONDICIONAL DEL DETALLE */}
      {/* Solo si itemSeleccionado tiene un valor (no es null), se renderiza el DetalleVideo */}
      {itemSeleccionado && (
        <DetalleVideo 
          item={itemSeleccionado} 
          onCerrar={() => setItemSeleccionado(null)} // Función para cerrar el detalle
        />
      )}
      
      <Contenedor>
        {/* PASA LA FUNCIÓN AL CARRUSEL */}
        <CarruselContenido 
          onItemClick={handleSeleccionarItem} 
        />
      </Contenedor>
      
      {/* ... otros contenedores ... */}
    </>
  );
}

export default App;
