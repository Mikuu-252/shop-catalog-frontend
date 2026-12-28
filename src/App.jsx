import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import AdminLayout from './components/admin/AdminLayout';

import Catalog from './pages/Catalog';
import CatalogProduct from './pages/CatalogProduct';
import Info from './pages/Info';
import AdminLogin from './pages/AdminLogin'
import AdminSettings from './pages/AdminSettings'
import AdminManualSync from './pages/AdminManualSync';
import CookieConsent from './components/CookieConsent';
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';


function Home() {
    return (
        <div>
            <h1>Witaj w naszym sklepie!</h1>
            <p>
                To jest strona główna. Po lewej stronie masz menu z kategoriami, a na górze nawigację.
            </p>
        </div>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Catalog */}
                <Route element={<Layout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/katalog" element={<Catalog />} />
                    <Route path="/produkt/:id" element={<CatalogProduct />} />
                    <Route path="/informacje" element={<Info />} />
                    <Route path="/regulamin" element={<TermsOfService />} />
                    <Route path="/polityka" element={<PrivacyPolicy />} />
                </Route>

                {/* Admin */}
                <Route path="/admin" element={<AdminLogin />} />
                <Route element={<AdminLayout />}>
                    <Route path="/admin/panel" element={<AdminSettings />} />
                    <Route path="/admin/sync" element={<AdminManualSync />} />
                </Route>


                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>

            <CookieConsent />
        </BrowserRouter>
    );
}