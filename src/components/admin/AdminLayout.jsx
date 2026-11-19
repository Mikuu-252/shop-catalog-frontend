import AdminHeader from './AdminHeader';
import AdminSidebar from './AdminSidebar';
import AdminMain from './AdminMain';
import AdminFooter from './AdminFooter';

export default function Layout() {
    return (
        <div className="flex flex-col min-h-screen bg-slate-100 text-slate-800 font-sans">
            
            <AdminHeader />

            <div className="max-w-7xl w-full mx-auto flex flex-col md:flex-row gap-6 p-6 flex-1">
                <AdminSidebar />
                <AdminMain />
            </div>
            
            <AdminFooter />
        </div>
    );
}