import React from 'react'
import { useSelector } from 'react-redux'

function AddToCart() {
  const cardSelector = useSelector((state) => state.cart.items);
  return (
    <div>
      <h5><span className="badge bg-secondary ms-3">{cardSelector.length ? cardSelector.length : 0}</span></h5>
    </div>
  )
}

export default AddToCart