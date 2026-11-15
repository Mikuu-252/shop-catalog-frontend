export default function ContactInfo({ settings }) {
    if (!settings) return null;

    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
            <div>
                <h2 className="text-xl font-bold text-slate-800 mb-6 pb-4 border-b border-slate-200">
                    Dane kontaktowe
                </h2>

                <div className="space-y-6 text-sm">
                    <div>
                        <span className="block font-bold text-slate-500 mb-1 text-xs uppercase tracking-wider">
                            Nazwa sklepu
                        </span>
                        <span className="font-semibold text-slate-900 text-base">
                            {settings.storeName}
                        </span>
                    </div>

                    <div>
                        <span className="block font-bold text-slate-500 mb-1 text-xs uppercase tracking-wider">
                            Adres
                        </span>
                        <span className="font-medium text-slate-700">
                            {settings.address}
                        </span>
                    </div>

                    <div>
                        <span className="block font-bold text-slate-500 mb-1 text-xs uppercase tracking-wider">
                            Telefon kontaktowy
                        </span>
                        <a 
                            href={`tel:${settings.contactPhone}`} 
                            className="font-medium text-slate-700"
                        >
                            {settings.contactPhone}
                        </a>
                    </div>

                    <div>
                        <span className="block font-bold text-slate-500 mb-1 text-xs uppercase tracking-wider">
                            Adres e-mail
                        </span>
                        <a 
                            href={`mailto:${settings.contactEmail}`} 
                            className="font-medium text-indigo-600 hover:text-indigo-700 hover:underline transition-colors"
                        >
                            {settings.contactEmail}
                        </a>
                    </div>

                    {settings.facebookUrl && (
                        <div>
                        <span className="block font-bold text-slate-500 mb-1 text-xs uppercase tracking-wider">
                                Społeczność
                            </span>
                            <a 
                                href={settings.facebookUrl} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="font-medium text-indigo-600 hover:text-indigo-700 hover:underline transition-colors"
                            >
                                Odwiedź nasz profil na Facebooku
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}