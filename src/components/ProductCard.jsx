import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
    const navigate = useNavigate();

    const handleDetailsClick = () => {
        navigate(`/produkt/${product.id}`);
    };

    return (
        <div className="bg-white border border-slate-200 rounded-lg p-2 flex flex-col justify-between">
            <div>
                <div className="w-full h-48 flex items-center justify-center">
                    {product.image ? (
                        <img
                            src={`data:image/jpeg;base64,${product.image}`}
                            alt={product.name}
                            className="w-full h-full object-contain"
                        />
                    ) : (
                        <div className="text-slate-500 text-sm">Brak zdjęcia</div>
                    )}
                </div>
                <h2 className="font-semibold mb-1 line-clamp-2">
                    {product.name}
                </h2>
                <p className="text-xs text-slate-500 mb-2">
                    Jednostka: {product.unitOfMeasure}
                </p>
            </div>
            
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 mt-auto">
                <span className="font-bold text-slate-950 text-base sm:text-lg">
                    {product.priceGross} {product.currency === 'PLN' ? 'zł' : product.currency}
                </span>
                <button
                    onClick={handleDetailsClick}
                    className="bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white px-3 py-1 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                >
                    Szczegóły
                </button>
            </div>
        </div>
    );
}