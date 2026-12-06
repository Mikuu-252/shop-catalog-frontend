import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function SearchBar() {
    const [searchParams, setSearchParams] = useSearchParams();

    const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
    const [sortOption, setSortOption] = useState(searchParams.get('sort') || '');

    useEffect(() => {
        setSearchTerm(searchParams.get('search') || '');
        setSortOption(searchParams.get('sort') || '');
    }, [searchParams]);

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchTerm(value);

        const newParams = new URLSearchParams(searchParams);
        if (value.trim()) {
            newParams.set('search', value);
        } else {
            newParams.delete('search');
        }
        newParams.set('page', '0');
        setSearchParams(newParams);
    };

    const handleSortChange = (e) => {
        const value = e.target.value;
        setSortOption(value);

        const newParams = new URLSearchParams(searchParams);
        if (value) {
            newParams.set('sort', value);
        } else {
            newParams.delete('sort');
        }
        newParams.set('page', '0');
        setSearchParams(newParams);
    };

    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-2 flex flex-row items-center justify-between">
            <div className="w-full mr-4 relative">
                <input 
                    type="text"
                    value={searchTerm}
                    onChange={handleSearchChange}
                    placeholder="Wyszukaj..."
                    className="w-full pl-3 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-500"
                />
                {searchTerm && (
                    <button 
                        onClick={() => {
                            setSearchTerm('');
                            const newParams = new URLSearchParams(searchParams);
                            newParams.delete('search');
                            newParams.set('page', '0');
                            setSearchParams(newParams);
                        }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer"
                        title="Wyczyść wyszukiwanie"
                    >
                        x
                    </button>
                )}
            </div>

            <div className="w-full md:w-auto flex items-center gap-3">
                <label 
                htmlFor="sort"
                className="font-semibold text-slate-500 text-xs uppercase tracking-wider">
                    Sortowanie:
                </label>
                <select 
                    value={sortOption}
                    onChange={handleSortChange}
                    id="sort"
                    className="w-full md:w-auto px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 cursor-pointer"
                >
                    <option value="">Domyślne</option>
                    <option value="priceGross,asc">Cena: od najniższej</option>
                    <option value="priceGross,desc">Cena: od najwyższej</option>
                    <option value="name,asc">Nazwa: A-Z</option>
                    <option value="name,desc">Nazwa: Z-A</option>
                </select>
            </div>
        </div>
    );
}