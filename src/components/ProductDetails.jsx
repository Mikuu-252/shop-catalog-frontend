import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/client";

export default function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });

        api.get(`/api/products/${id}`)
            .then((response) => {
                setProduct(response.data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <div className="text-center py-12 text-slate-500 text-sm">Pobieranie produktu...</div>;
    }

    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 text-sm text-center">
                <p className="pt-3 text-red-600">Wystąpił błąd: {error}</p>
                <button 
                        onClick={() => navigate('/katalog')}
                        className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
                    >
                        Wróć do katalogu
                </button>
            </div>
        );
    }

    const formatCharacteristics = (htmlContent) => {
        if (!htmlContent) return '';
        
        return htmlContent.replace(/(\s[aiouwzAIOUWZ])\s+/g, '$1&nbsp;');
    };

    return (
        <div>
            <button 
                onClick={() => navigate(-1)}
                className="mb-4 text-sm text-slate-600 hover:text-indigo-600 cursor-pointer"
            >
                &lt; Powrót
            </button>

            <div className="bg-white border border-slate-200 rounded-2xl p-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="w-full h-80 sm:h-96 flex items-center justify-center">
                    {product.image ? (
                        <img 
                            src={`data:image/jpeg;base64,${product.image}`} 
                            alt={product.name} 
                            className="w-full h-full object-contain p-2"
                        />
                    ) : (
                        <span className="text-slate-400">Brak zdjęcia</span>
                    )}
                </div>

                <div className="flex flex-col justify-between">
                    <div>
                        <div className="mb-2">
                            <p className="text-xs text-slate-400">Kod: {product.code}</p>
                        </div>

                        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
                            {product.name}
                        </h1>

                        <p className="text-slate-600 text-sm mb-6">
                            {product.description}
                        </p>

                        {product.traits && product.traits.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {product.traits.map((trait, index) => (
                                    <span key={index} className="bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded-full font-medium">
                                        {trait}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                        <div>
                            <span className="text-xs text-slate-400 block">Cena brutto</span>
                            <span className="text-3xl font-bold text-slate-950">
                                {product.priceGross} {product.currency === 'PLN' ? 'zł' : product.currency}
                            </span>
                        </div>

                        <div className="text-right">
                            <span className="text-xs text-slate-400 block">Stan magazynowy</span>
                            <span className="text-sm font-semibold text-slate-600">
                                {product.stockLevel} {product.unitOfMeasure}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {product.characteristics && (
                <div className="mt-2 bg-white border border-slate-200 rounded-2xl p-4 sm:p-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-6 pb-2 border-b border-slate-100">
                        Charakterystyka i skład
                    </h3>
                    <div 
                        className="prose prose-slate max-w-none text-sm text-slate-600 leading-relaxed text-justify text-pretty"
                        dangerouslySetInnerHTML={{ __html: formatCharacteristics(product.characteristics) }}
                    />
                </div>
            )}
        </div>
    );
}