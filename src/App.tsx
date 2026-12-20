import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import ToastContainer from './components/ToastContainer';
import SolicitarFirmaElectronicaPage from './pages/public/SolicitarFirmaElectronicaPage';
import FirmaPagoResultadoPage from './pages/public/FirmaPagoResultadoPage';
import TerminosPage from './pages/legal/TerminosPage';
import PrivacidadPage from './pages/legal/PrivacidadPage';

const queryClient = new QueryClient({
  defaultOptions: { queries: { refetchOnWindowFocus: false, retry: 1 } },
});

function AdminRedirect() {
  const location = useLocation();
  const adminUrl = ((import.meta.env.VITE_OF1_ADMIN_URL as string | undefined) || 'http://localhost:5177').replace(/\/$/, '');
  useEffect(() => {
    window.location.replace(`${adminUrl}${location.pathname}${location.search}${location.hash}`);
  }, [adminUrl, location]);
  return <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6 text-sm text-slate-600">Abriendo la consola de administración…</main>;
}

function AppRoutes() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/solicitar-firma-electronica" replace />} />
        <Route path="/login" element={<AdminRedirect />} />
        <Route path="/recuperar-password" element={<AdminRedirect />} />
        <Route path="/cambiar-password" element={<AdminRedirect />} />
        <Route path="/verificar-email" element={<AdminRedirect />} />
        <Route path="/solicitar-firma-electronica" element={<SolicitarFirmaElectronicaPage />} />
        <Route path="/solicitar-firma-electronica/pago-confirmado" element={<FirmaPagoResultadoPage status="success" />} />
        <Route path="/solicitar-firma-electronica/pago-cancelado" element={<FirmaPagoResultadoPage status="cancelled" />} />
        <Route path="/solicitar-firma-electronica/pago-error" element={<FirmaPagoResultadoPage status="error" />} />
        <Route path="/terminos" element={<TerminosPage />} />
        <Route path="/privacidad" element={<PrivacidadPage />} />
        <Route path="/terminos-y-condiciones" element={<TerminosPage />} />
        <Route path="/politica-privacidad" element={<PrivacidadPage />} />
        <Route path="/firmas-electronicas/*" element={<AdminRedirect />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer />
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter><AppRoutes /></BrowserRouter>
    </QueryClientProvider>
  );
}
