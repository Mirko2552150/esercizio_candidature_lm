import { PostList } from "./PostList"
import { useAppStore } from '../store/useAppStore'
import React from "react"
import { PostDetail } from './PostDetail'
import { TEXT } from '../constants/text.constants'
import { usePosts } from "../hooks/usePost"
import { InputList } from "./InputList"

export const Dashboard = () => {
    const { posts, isLoading, error } = usePosts()
    const onSelect = useAppStore(s => s.setSelectedPost)

    if (isLoading) return (
        <div className="flex flex-col items-center justify-center p-20 gap-4">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-400 font-medium animate-pulse">{TEXT.LOADING}</p>
        </div>
    )

    if (error) return (
        <div className="p-10 text-center bg-red-50 rounded-[24px] border border-red-100">
            <p className="text-red-500 font-bold">{TEXT.ERROR_FETCH}</p>
            <p className="text-red-400 text-sm mt-1">{error}</p>
        </div>
    )

    return (
        <React.Fragment>
            <InputList />
            <PostList items={posts} onItemClick={onSelect} />
            <PostDetail />
        </React.Fragment>
    )
}

export default Dashboard