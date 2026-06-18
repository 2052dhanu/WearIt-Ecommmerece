import {useEffect, useState} from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { loginUser } from '@/redux/slice/authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { mergeCart } from '@/redux/slice/cartSlice';

const Login = () => {
  const [email , setEmail]=useState("");
  const [password , setPassword]=useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const {user , guestId , loading } = useSelector((state)=>state.auth);
  const {cart} = useSelector((state)=>state.cart);

  // get redirect parameter and check if it's checkout or something
  const redirect = new URLSearchParams(location.search).get("redirect") || "/";
  const isCheckoutRedirect = redirect.includes("checkout");

  useEffect(()=>{
    if(user){
        if(cart?.products.length > 0 && guestId){
            dispatch(mergeCart({guestId , user})).then(() => {
                navigate(isCheckoutRedirect ? "/checkout" : "/")
            })
        }else{
            navigate(isCheckoutRedirect ? "/checkout" : "/")
        }
    }
  } , [user , guestId , cart , navigate , dispatch , isCheckoutRedirect])

  const handleSubmit=(e)=>{
    e.preventDefault();
    dispatch(loginUser({email , password}));
    // console.log("User Registered : " , {name , email , password});
  };

  return (
    <div className='flex'>
        <div className='w-full md:w-1/2 flex flex-col justify-center items-center p-8 md:p-12'>
           <form onSubmit={handleSubmit} className='w-full max-w-md bg-white p-8 rounded-lg border shadow-sm '>
            <div className='flex justify-center mb-2 '>
                <h2 className='text-xl font-medium'>WearIt</h2>
            </div>
            <h2 className='text-2xl font-bold text-center mb-2 text-actualpink'>Hey there! 👋🏻</h2>
            <p className='text-center mb-6'>
                Enter your Email & Password to Login
            </p>
            <div className='mb-4'>
                <label className='block text-sm font-semibold mb-2'>
                    Email
                </label>
                <input 
                type="email" 
                value={email} 
                onChange={(e)=>setEmail(e.target.value)}
                className='w-full p-2 border rounded'
                placeholder='Enter your email address'
                />
            </div>
            <div className='mb-4'>
                <label className='block text-sm font-semibold mb-2'>
                    Password
                </label>
                <input 
                type="Password" 
                value={password} 
                onChange={(e)=>setPassword(e.target.value)}
                className='w-full p-2 border rounded'
                placeholder='Enter your password'
                />
            </div>
            <div className='mb-4'>
                <button
                type="Submit" 
                className='text-white bg-actualpink w-full rounded-lg p-2 font-semibold hover:bg-pink transition'>
                    {loading ? "Loading..." : "Sign in"}
                </button>
                <p className='mt-6 text-center text-sm'>Don't have an account?{" "}
                    <Link to={`/register?redirect=${encodeURIComponent(redirect)}`} className='text-actualpink'> Register</Link></p>
            </div>
           </form>
        </div>
        <div className='hidden md:block w-1/2 bg-gray-800'>
            <div className='h-full flex flex-col justify-center items-center'>
                <img 
                src="https://i.pinimg.com/1200x/00/46/5f/00465fe1d08e75259b2464625778973f.jpg" 
                alt="Login to Shop" 
                className='h-[700px] w-full object-cover'/>
            </div>
        </div>
    </div>
  )
}

export default Login
