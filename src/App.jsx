import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Catalog from './pages/Catalog';
import CatalogProduct from './pages/CatalogProduct';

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


function Info() {
    return (
        <div>
            <h1>Informacje o sklepie</h1>
            <p>Tutaj dane kontaktowe, linki i godziny otwarcia.</p>
        </div>
    );
}

function AdminLogin() {
    return (
        <div>
            <div>
                <h1>Panel Administratora</h1>
            </div>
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
                  </Route>

                  {/* Admin */}
                  <Route path="/admin" element={<AdminLogin />} />

                  <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
          </BrowserRouter>
      );
}