export default function Pagination({ page, totalPages, onPageChange, itemsPerPage, onItemPerPageChange }) {
    const getPageNumbers = () => {
        const maxVisible = 7;
        let start = Math.max(0, page - Math.floor(maxVisible / 2));
        let end = start + maxVisible - 1;

        if (end >= totalPages) {
            end = totalPages - 1;
            start = Math.max(0, end - maxVisible + 1);
        }

        const pages = [];
        for (let i = start; i <= end; i++) {
            pages.push(i);
        }
        return pages;
    };

    if (totalPages <= 1) return null;

    return (
        <div className="flex flex-col items-center pt-2 border-t border-slate-200 w-full">
            <div className="flex items-center justify-center gap-1 flex-nowrap gap-1 ">
                <button
                    onClick={() => onPageChange(Math.max(page - 1, 0))}
                    disabled={page === 0}
                    className="px-3 py-1.5 rounded-lg text-sm font-medium border border-slate-200 bg-white text-slate-700 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                    &lt;
                </button>

                {getPageNumbers().map((p) => (
                    <button
                        key={p}
                        onClick={() => onPageChange(p)}
                        className={`px-4 py-1.5 rounded-lg text-sm font-medium border cursor-pointer ${page === p
                                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                            }`}
                    >
                        {p + 1}
                    </button>
                ))}

                <button
                    onClick={() => onPageChange(Math.min(page + 1, totalPages - 1))}
                    disabled={page + 1 >= totalPages}
                    className="px-3 py-1.5 rounded-lg text-sm font-medium border border-slate-200 bg-white text-slate-700 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                    &gt;
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 items-center w-full text-sm text-slate-600">
                <div className="hidden sm:block"></div>


                <div className="text-center font-medium py-1 sm:py-0">
                    Strona {page + 1} z {totalPages}
                </div>

                <div className="flex items-center justify-center sm:justify-end gap-3">
                    {onItemPerPageChange && (
                        <>
                            <label htmlFor="perPageSelect" className="text-slate-500 text-xs">
                                Na stronie:
                            </label>
                            <select
                                id="perPageSelect"
                                value={itemsPerPage}
                                onChange={(e) => onItemPerPageChange(Number(e.target.value))}
                                className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-sm text-slate-700 cursor-pointer"
                            >
                                <option value={15}>15</option>
                                <option value={30}>30</option>
                                <option value={45}>45</option>
                                <option value={60}>60</option>
                            </select>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}