import './App.css';
import {BrowserRouter as Router, Routes, Route, Navigate} from 'react-router-dom';
import Auth from './components/Auth';
import Home from './components/Home';
import Navbar from './components/Navbar';
import Post from './components/Post';
import Profile from './components/Profile';
import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if(token) {
      axios.get(`${import.meta.env.VITE_API_URL}/auth/profile`, {
        headers: {'x-auth-token': token}
      })
      .then(res => {
        setIsAuthenticated(true);
        setUser(res.data);
      })
      .catch(error => {
        console.error('Token validation failed', error);
        localStorage.removeItem('token');
        setIsAuthenticated(false);
        setUser(null);
      });
    }
  }, []);

  return (
   <div>
    <Router>
      <Navbar isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
      <div className='container mx-auto p-4'>
      <Routes>
        <Route path='/auth' element={<Auth isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} setUser={setUser} />} />
        <Route path='/' element={isAuthenticated ? <Home user={user}/> : <Navigate to='/auth' />} />
        <Route path='/profile/:userId' element={isAuthenticated ? <Profile /> : <Navigate to='/auth' /> } />
        <Route path='*' element={<Navigate to="/" />} />
      </Routes>
      </div>
    </Router>
   </div>
  );
};

export default App
