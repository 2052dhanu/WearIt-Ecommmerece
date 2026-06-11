import React from 'react'
import skirt1 from "../assets/skirt1.jpg"
import top2 from "../assets/top2.jpg"
import Checkout from '../components/Cart/Checkout';

const cart ={
    _id: "71232",
    createdAt:new Date(),
    products : [
        {
            productId:1,
            name:"Bodycon leather Skirt",
            size:"L",
            color:"Black",
            quantity: 1,
            price: 15,
            image: skirt1 
        }, 
        {
            productId:2,
            name:"Hlater Butterfly shaped top",
            size:"M",
            color:"Black",
            quantity: 1,
            price: 15,
            image: top2 
        },
    ],
    shippingAddress: {
        address : "104 Fashion Street",
        city: "New York",
        country : "USA",
    },
};

const OrderConfirmationPage = () => {
  const calculateEstimatedDelivery = (createdAt) =>{
    const orderDate = new Date(createdAt);
    orderDate.setDate(orderDate.getDate()+10) //Add 10 days to order date
    return orderDate.toLocaleDateString();
  }
  return (
    <div className='max-w-4xl mx-auto p-6 bg-white'>
        <h1 className='text-4xl font-bold text-center text-pink-500 mb-8'>
            Thank You For Your Order !
        </h1>

        {cart && (
            <div className='max-w-4xl mx-auto p-6 bg-white'>
                <div className='flex justify-between mb-20'>
                    {/* Order Id and Date */}
                    <div>
                        <h2 className='text-xl font-semibold'>
                            Order ID : {cart._id}
                        </h2>
                        <p className='text-gray-500'>
                            Order Date : {new Date(cart.createdAt).toLocaleDateString()}
                        </p>
                    </div>
                    {/* Estimated Deliver */}
                    <div>
                        <p className='text-green-500 text-sm'>
                            Estimated Delivery : {calculateEstimatedDelivery(cart.createdAt)}
                        </p>
                    </div>
                </div>
                
                {/* Ordered Items */}
                <div className='mb-20'>
                    {cart.products.map((product)=>(
                        <div 
                        key={product.productId}
                        className='flex items-center mb-4'
                        >
                            <img 
                            src={product.image} 
                            alt={product.name} 
                            className='w-16 h-16 object-cover rounded-md mr-4'/>
                            <div>
                                <h4 className='text-md font-semibold'>{product.name}</h4>
                                <p className='text-sm text-gray-500 '>{product.color} | {product.size}</p>
                            </div>
                            <div className='ml-auto text-right'>
                                <p className='text-md'>${product.price}</p>
                                <p className='text-sm text-gray-500 '>Qty : {product.quantity}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Payment & Delivery Info */}
                <div className='grid grid-cols-2 gap-8'>

                    {/* Payment Info */}
                    <div>
                        <h4 className='text-lg font-semibold mb-2 '>Payment</h4>
                        <p className='text-gray-600'>PayPal</p>
                    </div>

                    {/* Delivery Info */}
                    <div>
                        <h4 className='text-lg font-semibold mb-2 '>Delivery</h4>
                        <p className='text-gray-600 '>{cart.shippingAddress.address}</p>
                        <p className='text-gray-600'>{cart.shippingAddress.city} ,{" "}, {cart.shippingAddress.country}</p>
                    </div>
                </div>
            </div>
        )}
    </div>
  )
}

export default OrderConfirmationPage
