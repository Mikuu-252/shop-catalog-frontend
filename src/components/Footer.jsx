import { Link } from "react-router-dom";


export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-400 py-4 mt-auto">
            <div className="max-w-8xl mx-auto px-10 flex flex-col md:flex-row justify-between items-center text-sm">
                <p></p>
                <div className="flex gap-10">
                    <Link 
                        to="/regulamin" 
                        className="text-slate-400 hover:text-white transition-colors"
                    >
                        Regulamin
                    </Link>
                    <Link 
                        to="/polityka" 
                        className="text-slate-400 hover:text-white transition-colors"
                    >
                        Polityka prywatności
                    </Link>
                    <Link 
                        to="/informacje" 
                        className="text-slate-400 hover:text-white transition-colors"
                    >
                        Kontakt
                    </Link>
                </div>
            </div>
        </footer>
    )
}