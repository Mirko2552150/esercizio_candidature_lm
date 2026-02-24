import { Avatar } from "./Avatar"
import { initialsName } from '../utils/user.utils'
import { useAppStore } from "../store/useAppStore"

interface PostItemProps {
    author: string,
    title: string,
    body: string
}

export const PostItem = ({ author, title, body, onClick }: PostItemProps & { onClick?: () => void }) => {
    const formatterName = initialsName(author)
    const fontColor = useAppStore((state) => state.themeConfig.fontColor);


    return (
        <div
            onClick={onClick}
            className="group flex items-start gap-5 p-6 mb-4 bg-white/70 backdrop-blur-md rounded-[24px] border border-white/20 shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all duration-300 cursor-pointer"
        >
            <Avatar initials={formatterName} />

            <div className="flex flex-col gap-2 overflow-hidden text-left">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    {author}
                </span>
                <h2 style={{ color: fontColor }} className="text-xl md:text-2xl font-semibold text-gray-900 leading-tight truncate group-hover:text-blue-600 transition-colors">
                    {title}
                </h2>
                <p className="text-sm md:text-base text-gray-500 line-clamp-2 leading-relaxed">
                    {body}
                </p>
            </div>
        </div>
    )
}