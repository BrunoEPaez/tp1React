# StreamApp - Clon de Interfaz de Streaming (Entrega 1)

Este proyecto fue desarrollado como parte de la Entrega 1 de la cursada de Desarrollo Frontend. Es una aplicación React creada con Vite que simula la interfaz de un servicio de streaming de video, haciendo énfasis en el uso de Componentes, Props, Estado (useState), CSS Modules y Renderizado Condicional.

## 🚀 Tecnologías Utilizadas

* **React** (Vite)
* **JavaScript** (ES6+)
* **CSS Modules**

## 🔧 Instalación y Puesta en Marcha

Para iniciar el proyecto en tu máquina local:

1.  **Clonar el repositorio:**
    ```bash
    git clone https://github.com/BrunoEPaez/tp1React.git
    ```
2.  **Instalar dependencias:**
    ```bash
    cd [vite-Proyect]
    npm install
    ```
3.  **Ejecutar el modo de desarrollo (Vite):**
    ```bash
    npm run dev
    ```

El proyecto estará disponible en `http://localhost:5173/` (o el puerto que te indique Vite).

## ✨ Funcionalidades Demostradas

* **Componentes Modulares:** Estructura en componentes como Navbar, Hero, CarruselContenido, CardContenido y DetalleVideo.
* **Renderizado de Listas:** Uso de `.map()` para renderizar la lista de contenido mockeado.
* **Manejo de Estado:** Uso de `useState` en `App.jsx` para mostrar/ocultar el componente `DetalleVideo`.
* **Renderizado Condicional:** El componente `DetalleVideo` se muestra solo cuando un ítem es seleccionado. 
