// src/api/contenidoApi.js

import axios from 'axios'; 

// 🚨 clave de TMDB (Usando la que proporcionaste)
const TMDB_API_KEY = 'e852d8d9b66252c7e47ada4756a598f1'; 
// URL Base para las funciones que usan `fetch`
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

// =================================================================
// 1. URLS Y FUNCIÓN PARA PELÍCULAS POPULARES (Carrusel 1)
// =================================================================
const TMDB_POPULAR_URL = `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=es-ES&page=1`;

// Función principal, exportada como default (usada en el primer carrusel)
const fetchContenido = async () => {
    try {
        const response = await axios.get(TMDB_POPULAR_URL);
        
        // Mapeamos los datos de TMDB
        const contenidoTransformado = response.data.results.slice(0, 8).map(item => ({
            id: item.id,
            titulo: item.title,
            categoria: 'Películas', // Categoría fija
            duracion: '2h 10m',
            posterPath: item.poster_path,
            descripcion: item.overview
        }));

        if (contenidoTransformado.length === 0) {
            throw new Error("No se encontraron películas populares.");
        }

        return contenidoTransformado;

    } catch (error) {
        console.error("Error al obtener datos de TMDB (Películas):", error);
        throw new Error("Error de API en Películas. Revisa tu clave.");
    }
};


// =================================================================
// 2. URLS Y FUNCIÓN PARA MÚSICA/DOCUMENTALES (Carrusel 2)
// =================================================================
// Usamos el género 99 (Documentales) para simular contenido "musical"
const TMDB_DOCS_URL = `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&language=es-ES&with_genres=99&sort_by=popularity.desc&page=1`;

// Función para Documentales, exportada como nombrada
export const fetchDocumentales = async () => {
    try {
        const response = await axios.get(TMDB_DOCS_URL);
        
        // Mapeamos los datos de TMDB (Documentales)
        const contenidoTransformado = response.data.results.slice(0, 8).map(item => ({
            id: item.id,
            titulo: item.title,
            categoria: 'Música / Docs', // Categoría para el carrusel de Música
            duracion: '55m',
            posterPath: item.poster_path,
            descripcion: item.overview
        })); // 🚨 PARÉNTESIS CERRADO CORRECTAMENTE

        if (contenidoTransformado.length === 0) {
            throw new Error("No se encontraron documentales.");
        }

        return contenidoTransformado;

    } catch (error) {
        console.error("Error al obtener datos de TMDB (Documentales):", error);
        throw new Error("Error de API en Documentales. Revisa tu clave.");
    }
}; // 🚨 LLAVE CERRADA CORRECTAMENTE


// =================================================================
// 3. FUNCIÓN PARA SERIES (Nueva categoría)
// =================================================================
// Usamos el endpoint /tv/popular para series
export const fetchSeries = async () => {
    try {
        // Usamos axios, es más consistente con el resto del código
        const response = await axios.get(`${TMDB_BASE_URL}/tv/popular?api_key=${TMDB_API_KEY}&language=es-ES`);
        
        const data = response.data;
        
        // Mapeamos los datos, usando 'name' y 'original_name' para series
        const contenidoTransformado = data.results.slice(0, 8).map(item => ({
            id: item.id,
            // Las series usan 'name' o 'original_name' en lugar de 'title'
            titulo: item.name || item.original_name, 
            categoria: 'Series',
            // series tienen 'episode_run_time'
            duracion: `${item.episode_run_time?.[0] || 45}m`, 
            descripcion: item.overview,
            posterPath: item.backdrop_path,
        }));
        
        return contenidoTransformado;

    } catch (error) {
        console.error("Error al obtener datos de TMDB (Series):", error);
        throw new Error("Error de API en Series. Revisa tu clave.");
    }
};


export default fetchContenido;
