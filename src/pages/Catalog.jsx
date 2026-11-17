import ProductList from './../components/ProductList';
import SearchBar from './../components/SearchBar';

export default function Catalog() {
    return (
        <div>
            <div className="mb-6 pb-4 border-b border-slate-200">
                <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
                    Katalog produktów
                </h1>
            </div>
            
            <SearchBar/>

            <ProductList />
        </div>
    );
}