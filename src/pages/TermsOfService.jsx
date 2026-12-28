export default function TermsOfService() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="mb-8 pb-4 border-b border-slate-200">
                <h1 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">
                    Regulamin Katalogu Produktów
                </h1>
                <p className="text-sm text-slate-500 mt-1">Ostatnia aktualizacja: Grudzień 2026</p>
            </div>

            <div className="bg-white p-6 md:p-8 rounded-xl border border-slate-200 shadow-sm space-y-6 text-slate-700 text-sm leading-relaxed">
                <section className="space-y-3">
                    <h2 className="text-base font-semibold text-slate-800 border-b border-slate-100 pb-2">
                        § 1 Postanowienia ogólne
                    </h2>
                    <p>
                        Niniejszy regulamin określa zasady korzystania z internetowego katalogu produktów. Serwis ma charakter wyłącznie informacyjno-prezentacyjny i nie stanowi sklepu internetowego w rozumieniu przepisów o świadczeniu usług drogą elektroniczną – za jego pośrednictwem nie jest prowadzona sprzedaż wysyłkowa ani zawieranie umów na odległość.
                    </p>
                    <p>
                        Korzystanie z katalogu jest bezpłatne, dobrowolne i nie wymaga rejestracji konta przez użytkownika.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-base font-semibold text-slate-800 border-b border-slate-100 pb-2">
                        § 2 Poglądowy charakter prezentowanych informacji
                    </h2>
                    <p>
                        Wszystkie prezentowane w katalogu opisy, zdjęcia, parametry techniczne, ceny oraz stany dostępności produktów mają charakter wyłącznie poglądowy i informacyjny.
                    </p>
                    <p>
                        Dane w serwisie są aktualizowane w drodze okresowej synchronizacji z wewnętrznym systemem magazynowo-sprzedażowym. Ze względu na odstępy czasowe pomiędzy kolejnymi synchronizacjami, prezentowane w katalogu ceny oraz stany magazynowe mogą chwilowo różnić się od stanu faktycznego w punkcie stacjonarnym.
                    </p>
                    <p>
                        Prezentacja produktów w katalogu nie stanowi oferty handlowej w rozumieniu art. 66 § 1 Kodeksu cywilnego, lecz zaproszenie do zapoznania się z asortymentem oraz kontaktu z obsługą punktu sprzedaży.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-base font-semibold text-slate-800 border-b border-slate-100 pb-2">
                        § 3 Zasady korzystania z serwisu i prawa autorskie
                    </h2>
                    <p>
                        Użytkownik zobowiązuje się do korzystania z katalogu zgodnie z obowiązującymi przepisami prawa oraz dobrymi obyczajami, w szczególności do niepodejmowania działań zakłócających działanie serwisu (np. masowego automatycznego pobierania danych).
                    </p>
                    <p>
                        Wszelkie materiały graficzne, logotypy, opisy oraz układ strony podlegają ochronie prawnej. Ich kopiowanie i rozpowszechnianie w celach komercyjnych bez zgody administratora jest zabronione.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-base font-semibold text-slate-800 border-b border-slate-100 pb-2">
                        § 4 Postanowienia końcowe
                    </h2>
                    <p>
                        Administrator dokłada wszelkich starań, aby prezentowane dane były jak najbardziej aktualne i rzetelne, nie ponosi jednak odpowiedzialności za ewentualne rozbieżności wynikające z opóźnień synchronizacji danych lub błędów pisarskich.
                    </p>
                    <p>
                        W celu potwierdzenia aktualnej ceny lub dostępności wybranego produktu zalecamy bezpośredni kontakt telefoniczny, mailowy lub wizytę w punkcie sprzedaży (dane dostępne w zakładce Informacje).
                    </p>
                </section>
            </div>
        </div>
    );
}