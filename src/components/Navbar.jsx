import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({isAuthenticated, setIsAuthenticated}) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    navigate('/auth');
  };

  return (
   <nav className='bg-gray-800 p-4 text-white'>
    <div className='container mx-auto flex justify-between items-center'>
      <Link to='/' className='text-xl font-bold'>
      Demo LinkedIn
      </Link>
    <div>
    {isAuthenticated ? (
      <button onClick={handleLogout} className='bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded'>
        Logout
      </button>
    ) : (
      <Link to='/auth' className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>
        Login/Register
      </Link>
    )}
    </div>
    </div>
   </nav>
  );
};

export default Navbar;