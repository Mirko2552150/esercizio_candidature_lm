import { useMemo, useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';

export const usePosts = () => {
    const { posts, users, isLoading, error, fetchInitialData, searchParams } = useAppStore();

    const data = useMemo(() => {

        const dataMerge = posts.map(post => ({
            ...post,
            user: users.find(u => u.id === post.userId)
        }));

        if (!searchParams.trim()) return dataMerge;

        const dataFiltered = dataMerge.filter(p => {
            const authorName = p?.user?.name || ""
            return authorName.toLowerCase().includes(searchParams.toLowerCase())
        });

        return dataFiltered

    }, [posts, users, searchParams]);

    useEffect(() => {
        if (!posts.length) {
            fetchInitialData();
        }
    }, [fetchInitialData, posts.length]);

    return {
        posts: data,
        isLoading,
        error
    };
};

