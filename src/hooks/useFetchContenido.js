import { useQuery } from '@tanstack/react-query';
import fetchContenido from '../api/contenidoApi'; 

// 🆕 Custom Hook para obtener el contenido
const useFetchContenido = () => {
  return useQuery({
    queryKey: ['contenidoPrincipal'], // Clave para cache
    queryFn: fetchContenido,          // La función que se llama
    staleTime: 1000 * 60 * 5,         // Los datos se consideran 'frescos' por 5 min
    retry: 2,                         // Intentar 2 veces más en caso de fallo
  });
};

export default useFetchContenido;
