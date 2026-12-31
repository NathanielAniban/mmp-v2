interface CardProps{
    img?: string;
    title: string;
    description: string;
}

export const Card : React.FC<CardProps> = ({title, description}) => {
    return(
        <>
            <div className="p-5 bg-gray-100 border border-gray-400 
            rounded-md shadow-lg w-full xs:w-auto bg-gray-100 
            dark:text-gray-100 dark:bg-gray-800 
            transition ease-in-out delay-100 ">
                <h1 className="font-bold">{title}</h1>
                <p className="text-sm">{description}</p>
            </div>
        </>
    )
}