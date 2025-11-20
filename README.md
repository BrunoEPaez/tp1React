# 🎬 StreamApp - Proyecto de Contenido Multimedia (Entrega 1)

Este proyecto simula una plataforma de streaming de contenido (similar a Netflix o HBO), enfocándose en la interacción con APIs externas, el manejo avanzado de estado y la arquitectura de componentes moderna en React.

---

## ✨ Características Principales de la Entrega

El proyecto implementa la arquitectura de una Single Page Application (SPA) con el siguiente stack tecnológico:

* **React + Vite:** Entorno de desarrollo moderno.
* **Gestión de Estado y Caching:** Uso de **React Query** (TanStack Query) para gestionar la API, caching de datos y estados de carga/error.
* **Diseño Modular:** Componentes reutilizables para carruseles, tarjetas y modales.
* **API Externa:** Integración con la **API de The Movie Database (TMDB)** para obtener datos reales de películas y series.

### Secciones Integradas
1.  **Películas Populares**
2.  **Series Populares**
3.  **Música / Documentales**

---

## 🛠️ Tecnologías Utilizadas

* **Frontend:** React (Hooks, Componentes Funcionales)
* **Estilos:** CSS Modules
* **Data Fetching:** Axios
* **Manejo de API/Estado:** React Query (`@tanstack/react-query`)

---

## 🔗 Links de Entrega

* **Link del Repositorio (GitHub):** [Tu link de GitHub]
    > `https://github.com/BrunoEPaez/tp1React`
* **Link de la Aplicación Desplegada (Vercel):** [Tu link de Vercel]
    > `https://tp1-react-amber.vercel.app`

---

## 🏃 ¿Cómo ejecutar el proyecto localmente?

Para correr el proyecto en tu máquina (después de clonar el repositorio):

1.  **Instalar dependencias:**
    ```bash
    npm install
    ```
2.  **Ejecutar en modo desarrollo:**
    ```bash
    npm run dev
    ```
    (El proyecto se abrirá en `http://localhost:5173` o similar)

**Nota:** Es necesario que tu clave de API de TMDB esté configurada directamente en `src/api/contenidoApi.js` para que la aplicación funcione.
