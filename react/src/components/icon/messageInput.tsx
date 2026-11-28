import { useController } from "react-hook-form"

export interface IMessageInput { 
    type:string, 
    placeholder:string, 
    name:string,
    className?:string,  
    errMsg?:string, 
    handler:any
}
export const  MessageInput = ({type,placeholder,className,name, handler , errMsg=''}:Readonly<IMessageInput>) =>{
    const {field} = useController ({ 
            name: name, 
            control:handler  
        })
    
    return( 
        <>  
        <input 
              type={type}
              placeholder={placeholder}
             {...field}
              className={`h-12 w-full border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-gray-800 ${className}`}
            />
            <span className="text-red-700 italic text-sm ">{errMsg}</span>

        </>
    )

}