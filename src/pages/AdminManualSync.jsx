import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/client";

export default function AdminManualSync() {
    const [host, setHost] = useState('127.0.0.1');
    const [port, setPort] = useState('5000');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        if (!localStorage.getItem('adminToken')) {
            navigate('/admin', { replace: true });
        }
    }, [navigate])

    const handleSync = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);

        try {
            const response = await api.post(`/api/sync/products/trigger?host=${host}&port=${port}`);
            setMessage({ type: 'success', text: response.data });
            setLoading(false);
        } catch (err) {
            setMessage({ type: 'error', text: 'Wystąpił błąd: ' + err.message });
            setLoading(false);
        }
    };

    return (
    <div>
        <div className="mb-6 pb-4 border-b border-slate-200">
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
                Ręczna synchronizacja
            </h1>
        </div>

        {message && (
            <div className={`mb-4 p-4 text-sm border rounded-xl ${
                message.type === 'success' 
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-600' 
                    : 'bg-red-50 border-red-200 text-red-600'
            }`}>
                {message.text}
            </div>
        )}

        <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-6">
            <form onSubmit={handleSync} className="space-y-4">
                <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                        Host serwera
                    </label>
                    <input 
                        type="text"
                        value={host}
                        onChange={(e) => setHost(e.target.value)}
                        required
                        disabled={loading}
                        placeholder="np. 127.0.0.1"
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800"
                    />
                </div>

                <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                        Port
                    </label>
                    <input 
                        type="text"
                        value={port}
                        onChange={(e) => setPort(e.target.value)}
                        required
                        disabled={loading}
                        placeholder="np. 5000"
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800"
                    />
                </div>

                <div className="pt-4 border-t border-slate-200">
                    <button 
                        type="submit"
                        disabled={loading}
                        className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl text-sm cursor-pointer"
                    >
                        {loading ? (
                            <>
                                Synchronizowanie...
                            </>
                        ) : (
                            'Uruchom synchronizację'
                        )}
                    </button>
                </div>
            </form>
        </div>
    </div>
    );
}