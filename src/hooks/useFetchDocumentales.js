// src/hooks/useFetchDocumentales.js

import { useQuery } from '@tanstack/react-query';
import { fetchDocumentales } from '../api/contenidoApi'; 

const useFetchDocumentales = () => {
  return useQuery({
    queryKey: ['documentales'],
    queryFn: fetchDocumentales,
    staleTime: 1000 * 60 * 5, 
    retry: 2,
  });
};

// 🚨 Debe ser EXPORT DEFAULT aquí
export default useFetchDocumentales; 
