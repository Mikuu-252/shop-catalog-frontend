# Shop Catalog Frontend

Frontend aplikacji katalogu sklepowego zbudowany w React i Tailwind CSS. Aplikacja umożliwia przeglądanie produktów oraz zarządzanie ustawieniami sklepu i ręczną synchronizacją produktów z panelu administratora.

## Funkcjonalności

### Część publiczna

- strona główna sklepu,
- katalog produktów z paginacją i wyborem liczby wyników,
- wyszukiwanie produktów,
- filtrowanie według grup i cech,
- sortowanie wyników,
- szczegóły pojedynczego produktu,
- informacje o sklepie i godzinach otwarcia,
- regulamin i polityka prywatności,
- komunikat o zgodzie na pliki cookie.

### Panel administratora

- logowanie administratora,
- edycja nazwy sklepu i podstawowych danych kontaktowych,
- edycja godzin otwarcia,
- ręczne uruchomienie synchronizacji produktów,
- przekazywanie tokenu administratora w żądaniach API.

## Technologie

- React 19
- React Router 7
- Vite 8
- Tailwind CSS 4
- Axios
- ESLint

## Wymagania

- Node.js
- npm
- działające backendowe REST API dostępne pod adresem skonfigurowanym w zmiennej `VITE_API_BASE_URL`

## Instalacja i uruchomienie

1. Sklonuj repozytorium i przejdź do katalogu projektu:

```bash
git clone https://github.com/Mikuu-252/shop-catalog-frontend.git
cd shop-catalog-frontend
```

2. Zainstaluj zależności:

```bash
npm install
```

3. Utwórz plik `.env` lub zmień istniejący:

```env
VITE_API_BASE_URL=http://localhost:8080
```

4. Uruchom serwer deweloperski:

```bash
npm run dev
```

Domyślnie aplikacja będzie dostępna pod adresem `http://localhost:5173`.

## Konfiguracja API

Aplikacja pobiera adres backendu ze zmiennej środowiskowej `VITE_API_BASE_URL`. Jeśli zmienna nie zostanie ustawiona, klient Axios użyje adresu `http://localhost:8080`.

Po zalogowaniu token administratora jest zapisywany w `localStorage` pod kluczem `adminToken`. Klient API wysyła go następnie w nagłówku `Authorization`:

```http
Authorization: Bearer <token>
```

## Budowanie wersji produkcyjnej

```bash
npm run build
```

Wynik budowania zostanie zapisany w katalogu `dist/`. Tę zawartość można opublikować na serwerze statycznym lub skonfigurować jako aplikację Vite za zaplecza HTTP.

Uwaga: aplikacja korzysta z `BrowserRouter`, dlatego serwer hostujący build musi przekierowywać wszystkie nieznane ścieżki do `index.html`.

## Autor

**Dawid Góra**

- GitHub: [Mikuu-252](https://github.com/Mikuu-252)
- Repozytorium: [Mikuu-252/shop-catalog-frontend](https://github.com/Mikuu-252/shop-catalog-frontend)