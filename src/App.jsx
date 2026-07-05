
import { useDispatch } from 'react-redux';
import './App.css'
import Header from './Header'
import Product from './Product'
import { clearAllItems } from './redux/slice';

function App() {
    const dispatch = useDispatch();
  return (
   <div>
    <Header/>
      <button onClick={() => dispatch(clearAllItems())} type='button' href="#" className="btn btn-secondary">Clear Cart</button>
    <Product/>
   </div>
  )
}

export default App
