import { Link } from 'react-router-dom';

export default function AdminSidebar() {
    return (
        <aside className="w-full md:w-64 bg-white p-5 rounded-xl border border-slate-200 shadow-sm h-fit">
            <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-3">
                Zarządzanie
            </span>
            
            <Link 
                to="/admin/panel" 
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-600"
            >
                <span>Ustawienia sklepu</span>
            </Link>

            <Link 
                to="/admin/sync" 
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-600"
            >
                <span>Ręczna synchronizacja</span>
            </Link>
        </aside>
    );
}