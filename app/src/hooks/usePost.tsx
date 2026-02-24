import { useMemo, useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';

export const usePosts = () => {
    const { posts, users, isLoading, error, fetchInitialData } = useAppStore();

    const data = useMemo(() => {
        return posts.map(post => ({
            ...post,
            user: users.find(u => u.id === post.userId)
        }));
    }, [posts, users]);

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