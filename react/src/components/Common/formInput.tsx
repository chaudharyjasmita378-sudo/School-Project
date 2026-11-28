//import type { BaseSyntheticEvent } from "react";
import { Controller, useController } from "react-hook-form";

//import { Controller } from "react-hook-form";

export interface IFormInput{
    type: string;
    name: string;
   handler: any;
    className?: string;
    placeholder?: string;
    errMsg?:string;
} 


export const FormInput = ({type,name,handler,className,placeholder,errMsg=''} : Readonly <IFormInput>) => { 

    const {field} = useController ({ 
        name: name, 
        control:handler  
    })
    return ( 
        <> 
        <input   
          type = {type}  
          id = {name}  
          {...field}
        // name={name}
    //    onChange={handler}
            
          className={`h-10 w-80 mt-5 ml-10 border border-gray-300 rounded-lg px-3  focus:ring focus:border-blue-500 ${className}`} 
          placeholder={placeholder}
        />
        <span className="text-red-700 italic text-sm ml-10">{errMsg}</span>
        </>  
    )
}

// export interface IFormSelect{
//     name: string;
//     handler : (ev:BaseSyntheticEvent) => void;
// }

// export const FormSelect = ({name,handler}: Readonly <IFormSelect>) => {
//     return (
//         <>
//          <select  
//            name = {name}
//            onChange = {handler}
//              className="h-10 w-80 mt-5 ml-10 border border-gray-300 rounded-lg px-3  focus:ring focus:border-blue-500">
//                 <option>Select Role</option>
//                 <option>Principal</option>
//                 <option>Teacher</option>
//                 <option>Student</option>
//          </select>
//         </>
//     )
// }

export interface ISingleOption{
    value: string;
    label: string;
}

export interface IFormSelect{
    name: string;
    placeholder?: string;
   // handler : (ev:BaseSyntheticEvent) => void;
   handler: any ;
    options: Array<ISingleOption>
    className?: string; 
    errMsg?:string;
}

export const FormSelect = ({name,handler,options,placeholder,className,errMsg=''}: Readonly <IFormSelect>) => {
    
    return (
        <> 
        <Controller
                name={name}
                control={handler}
                render={({ field }) => (
                    <>
                        <select
                            {...field}
                            id={name}
                            className={`h-10 w-80 mt-5 ml-10 border border-gray-300 rounded-lg px-3 focus:ring focus:border-blue-500 ${className}`}
                        >
                            <option value="">
                                {placeholder}
                            </option>

                             {
                    options && options.map((val:ISingleOption, index:number) => {
                        return <option key={index}  value={val.value}>
                        {val.label}
                        </option>
                    })
                }
                                
                            
                        </select>

                        <span className="text-red-700 italic text-sm ml-10">
                            {errMsg}
                        </span>
                    </>
                )}
            />
        </>
    );
};


