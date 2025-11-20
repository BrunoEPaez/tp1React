// src/hooks/useFetchSeries.js

import { useQuery } from '@tanstack/react-query';
// 🚨 Importa la función que creaste en el archivo API
import { fetchSeries } from '../api/contenidoApi'; 

const useFetchSeries = () => {
  return useQuery({
    queryKey: ['series'], // Clave única para el cache de React Query
    queryFn: fetchSeries,
    staleTime: 1000 * 60 * 5, // 5 minutos antes de considerar los datos "viejos"
    retry: 2,
  });
};

export default useFetchSeries; 
