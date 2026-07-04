interface Props {
    text: string
}

export default function PressButton({
    text,
}: Props) {
    return (
        <div>
            <button 
                className='w-full h-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg cursor-pointer'
            >
                {text}
            </button>
        </div>
    )
}