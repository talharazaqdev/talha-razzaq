    import Image from "next/image";

    const Hero = ()=>{
    return(
    <>
    <div className="bg-amber-50 px-20 py-10">
    <div className="flex justify-center items-center">
    <div className="flex-2">
    <h1>Helps You Reach Your Website Potential and Growth</h1>
    </div>
    <div>
    <Image className="rounded-2xl" src="/images/Talha.jpg" alt="Talha Razzaq | Co-Founder" width={250} height={500} />
    </div>
    </div>
    </div>
    </>
    )
    }


    export default Hero;