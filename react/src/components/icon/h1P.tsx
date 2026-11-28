
export interface Ih1P {
    title: string;
    subtitle?: React.ReactNode;
  }
export const H1P = ({title,subtitle}:Readonly<Ih1P>) => {
  return (
    <>
    <h1 className="text-3xl font-bold mt-10 text-center text-gray-600">{title}</h1>
            <p className="text-lg font-semibold text-gray-600 text-center mt-6">
               {subtitle}
               
            </p>
    </>
  )
}
