import { useAppStore } from '../store/useAppStore';

export const usePostDetail = () => {
    const selectedId = useAppStore((state) => state.selectedPostId);
    const setSelectedPost = useAppStore((state) => state.setSelectedPost);

    const post = useAppStore((state) =>
        state.posts.find(p => p.id === selectedId)
    );

    const user = useAppStore((state) =>
        state.users.find(u => u.id === post?.userId)
    );

    return {
        post,
        user,
        isOpen: !!selectedId && !!post,
        close: () => setSelectedPost(null)
    };
};