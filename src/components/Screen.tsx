interface Props {
    data: {
        expression: string,
        result: string
    }
}

export default function Screen({data: {expression, result}}: Props) {
    return (
        <div
            className='w-full h-40 bg-gray-200 text-right text-4xl font-bold p-4 rounded-lg'
        >
            <p
                className='text-2xl'
            >
                {expression}
            </p>

            <p
                className='text-6xl'
            >
                {result}
            </p>
        </div>
    )
}