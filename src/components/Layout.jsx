import Header from './Header';
import Sidebar from './Sidebar';
import Main from './Main';
import Footer from './Footer';

export default function Layout() {
    return (
        <div className="flex flex-col min-h-screen bg-slate-100 text-slate-800 font-sans">
            
            <Header />

            <div className="max-w-7xl w-full mx-auto flex flex-col md:flex-row gap-6 p-6 flex-1">
                <Sidebar />
                <Main />
            </div>
            
            <Footer />
        </div>
    );
}