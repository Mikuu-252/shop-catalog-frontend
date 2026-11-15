import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../api/client';

export default function Header() {
    const [storeName, setStoreName] = useState('Sklep');

    useEffect(() => {
        api.get('/api/settings')
            .then((res) => {
                if (res.data && res.data.storeName) {
                    setStoreName(res.data.storeName);
                }
            })
            .catch((err) => {
                console.error('Nie udało się pobrać nazwy sklepu:', err);
            });
    }, [])

    return (
        <header className="sticky top-0 z-30 bg-slate-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                <Link to="/" className="font-bold text-xl text-white">
                    {storeName}
                </Link>

                <nav className="flex items-center gap-8 font-medium text-white">
                    <Link to="/" className="hover:text-indigo-600 transition-colors border-r px-4">Strona główna</Link>
                    <Link to="/katalog" className="hover:text-indigo-600 transition-colors border-r px-4">Katalog</Link>
                    <Link to="/informacje" className="hover:text-indigo-600 transition-colors border-r px-4">Informacje</Link>
                </nav>
            </div>
        </header>
    )
}