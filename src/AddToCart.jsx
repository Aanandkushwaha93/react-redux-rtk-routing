import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom';

function AddToCart() {
  const cardSelector = useSelector((state) => state.cart.items);
  return (
    <div>
      <Link className="nav-link active" to={'/cart'} >
        <h5 className='mb-0'><span className="cart-badge ms-3 ">{cardSelector.length ? cardSelector.length : 0}</span></h5>
      </Link>
    </div>
  )
}

export default AddToCart