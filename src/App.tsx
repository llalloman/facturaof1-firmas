import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import FirmaLayout from './components/FirmaLayout';
import FirmasGuard from './components/FirmasGuard';
import ToastContainer from './components/ToastContainer';
import LoginPage from './pages/LoginPage';
import RecuperarPasswordPage from './pages/RecuperarPasswordPage';
import CambiarPasswordPage from './pages/CambiarPasswordPage';
import VerificacionEmailPage from './pages/VerificacionEmailPage';
import SolicitarFirmaElectronicaPage from './pages/public/SolicitarFirmaElectronicaPage';
import FirmaPagoResultadoPage from './pages/public/FirmaPagoResultadoPage';
import TerminosPage from './pages/legal/TerminosPage';
import PrivacidadPage from './pages/legal/PrivacidadPage';
import SolicitudesFirmaPage from './pages/firmas/SolicitudesFirmaPage';
import PreciosFirmaPage from './pages/firmas/PreciosFirmaPage';

const queryClient = new QueryClient({
  defaultOptions: { queries: { refetchOnWindowFocus: false, retry: 1 } },
});

function AppRoutes() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to={isAuthenticated ? '/firmas-electronicas' : '/solicitar-firma-electronica'} replace />} />
        <Route path="/login" element={isAuthenticated ? <Navigate to="/firmas-electronicas" replace /> : <LoginPage />} />
        <Route path="/recuperar-password" element={<RecuperarPasswordPage />} />
        <Route path="/cambiar-password" element={isAuthenticated ? <CambiarPasswordPage /> : <Navigate to="/login" replace />} />
        <Route path="/verificar-email" element={isAuthenticated ? <VerificacionEmailPage /> : <Navigate to="/login" replace />} />
        <Route path="/solicitar-firma-electronica" element={<SolicitarFirmaElectronicaPage />} />
        <Route path="/solicitar-firma-electronica/pago-confirmado" element={<FirmaPagoResultadoPage status="success" />} />
        <Route path="/solicitar-firma-electronica/pago-cancelado" element={<FirmaPagoResultadoPage status="cancelled" />} />
        <Route path="/solicitar-firma-electronica/pago-error" element={<FirmaPagoResultadoPage status="error" />} />
        <Route path="/terminos" element={<TerminosPage />} />
        <Route path="/privacidad" element={<PrivacidadPage />} />
        <Route path="/firmas-electronicas" element={<FirmasGuard><FirmaLayout /></FirmasGuard>}>
          <Route index element={<SolicitudesFirmaPage />} />
          <Route path="precios" element={<PreciosFirmaPage />} />
          <Route path="promociones" element={<PreciosFirmaPage />} />
          <Route path="cupones" element={<PreciosFirmaPage />} />
        </Route>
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
