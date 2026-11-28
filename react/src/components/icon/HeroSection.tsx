
export interface IHeroSection {
    image: string;
    title: string;
    description: string;
}
export const HeroSection = ({image,title,description}: Readonly<IHeroSection>) => {
  return (
    <>
     <div className="min-h-screen  w-full  bg-gray-100">
        <img src={image} alt="image" className="h-142 w-full" />
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40">
        <h1 className="text-5xl font-bold text-white"> {title} </h1> 
        <p className="mt-4 text-xl text-white text-center max-w-2xl">{description}</p>
         
        <button className="mt-8 px-6 py-3 bg-amber-500 text-black font-semibold rounded-lg hover:bg-amber-400 transition">
          Learn More
        </button>
      </div>
    </>
  )
}
