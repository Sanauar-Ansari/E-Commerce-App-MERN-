import './App.css'
import {BrowserRouter,Routes,Route, Navigate} from "react-router-dom"
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Banner from './components/Banner';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ProtectedRoute from '../ProtectedRoute';
import Cart from './pages/Cart';
import ProductCard from './components/ProductCard';
import Checkout from './pages/Checkout';
import PaymentSuccess from './pages/PaymentSuccess';
import AllProductReport from './pages/AllProductReport';
import OrderedReportForUser from './pages/OrderedReportForUser';
import OrederdReportForAllUser from './pages/OrederdReportForAllUser';
import { CartContext } from './context/CartContext';
import { useContext } from 'react';
function App() {
  const { isAuth } = useContext(CartContext);
  return (
    <>
    <BrowserRouter>
      {isAuth && <Navbar />}
    <Routes>
      
        {/* Public Routes */}
        <Route path="/login" element={isAuth ? <Navigate to="/" /> : <Login />} />
        <Route path="/signup" element={isAuth ? <Navigate to="/" /> : <Signup />} />
        {/* Protected Routes */}
      <Route element={<ProtectedRoute/>}>
        <Route path='/' element={<Home/>}/>
        <Route path='/product' element={<ProductCard/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/report-all-product" element={<AllProductReport />} />
        <Route path="/report-ordered-user" element={<OrderedReportForUser />} />
        <Route path="/report-ordered-all" element={<OrederdReportForAllUser />} />
         <Route path="/payment-success" element={<PaymentSuccess />} />
      </Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
