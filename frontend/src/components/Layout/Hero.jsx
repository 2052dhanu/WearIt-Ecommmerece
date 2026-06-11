import React from 'react'
import heroImg from "../../assets/hero_final.jpg";
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className='relative'>
      <img src={heroImg} alt="WearIt" className='w-full h-100 md:h-125 lg:h-150 object-cover'/>
      <div className='absolute inset-0 bg-black/20 flex items-center justify-center'>
        <div className='text-center text-cyan-400 p-6'>
            <h1 className='text-4xl md:text-9xl font-bold tracking-tighter uppercase mb-4'>
                Vacation <br/> Ready
            </h1>
            <Link to="#" className="bg-cyan-500 text-gray-950 px-6 py-2 rounded-lg text-lg">
            Shop Now
            </Link>
        </div>
      </div>
    </section>
  )
}

export default Hero
