interface Props {
    initials: string
}

export const Avatar = ({ initials }: Props) => {
    return (
        <div className="w-[50px] h-[50px] rounded-full flex-shrink-0 flex items-center justify-center bg-blue-500 text-white font-bold">
            {initials}
        </div>
    )
}