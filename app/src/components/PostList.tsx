import { PostItem } from "./PostItem"
import type { Post } from "../interfaces/post.interface"
import type { User } from "../interfaces/user.interface"
import { useAppStore } from "../store/useAppStore"
import { LAYOUT_MODES } from "../constants/constants"
import { TEXT } from '../constants/text.constants'
import { motion, AnimatePresence, type Variants } from 'framer-motion'

interface EnrichedPost extends Post {
    user?: User
}

interface PostListProps {
    items: EnrichedPost[]
    onItemClick: (id: number) => void
}

export const PostList = ({ items, onItemClick }: PostListProps) => {
    const layout = useAppStore(s => s.themeConfig.layout)
    const isGrid = layout === LAYOUT_MODES.GRID

    if (!items.length) return null

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    }

    const itemVariants: Variants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 260,
                damping: 20
            }
        }
    }

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            layout
            className={isGrid ? "grid grid-cols-1 md:grid-cols-2 gap-4" : "flex flex-col gap-2"}
        >
            <AnimatePresence mode="popLayout">
                {items.map(p => (
                    <motion.div
                        key={p.id}
                        variants={itemVariants}
                        layout
                    >
                        <PostItem
                            title={p.title}
                            body={p.body}
                            author={p.user?.name || TEXT.ANONYMOUS}
                            onClick={() => onItemClick(p.id)}
                        />
                    </motion.div>
                ))}
            </AnimatePresence>
        </motion.div>
    )
}