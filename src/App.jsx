
import { useDispatch } from 'react-redux';
import './App.css'
import Header from './Header'
import Product from './Product'
import { clearAllItems } from './redux/slice';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import CartList from './CartList';
import logo from './assets/logo.png';
function App() {
  const dispatch = useDispatch();
  return (
    <div>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path={'/'} element={<Product />} />
          <Route path='/cart' element={<CartList/>}/>
          <Route path='/categories' element={<img src={logo} className='logo mx-auto d-block' alt="logo" />}/>
          <Route path='/cart' element={<img src={logo} className='logo' alt="logo" />}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
