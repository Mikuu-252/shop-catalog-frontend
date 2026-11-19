export default function AdminGeneralSettings({ settings, onChange, saving }) {
    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-6">
            <h2 className="text-base font-semibold text-slate-800 pb-2 border-b border-slate-100">
                Informacje ogólne
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                        Nazwa sklepu
                    </label>
                    <input 
                        type="text"
                        name="storeName"
                        value={settings.storeName || ''}
                        onChange={onChange}
                        required
                        disabled={saving}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800"
                    />
                </div>

                <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                        Adres e-mail kontaktowy
                    </label>
                    <input 
                        type="email"
                        name="contactEmail"
                        value={settings.contactEmail || ''}
                        onChange={onChange}
                        required
                        disabled={saving}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800"
                    />
                </div>

                <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                        Telefon kontaktowy
                    </label>
                    <input 
                        type="text"
                        name="contactPhone"
                        value={settings.contactPhone || ''}
                        onChange={onChange}
                        required
                        disabled={saving}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800"
                    />
                </div>

                <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                        Adres fizyczny
                    </label>
                    <input 
                        type="text"
                        name="address"
                        value={settings.address || ''}
                        onChange={onChange}
                        required
                        disabled={saving}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800"
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                        Link do Facebooka
                    </label>
                    <input 
                        type="url"
                        name="facebookUrl"
                        value={settings.facebookUrl || ''}
                        onChange={onChange}
                        disabled={saving}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800"
                    />
                </div>
            </div>
        </div>
    );
}