import { useEffect, useState } from "react";
import api from "../api/client";
import AdminGeneralSettings from "../components/admin/AdminGeneralSettings"
import AdminOpeningHoursSettings from "../components/admin/AdminOpeningHoursSettings"
import { useNavigate } from "react-router-dom";

export default function AdminSettings() {
    const [settings, setSettings] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const navigate = useNavigate();

    useEffect(() => {

        if (!localStorage.getItem('adminToken')) {
            navigate('/admin', { replace: true });
        }

        setLoading(true);
        api.get('/api/settings')
            .then((res) => {
                setSettings(res.data);
                setLoading(false);
            })
            .catch((err) => {
                setMessage({ type: 'error', text: 'Wystąpił błąd: ' + err.message });
                setLoading(false);
            });
    }, [navigate])

    const handleHourChange = (index, field, value) => {
        setSettings((prev) => {
            const updatedHours = [...prev.openingHours];
            updatedHours[index] = {
                ...updatedHours[index],
                [field]: value
            };
            return {
                ...prev,
                openingHours: updatedHours
            };
        });
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSettings((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage({ type: '', text: '' });

        try {
            await api.put('/api/settings', settings);

            setMessage({ type: 'success', text: 'Ustawienia zostały pomyślnie zaktualizowane!' });
        } catch (err) {
            setMessage({ type: 'error', text: 'Wystąpił błąd: ' + err.message});
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="text-center py-12 text-slate-500 text-sm">Ładowanie ustawień...</div>;
    }

    if (!settings) {
        return <div className="text-center py-12 text-red-500 text-sm">Brak danych ustawień.</div>;
    }

    return (
        <div>
            <div className="mb-6 pb-4 border-b border-slate-200">
                <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
                    Ustawienia sklepu
                </h1>
            </div>

            {message.text && (
                <div className={`mb-4 p-4 text-sm border rounded-xl ${
                    message.type === 'success' 
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-600' 
                        : 'bg-red-50 border-red-200 text-red-600'
                }`}>
                    {message.text}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <AdminGeneralSettings 
                    settings={settings} 
                    onChange={handleChange} 
                    saving={saving} 
                />

                <AdminOpeningHoursSettings 
                    openingHours={settings.openingHours} 
                    onHourChange={handleHourChange} 
                    saving={saving} 
                />

                <div className="pt-4 border-t border-slate-200 flex justify-end">
                    <button 
                        type="submit"
                        disabled={saving}
                        className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl text-sm cursor-pointer"
                    >
                        {saving ? 'Zapisywanie...' : 'Zapisz zmiany'}
                    </button>
                </div>
            </form>
        </div>
    );
}