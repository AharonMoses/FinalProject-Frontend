import './App.css';
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage/HomePage';
import LoginPage from './pages/LoginPage/LoginPage';
import OrdersPage from './pages/OrdersPage/OrdersPage';
import FavoritesPage from './pages/FavoritesPage/FavoritesPage';
import OrderProcessPage from './pages/OrderProcessPage/OrderProcessPage';
import NavBar from './components/NavBar';
import SignupPage from './pages/SignupPage/SignupPage';
import {AuthProvider} from './context/AuthContext';


function App() {
  return (
<AuthProvider>
    <Router>
    <div className='App'>
      <NavBar />
     <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/login' element={<LoginPage />} /> 
      <Route path='/orders' element={<OrdersPage />} /> 
      <Route path='/favorites' element={<FavoritesPage />} /> 
      <Route path='/order-process' element={<OrderProcessPage />} />
      <Route path="/signup" element={<SignupPage />} />
     </Routes>
    </div>
    </Router>
    </AuthProvider>
  );
}

export default App;