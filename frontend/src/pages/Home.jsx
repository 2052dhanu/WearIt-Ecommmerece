import React , {useEffect, useState} from 'react'
import Hero from '../components/Layout/Hero'
import GenderCollection from '../components/Products/GenderCollection'
import NewArrivals from '../components/Products/NewArrivals'
import ProductDetails from '../components/Products/ProductDetails'
import ProductGrid from '../components/Products/ProductGrid'
import FeaturedCollection from '../components/Products/FeaturedCollection'
import FeatuerSection from '../components/Products/FeatuerSection'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProductsByFilters } from '@/redux/slice/productsSlice'
import axios from "axios";


const placeholderProducts = [
    {
        _id:1,
        name:"Professional Trouser Pants",
        price:120,
        image:[{
            url:"https://i.pinimg.com/736x/cb/d6/a5/cbd6a508e50f9122e040e0341dd47bde.jpg",
            altText:"Product 1"
        }],
    },
    {
        _id:2,
        name:"Classic Coat vintage",
        price:100,
        image:[{
            url:"https://i.pinimg.com/736x/14/bc/4e/14bc4e551e54a97af93f86392678dcb6.jpg",
            altText:"Product 2"
        }],
    },
    {
        _id:3,
        name:"Cute Tude top",
        price:135,
        image:[{
            url:"https://i.pinimg.com/736x/ea/94/e7/ea94e7f51d7ff6716a1f3094e16b16b6.jpg",
            altText:"Product 3"
        }],
    },
    {
        _id:4,
        name:"Leather bodycon skirt",
        price:125,
        image:[{
            url:"https://i.pinimg.com/736x/58/2c/cc/582ccce51ee8bcef20f617aba2425885.jpg",
            altText:"Product 4"
        }],
    },
    {
        _id:5,
        name:"Fitted shirt",
        price:120,
        image:[{
            url:"https://i.pinimg.com/736x/db/95/70/db95700ed0a81442794eebf4220bd5b7.jpg",
            altText:"Product 1"
        }],
    },
    {
        _id:6,
        name:"Bodycon Dress",
        price:100,
        image:[{
            url:"https://i.pinimg.com/736x/6f/59/af/6f59afd956a484d4d090ebeb2da19984.jpg",
            altText:"Product 2"
        }],
    },
    {
        _id:7,
        name:"Comfortable shorts",
        price:135,
        image:[{
            url:"https://i.pinimg.com/736x/cb/97/47/cb97473056679952ec48019de7f7bb01.jpg",
            altText:"Product 3"
        }],
    },
    {
        _id:8,
        name:"Crooped Leather Jacket",
        price:125,
        image:[{
            url:"https://i.pinimg.com/736x/fd/33/57/fd33578a34227140bb1022a7abfe88d1.jpg",
            altText:"Product 4"
        }],
    },
];

const Home = () => {
    const dispatch= useDispatch();
    const {products, loading , error } = useSelector((state=> state.products));
    const [bestSellerProduct , setBestSellerProduct] = useState(null);

    useEffect(()=>{
        // Fetch products for specific collections
        dispatch(fetchProductsByFilters({
            gender: "Women",
            category: "Bottom Wear",
            limit: 8,
        }))
        //fetch best Seller product 
        const fetchBestSeller = async()=>{
            try {
                const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/products/best-seller`);
                setBestSellerProduct(response.data);
            } catch (error) {
                console.error(error);
            }
        }
        fetchBestSeller();
    } , [dispatch]);

  return (
    <div>
      <Hero/>
      <GenderCollection/>
      <NewArrivals/>

      {/* Best Seller */}
      <h2 className='text-3xl text-center font-bold mb-4 mt-4'>Best Seller</h2>
      {bestSellerProduct ? (<ProductDetails productId={bestSellerProduct._id}/>):(
        <p className='text-center'>Loading best seller product ... </p>
      )}
      {/* <ProductDetails/> */}

      {/* Top Wear women */}
      <div className='container mx-auto'>
        <h2 className='text-3xl text-center font-bold mb-4'>Top Wears For Women</h2>
        {/* <ProductGrid products={placeholderProducts}/> */}
        <ProductGrid products={products} loading={loading} error={error}/>
      </div>

      {/* Featuer collection section */}
      <FeaturedCollection/>
      <FeatuerSection/>
    </div>
  )
}

export default Home
