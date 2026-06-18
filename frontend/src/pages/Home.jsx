import {useEffect, useState} from 'react'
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
