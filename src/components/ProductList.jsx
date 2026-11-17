import { useState, useEffect } from 'react';
import api from '../api/client';
import Pagination from './Pagination';
import ProductCard from './ProductCard';
import { useSearchParams } from 'react-router-dom';

export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [totalPages, setTotalPages] = useState(1);

    const [searchParams, setSearchParams] = useSearchParams();

    const page = parseInt(searchParams.get('page') || '0', 10);
    const itemsPerPage = parseInt(searchParams.get('size') || '15', 10);
    const selectedGroup = searchParams.get('group');
    const selectedTrait = searchParams.get('trait');
    const search = searchParams.get('search');
    const sort = searchParams.get('sort');

    useEffect(() => {
        setLoading(true);
        window.scrollTo({ top: 0, behavior: 'instant' });

        let url = `/api/products?page=${page}&size=${itemsPerPage}`;
        if (selectedGroup) {
            url += `&group=${encodeURIComponent(selectedGroup)}`;
        }
        if (selectedTrait) {
            url += `&trait=${encodeURIComponent(selectedTrait)}`;
        }
        if (search) {
            url += `&search=${encodeURIComponent(search)}`;
        }
        if (sort) {
            url += `&sort=${encodeURIComponent(sort)}`;
        }

        api.get(url)
            .then((response) => {
                setProducts(response.data.content);
                setTotalPages(response.data.totalPages);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, [page, itemsPerPage, selectedGroup, selectedTrait, search, sort]);

    const handlePageChange = (newPage) => {
        const newParams = new URLSearchParams(searchParams);
        newParams.set('page', newPage);
        setSearchParams(newParams);
    };

    const handleItemsPerPageChange = (newSize) => {
        const newParams = new URLSearchParams(searchParams);
        newParams.set('size', newSize);
        newParams.set('page', '0');
        setSearchParams(newParams);
    };

    if (loading && products.length === 0) {
        return <div className="text-center py-12 text-slate-500 text-sm">Pobieranie produktów...</div>;
    }

    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm text-center">
                <p>Wystąpił błąd: {error}</p>
            </div>
        );
    }

    return (
        <div>
            {products.length === 0 ? (
                <div className="text-center py-12 text-slate-500 text-sm">Brak produktów.</div>
            ) : (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-1 mb-8">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}

            <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} itemsPerPage={itemsPerPage} onItemPerPageChange={handleItemsPerPageChange}/>
        </div>
    );
}