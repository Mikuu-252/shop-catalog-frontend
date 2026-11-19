import { Link, useNavigate } from 'react-router-dom';

export default function Header() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        navigate('/admin');
    };

    return (
    <header className="bg-slate-900 text-white sticky top-0 z-30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                <div className="flex items-center gap-3"> 
                    <p className="font-bold text-xl text-white">Panel Administratora</p>
                </div>

                <div className="flex items-center gap-8 font-medium text-white">
                    <Link 
                        to="/" 
                        className="text-slate-300 hover:text-white transition-colors"
                    >
                        Powrót do sklepu
                    </Link>
                    
                    <button 
                        onClick={handleLogout}
                        className="px-3 py-1.5 bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/30 rounded-lg text-xs font-medium cursor-pointer"
                    >
                        Wyloguj się
                    </button>
                </div>
            </div>
        </header>
    )
}