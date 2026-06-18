import { logout } from '@/redux/slice/authSlice';
import { clearCart } from '@/redux/slice/cartSlice';
import { FaBoxOpen, FaClipboardList, FaSignOutAlt, FaStore, FaUser } from 'react-icons/fa'
import { useDispatch } from 'react-redux';
import { Link, NavLink, useNavigate } from 'react-router-dom'

const AdminSideBar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleLogout=()=>{
    dispatch(logout());
    dispatch(clearCart());
    navigate("/");
  }

  return (
    <div className='p-6 '>
        <div className='mb-6'>
            <Link 
            to="/admin"
            className='text-2xl font-medium'
            >
                WearIt
            </Link>
        </div>
        <h2 className='text-xl font-medium text-center mb-6 '>
            Admin Dashboard
        </h2>
        <nav className='flex flex-col space-y-2'>
            <NavLink 
            to="/admin/users" 
            className={({isActive })=> isActive 
            ? "bg-pink-700 text-white rounded flex items-center py-3 px-4 space-x-2" 
            : "text-gray-300 hover:bg-pink-700 hover:text-white py-3 px-4 rounded flex items-center space-x-2"}>
                <FaBoxOpen/>
                <span>Users</span>
            </NavLink>
            <NavLink 
            to="/admin/products" 
            className={({isActive })=> isActive 
            ? "bg-pink-700 text-white rounded flex items-center py-3 px-4 space-x-2" 
            : "text-gray-300 hover:bg-pink-700 hover:text-white py-3 px-4 rounded flex items-center space-x-2"}>
                <FaUser/>
                <span>Products</span>
            </NavLink>
            <NavLink 
            to="/admin/orders" 
            className={({isActive })=> isActive 
            ? "bg-pink-700 text-white rounded flex items-center py-3 px-4 space-x-2" 
            : "text-gray-300 hover:bg-pink-700 hover:text-white py-3 px-4 rounded flex items-center space-x-2"}>
                <FaClipboardList/>
                <span>Orders</span>
            </NavLink>
            <NavLink 
            to="/" 
            className={({isActive })=> isActive 
            ? "bg-pink-700 text-white rounded flex items-center py-3 px-4 space-x-2" 
            : "text-gray-300 hover:bg-pink-700 hover:text-white py-3 px-4 rounded flex items-center space-x-2"}>
                <FaStore/>
                <span>Shop</span>
            </NavLink>
            <div className='mt-6'>
                <button 
                onClick={handleLogout} 
                className='w-full bg-pink-700 hover:bg-pink-600 text-white py-2 px-4 rounded flex items-center justify-center space-x-2'>
                    <FaSignOutAlt/>
                    <span>Logout</span>
                </button>
            </div>
        </nav>
    </div>
  )
}

export default AdminSideBar
