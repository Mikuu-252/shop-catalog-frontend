export default function PrivacyPolicy() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="mb-8 pb-4 border-b border-slate-200">
                <h1 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">
                    Polityka Prywatności i Plików Cookies
                </h1>
            </div>

            <div className="space-y-8 text-slate-700 text-sm leading-relaxed">
                <section className="bg-white p-6 md:p-8 rounded-xl border border-slate-200 shadow-sm space-y-4">
                    <h2 className="text-base font-semibold text-slate-800 border-b border-slate-100 pb-2">
                        1. Ochrona danych osobowych (RODO)
                    </h2>
                    <p>
                        Dbamy o Twoją prywatność. Dane osobowe podane w formularzach są przetwarzane wyłącznie w celu realizacji zamówień, obsługi konta użytkownika oraz w celach statystycznych.
                    </p>
                    <h3 className="font-semibold text-slate-800 pt-1">Twoje prawa:</h3>
                    <ul className="list-disc pl-5 space-y-1">
                        <li>Prawo dostępu do swoich danych oraz ich sprostowania,</li>
                        <li>Prawo do żądania usunięcia danych („prawo do bycia zapomnianym”),</li>
                        <li>Prawo do ograniczenia przetwarzania.</li>
                    </ul>
                </section>

                <section className="bg-white p-6 md:p-8 rounded-xl border border-slate-200 shadow-sm space-y-4">
                    <h2 className="text-base font-semibold text-slate-800 border-b border-slate-100 pb-2">
                        2. Polityka plików Cookies
                    </h2>
                    <p>
                        Serwis używa plików cookies (ciasteczek) w celu zapewnienia prawidłowego działania strony, utrzymania sesji użytkownika oraz zbierania anonimowych statystyk. Możesz w każdej chwili zmienić ustawienia cookies w swojej przeglądarce.
                    </p>
                </section>
            </div>
        </div>
    );
}