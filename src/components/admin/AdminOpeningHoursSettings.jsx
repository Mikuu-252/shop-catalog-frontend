export default function AdminOpeningHoursSettings({ openingHours, onHourChange, saving }) {
    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-6">
            <h2 className="text-base font-semibold text-slate-800 pb-2 border-b border-slate-100">
                Godziny otwarcia
            </h2>
            
            <div className="space-y-3">
                {openingHours?.map((item, index) => (
                    <div 
                        key={item.dayOfWeek} 
                        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-slate-50 border border-slate-200 rounded-xl"
                    >
                        <span className="font-medium text-sm text-slate-700 w-32">
                            {item.dayOfWeek}
                        </span>

                        <div className="flex items-center gap-4 flex-1 w-full sm:w-auto">
                            <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                                <input 
                                    type="checkbox"
                                    checked={item.closed}
                                    onChange={(e) => onHourChange(index, 'closed', e.target.checked)}
                                    disabled={saving}
                                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300"
                                />
                                Zamknięte
                            </label>

                            {!item.closed && (
                                <div className="flex items-center gap-2 flex-1 sm:flex-initial">
                                    <input 
                                        type="text"
                                        value={item.openingTime || ''}
                                        onChange={(e) => onHourChange(index, 'openingTime', e.target.value)}
                                        placeholder="8:00"
                                        disabled={saving}
                                        className="w-26 py-2 bg-white border border-slate-200 rounded-lg text-sm text-center text-slate-800"
                                    />
                                    <span className="text-slate-400">-</span>
                                    <input 
                                        type="text"
                                        value={item.closingTime || ''}
                                        onChange={(e) => onHourChange(index, 'closingTime', e.target.value)}
                                        placeholder="16:00"
                                        disabled={saving}
                                        className="w-26 py-2 bg-white border border-slate-200 rounded-lg text-sm text-center text-slate-800"
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}