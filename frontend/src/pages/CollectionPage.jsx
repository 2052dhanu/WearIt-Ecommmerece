import React , {useEffect, useState , useRef} from 'react'
import { FaFilter } from "react-icons/fa";
import FilterSideBar from '../components/Products/FilterSideBar';
import SortOptions from '../components/Products/SortOptions';
import ProductGrid from '../components/Products/ProductGrid';
import { useParams, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductsByFilters } from '@/redux/slice/productsSlice';

const CollectionPage = () => {
  const { collection } = useParams();
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  const {products , loading ,error} = useSelector((state)=> state.products);
  const queryParams = Object.fromEntries([...searchParams]);
//   const [products , setProducts]=useState([]);
  const sidebarRef = useRef(null);
  const [sidebarOpen , setSidebarOpen]=useState(false);

  useEffect(()=>{
    dispatch(fetchProductsByFilters({collection , ...queryParams}));
  } , [dispatch , collection , searchParams]);

  const toggleSidebar=()=>{
    setSidebarOpen(!sidebarOpen);
  };

  const handleClickOutside=(e)=>{
    // close sidebar if clicked outside 
    if(sidebarRef.current && !sidebarRef.current.contains(e.target)){
        setSidebarOpen(false);
    }
  }

  useEffect(()=>{
    //  Add Event Listners for Clicks
    document.addEventListener("mousedown" , handleClickOutside);
    //clean event listner
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  } , []);

//   useEffect(()=>{
//     setTimeout(()=>{
//         const fetchedProducts=[
//         {
//             _id:1,
//             name:"Professional Trouser Pants",
//             price:120,
//             image:[{
//                 url:"https://i.pinimg.com/736x/cb/d6/a5/cbd6a508e50f9122e040e0341dd47bde.jpg",
//                 altText:"Product 1"
//             }],
//         },
//         {
//             _id:2,
//             name:"Classic Coat vintage",
//             price:100,
//             image:[{
//                 url:"https://i.pinimg.com/736x/14/bc/4e/14bc4e551e54a97af93f86392678dcb6.jpg",
//                 altText:"Product 2"
//             }],
//         },
//         {
//             _id:3,
//             name:"Cute Tude top",
//             price:135,
//             image:[{
//                 url:"https://i.pinimg.com/736x/ea/94/e7/ea94e7f51d7ff6716a1f3094e16b16b6.jpg",
//                 altText:"Product 3"
//             }],
//         },
//         {
//             _id:4,
//             name:"Leather bodycon skirt",
//             price:125,
//             image:[{
//                 url:"https://i.pinimg.com/736x/58/2c/cc/582ccce51ee8bcef20f617aba2425885.jpg",
//                 altText:"Product 4"
//             }],
//         },
//         {
//             _id:5,
//             name:"Fitted shirt",
//             price:120,
//             image:[{
//                 url:"https://i.pinimg.com/736x/db/95/70/db95700ed0a81442794eebf4220bd5b7.jpg",
//                 altText:"Product 1"
//             }],
//         },
//         {
//             _id:6,
//             name:"Bodycon Dress",
//             price:100,
//             image:[{
//                 url:"https://i.pinimg.com/736x/6f/59/af/6f59afd956a484d4d090ebeb2da19984.jpg",
//                 altText:"Product 2"
//             }],
//         },
//         {
//             _id:7,
//             name:"Comfortable shorts",
//             price:135,
//             image:[{
//                 url:"https://i.pinimg.com/736x/cb/97/47/cb97473056679952ec48019de7f7bb01.jpg",
//                 altText:"Product 3"
//             }],
//         },
//         {
//             _id:8,
//             name:"Crooped Leather Jacket",
//             price:125,
//             image:[{
//                 url:"https://i.pinimg.com/736x/fd/33/57/fd33578a34227140bb1022a7abfe88d1.jpg",
//                 altText:"Product 4"
//             }],
//         },
//         ];
//         setProducts(fetchedProducts);
//     }, 1000);
//   } , []);

  return (
    <div className='flex flex-col lg:flex-row'>
      {/* Mobile Filter Button */}
      <button onClick={toggleSidebar} className='lg:hidden border p-2 flex justify-center items-center'>
        <FaFilter className='mr-2'/> Filters
      </button>

      {/* Filter Side Bar */}
      <div ref={sidebarRef} className={`${sidebarOpen ? "translate-x-0" : "-translate-x-full"} fixed inset-y-0 z-50 left-0 w-64 bg-white overflow-y-auto transition-transform duration-300 lg:static lg:translate-x-0`}>
        <FilterSideBar/>
      </div>

      <div className='grow p-4'>
        <h2 className='text-2xl uppercase mb-4'>All Collection</h2>

        {/* Sort Option */}
        <SortOptions/>

        {/* Product Grid */}
        <ProductGrid products={products} loading={loading} error={error}/>
      </div>
    </div>
  )
}

export default CollectionPage
