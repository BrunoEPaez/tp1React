import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// 🆕 1. Importar QueryClient y QueryClientProvider
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// 🆕 2. Crear una instancia del cliente
const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* 🆕 3. Envolver <App /> con el Provider */}
    <QueryClientProvider client={queryClient}> 
        <App />
    </QueryClientProvider> 
  </StrictMode>,
)
