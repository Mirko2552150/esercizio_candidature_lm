import { TEXT } from '../constants/text.constants'
import { usePostDetail } from '../hooks/usePostDetail'
import { useAppStore } from '../store/useAppStore'
import { Avatar } from './Avatar'
import { initialsName } from '../utils/user.utils'

export const PostDetail = () => {
    const { post, user, isOpen, close } = usePostDetail()
    const color = useAppStore(s => s.themeConfig.fontColor)
    const formatterName = initialsName(user?.name || "")

    if (!isOpen || !post) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <div className="bg-white w-full max-w-2xl rounded-[32px] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
                <div className="p-8">
                    <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-500">
                                <Avatar initials={formatterName} />
                            </div>
                            <div>
                                <p className="font-bold text-gray-900">{user?.name}</p>
                                <p className="text-sm text-gray-500">@{user?.username}</p>
                            </div>
                        </div>
                        <button
                            onClick={close}
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors group"
                        >
                            <svg className="w-6 h-6 text-gray-400 group-hover:text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    <h2 style={{ color }} className="text-3xl font-bold mb-4 tracking-tight leading-tight">{post.title}</h2>
                    <p className="text-lg text-gray-600 leading-relaxed mb-8">{post.body}</p>

                    <div className="border-t border-gray-100 pt-6">
                        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{TEXT.AUTHOR_CONTACTS}</p>
                        <p className="text-blue-600 font-semibold">{(user?.email || "").toLowerCase()}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}