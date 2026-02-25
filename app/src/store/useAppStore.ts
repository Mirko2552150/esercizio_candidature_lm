import { create } from "zustand";
import type { Post } from "../interfaces/post.interface";
import type { User } from "../interfaces/user.interface";
import { LAYOUT_MODES } from "../constants/constants";

export type LayoutMode = typeof LAYOUT_MODES[keyof typeof LAYOUT_MODES]

interface ThemeConfiguration {
    layout: LayoutMode
    fontColor: string
}

interface AppStoreState {
    posts: Post[]
    users: User[]
    isLoading: boolean
    error: string | null
    selectedPostId: number | null
    themeConfig: ThemeConfiguration
    fetchInitialData: () => Promise<void>
    setSelectedPost: (id: number | null) => void
    updateTheme: (newConfig: Partial<ThemeConfiguration>) => void
    searchParams: string,
    setSearchParams: (params: string) => void
}

export const useAppStore = create<AppStoreState>((set) => ({
    posts: [],
    users: [],
    isLoading: false,
    error: null,
    selectedPostId: null,
    themeConfig: {
        layout: LAYOUT_MODES.LIST,
        fontColor: "#000000",
    },
    setSelectedPost: (id) => set({ selectedPostId: id }),
    updateTheme: (newConfig) => set((state) => ({
        themeConfig: { ...state.themeConfig, ...newConfig }
    })),
    fetchInitialData: async () => {
        set({ isLoading: true, error: null });

        try {
            const [postResponse, userResponse] = await Promise.all([
                fetch("https://jsonplaceholder.typicode.com/posts"),
                fetch("https://jsonplaceholder.typicode.com/users")
            ])

            if (!postResponse.ok || !userResponse.ok) {
                throw new Error("Failed to sync data from the server")
            }

            const postsData = await postResponse.json()
            const usersData = await userResponse.json()

            set({
                posts: postsData,
                users: usersData,
                isLoading: false
            })

        } catch (err) {
            set({
                error: err instanceof Error ? err.message : "Unexpected error during data fetch",
                isLoading: false
            })
        }
    },
    searchParams: "",
    setSearchParams: (params) => set({ searchParams: params })
}));

