import { useAppStore } from '../store/useAppStore'
import { usePosts } from "../hooks/usePost"
import React from 'react';

export const InputList = () => {
    const { searchParams, setSearchParams } = useAppStore();
    const { posts } = usePosts()

    return <React.Fragment>
        <div className="flex justify-between items-end mb-2 px-1">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                Filtra per autore
            </label>
            <span className="text-[10px] font-bold bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">
                {posts.length} Risultati
            </span>
        </div>
        <input
            type="text"
            placeholder="Cerca Autore post..."
            value={searchParams}
            onChange={(e) => setSearchParams(e.target.value)}
            className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none mb-6"
        />
    </React.Fragment>
}