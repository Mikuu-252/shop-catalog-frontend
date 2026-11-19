import { Outlet } from 'react-router-dom'

export default function AdminMain() {
    return (
        <main className="flex-1 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <Outlet />
        </main>
    )
}