

export interface IAboutIcon {
    icon: React.ReactNode;
    title: string;
    description: string;
    classname?: string;
    className?: string;
}

export const AboutIcon = ({icon, title, description,classname,className} :Readonly<IAboutIcon>) =>{
  return (
    <>
    <div className={`h-40 w-60 bg-white shadow-2xl  items-center rounded-md gap-3 text-center mt-10 ${className}`}>
                      <div className={`rounded-full h-13 w-13 bg-green-600 ml-25 flex items-center justify-center mt-3 ${classname}`}>
                        {icon}
                      </div>
                      <p className="text-2xl font-semibold text-gray-700 mt-3">{title}</p>
                      <p className=" text-gray-600 mt-1">{description}</p>
            </div>
    </> 
  )
}
