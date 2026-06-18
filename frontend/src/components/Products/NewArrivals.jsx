import {useEffect, useState} from 'react'
import { Link } from 'react-router-dom'
import axios from "axios";

const NewArrivals = () => {
    const [newArrivals , setNewArrivals] = useState([]);

    useEffect(()=>{
        const fetchNewArrivals = async ()=>{
            try {
                const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/products/new-arrivals`);
                setNewArrivals(response.data);
            } catch (error) {
                console.error(error);   
            }
        };
        fetchNewArrivals();
    } ,[newArrivals]);
    
    const repeatedProducts = [...newArrivals, ...newArrivals];
    // const repeatedProducts = [...Products , ...Products];
    return (
        <section className="py-4 px-4 overflow-hidden">
            <div className='container mx-auto text-center mb-10 relative'>
                <h2 className='text-3xl text-black font-bold mb-0'>Explore New Arrivals</h2>
                <p className='text-lg text-gray-600 mb-0'>
                    Discover the latest styles straight out of runway, freshly added to 
                    keep your wardrobe on the cutting edge of fashion.
                </p>
            </div>
            <div className="flex gap-4 w-max animate-scroll hover:[animation-play-state:paused]">
                {repeatedProducts.map((product , index) => (
                <div key={`${product._id}-${index}`} className="relative min-w-[260px] md:min-w-[350px] overflow-hidden rounded-lg">
                    <img
                    src={product.images?.[0]?.url}
                    alt={product.name}
                    className="w-full h-[300px] object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute bottom-0 w-full bg-black/30 backdrop-blur-xs pl-4 pb-2 pt-1">
                    <Link to={`/product/${product._id}`} className='block'>
                       <h4 className="text-xl font-bold text-white mb-3">{product.name}</h4>
                       <p className='text-white'>${product.price}</p>
                    </Link>
                    </div>
                </div>
                ))}
            </div>
        </section>
    )
}

export default NewArrivals
