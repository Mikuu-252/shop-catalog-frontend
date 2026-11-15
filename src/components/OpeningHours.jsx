export default function OpeningHours({ hours }) {
    if (!hours || hours.length === 0) return null;

    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-6 pb-4 border-b border-slate-200">
                Godziny otwarcia
            </h2>
            
            <div className="divide-y divide-slate-100">
                {hours.map((item, index) => (
                    <div key={index} className="py-3.5 flex items-center justify-between text-sm first:pt-0 last:pb-0">
                        <span className="font-medium text-slate-700">{item.dayOfWeek}</span>
                        
                        {item.closed ? (
                            <span className="px-2.5 py-1 bg-red-50 text-red-600 rounded-lg text-xs font-medium">
                                Zamknięte
                            </span>
                        ) : (
                            <span className="font-semibold text-slate-900">
                                {item.openingTime} - {item.closingTime}
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}