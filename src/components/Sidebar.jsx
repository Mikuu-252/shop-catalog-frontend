import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../api/client';

export default function Sidebar() {
    const [groups, setGroups] = useState([]);
    const [traitsCache, setTraitsCache] = useState({});
    const [loadingGroups, setLoadingGroups] = useState(true);
    const [loadingTraitsFor, setLoadingTraitsFor] = useState(null);

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const selectedGroup = searchParams.get('group');
    const selectedTrait = searchParams.get('trait');

    useEffect(() => {
        api.get('/api/products/groups')
            .then((response) => {
                setGroups(response.data);
                setLoadingGroups(false);
            })
            .catch((err) => {
                console.error("Błąd podczas pobierania grup:", err);
                setLoadingGroups(false);
            });
    }, []);

    const handleMouseEnterGroup = (group) => {
        if (traitsCache[group] || loadingTraitsFor === group) return;

        setLoadingTraitsFor(group);
        api.get(`/api/products/traits?group=${encodeURIComponent(group)}`)
            .then((response) => {
                setTraitsCache((prev) => ({ ...prev, [group]: response.data }));
                setLoadingTraitsFor(null);
            })
            .catch((err) => {
                console.error("Błąd podczas pobierania cech:", err);
                setLoadingTraitsFor(null);
            });
    };

    const handleSelectGroup = (group) => {
        navigate(`/katalog?group=${encodeURIComponent(group)}&page=0`);
    };

    const handleSelectTrait = (group, trait) => {
        navigate(`/katalog?group=${encodeURIComponent(group)}&trait=${encodeURIComponent(trait)}&page=0`);
    };

    return (
        <aside className="w-full md:w-64 bg-white p-5 rounded-xl border border-slate-200 shadow-sm h-fit">
            <h3 className="font-bold text-slate-500 mb-4 pb-2 border-b border-slate-100 text-xs uppercase tracking-wider">Kategorie</h3>
            {loadingGroups ? (
                <p className="text-xs text-slate-400 py-2">Ładowanie kategorii...</p>
            ) : (
                <ul className="list-none p-0 m-0 flex flex-col gap-1.5">
                    {groups.map((group) => {
                        const isGroupActive = selectedGroup === group && !selectedTrait;
                        const groupTraits = traitsCache[group] || [];
                        const isLoadingThisTraits = loadingTraitsFor === group;

                        return (
                            <li key={group} className="relative group" onMouseEnter={() => handleMouseEnterGroup(group)}>
                                <button onClick={() => handleSelectGroup(group)}
                                        className={`block w-full text-left p-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                                            isGroupActive 
                                                ? 'bg-indigo-50 text-indigo-600 font-semibold' 
                                                : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'
                                        }`}>
                                    {group}
                                </button>

                                <ul className="hidden group-hover:flex flex-col pl-3 mt-1 mb-2 gap-1 border-l-2 border-slate-200">
                                    {isLoadingThisTraits ? (
                                        <li className="text-xs text-slate-400 py-1 px-2">Ładowanie cech...</li>
                                    ) : groupTraits.length > 0 ? (
                                        groupTraits.map((trait) => {
                                            const isTraitActive = selectedGroup === group && selectedTrait === trait;
                                            return (
                                                <li key={trait}>
                                                    <button onClick={() => handleSelectTrait(group, trait)}
                                                            className={`block w-full text-left px-2 py-1.5 rounded-md text-xs transition-colors cursor-pointer ${
                                                                isTraitActive 
                                                                    ? 'bg-slate-100 text-indigo-600 font-semibold' 
                                                                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                                                            }`}>
                                                        {trait}
                                                    </button>
                                                </li>
                                            );
                                        })
                                    ) : (
                                        <li className="text-xs text-slate-400 py-1 px-2">Brak cech</li>
                                    )}
                                </ul>
                            </li>
                        );
                    })}
                </ul>
            )
            }
        </aside>
    )
}