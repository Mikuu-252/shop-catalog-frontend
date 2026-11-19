import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/client";

export default function AdminLogin() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
            if (localStorage.getItem('adminToken')) {
                navigate('/admin/panel', { replace: true });
            }
        }, [navigate]);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            const response = await api.post('/api/auth/login', {username, password});

            if (response.data.token) {
                localStorage.setItem('adminToken', response.data.token);
            }

            navigate('/admin/panel');
        } catch (err) {
            setError('Nieprawidłowy login lub hasło.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mt-10 flex items-center justify-center">
            <div className="max-w-md bg-white border border-slate-200 rounded-2xl p-8">
                <div className="text-center mb-8">
                    <h1 className="text-xl font-bold text-slate-900">Panel Administratora</h1>
                </div>

                {error && (
                    <div className="mb-6 p-2 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-5">
                    <div>
                        <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                            Login
                        </label>
                        <input 
                            type="text"
                            required
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Login"
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                            Hasło
                        </label>
                        <input 
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Hasło"
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800"
                        />
                    </div>

                    <button 
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl text-sm cursor-pointer"
                    >
                        {loading ? 'Logowanie...' : 'Zaloguj się'}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <a href="/" className="text-xs text-slate-400 hover:text-slate-600">
                        Wróć do strony głównej sklepu
                    </a>
                </div>
            </div>
        </div>
    );
}