import React , {useEffect, useState} from 'react'
import { Link } from 'react-router-dom'
import axios from "axios";

const NewArrivals = () => {
    const Products = [
    { _id:1 , title: "Women-Tops", link: "https://i.pinimg.com/736x/48/dc/ec/48dcecc0cdf6168b6fd220f6b730c824.jpg" , price: 150},
    { _id:2 , title: "Women-Jeans", link: "https://i.pinimg.com/1200x/d1/92/94/d1929485bde066de198bd98c74e47659.jpg" , price: 105},
    { _id:3 , title: "Dresses", link: "https://i.pinimg.com/736x/0b/8d/9d/0b8d9d1c5e818d40efa721c22520c901.jpg" , price: 175},
    { _id:4 , title: "Ruffle-sleeve top", link: "https://i.pinimg.com/1200x/69/cb/56/69cb5620797f168d5621a966291a556f.jpg" , price: 125},
    { _id:5 , title: "Classic pleated trouser", link: "https://i.pinimg.com/736x/77/a6/86/77a68672f7c3dc3bacc389f403855393.jpg" , price: 120},
    { _id:6 , title: "Formal Dress Pant", link: "https://i.pinimg.com/736x/b1/60/a5/b160a570ddd0ac71f8b5fc5e54fb2f5c.jpg" , price: 145},
    { _id:7 , title: "Men Parachute Pant",link: "https://i.pinimg.com/1200x/c7/26/ca/c726ca4f825b0690c0e18236292d8f9c.jpg" , price: 125},
    { _id:8 , title: "Men Warm Huddies",  link: "https://i.pinimg.com/736x/7c/35/5c/7c355c431c605ae30fe3349ac99d913d.jpg" , price: 205},
    { _id:9 , title: "Elegant T-shirt for Men", link: "https://i.pinimg.com/1200x/38/5e/67/385e675808d1bff9164a410ffb2bceeb.jpg" , price: 305},
    ];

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
    } ,[]);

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
