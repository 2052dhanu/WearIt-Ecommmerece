import React from 'react'
import womenImg from "../../assets/women_hero_section.jpg";
import menImg from "../../assets/men_hero_section.jpg";
import { Link } from 'react-router-dom';

const GenderCollection = () => {
  return (
    <section className='py-16 px-4 lg:px-0'>
        <div className='container mx-auto flex flex-col md:flex-row gap-8'>
            {/* Womens Collection */}
            <div className='relative flex-1'>
                <img src={womenImg} alt="Women's Collection" className=' w-full h-150 object-cover rounded-lg transition-transform duration-100 hover:scale-101'/>
                <div className='absolute bottom-8 left-8 bg-white bg-opacity-90 p-4'>
                    <h2 className='text-2xl font-bold text-gray-900 mb-3'>
                        Women's Collection
                    </h2>
                    <Link to="/collections/all?gender=Women" className="text-gray-900 underline">Shop Now</Link>
                </div>
            </div>
            {/* Men's Collection */}
            <div className='relative flex-1'>
                <img src={menImg} alt="Men's Collection" className=' w-full h-150 object-cover rounded-lg transition-transform duration-100 hover:scale-101'/>
                <div className='absolute bottom-8 left-8 bg-white bg-opacity-90 p-4'>
                    <h2 className='text-2xl font-bold text-gray-900 mb-3'>
                        Men's Collection
                    </h2>
                    <Link to="/collections/all?gender=Men" className="text-gray-900 underline">Shop Now</Link>
                </div>
            </div>
        </div>
    </section>
  )
}

export default GenderCollection
