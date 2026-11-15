import { useState, useEffect } from 'react';
import api from '../api/client';
import ContactInfo from '../components/ContactInfo';
import OpeningHours from '../components/OpeningHours';

export default function Info() {
    const [settings, setSettings] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        api.get('/api/settings')
            .then((res) => {
                setSettings(res.data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className="text-center py-12 text-slate-500 text-sm">Pobieranie infromacji...</div>;
    }

    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm text-center">
                <p>Wystąpił błąd: {error}</p>
            </div>
        );
    }

    if (!settings) return null;

    return (
        <div>
            <div className="mb-6 pb-4 border-b border-slate-200">
                <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
                    Informacje o sklepie
                </h1>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ContactInfo settings={settings} />
                <OpeningHours hours={settings.openingHours} />
            </div>
        </div>
    );
}