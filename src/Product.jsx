import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addItem, removeItem } from './redux/slice';
import { fetchProducts } from './redux/productSlice';

function Product() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts())
  }, [])
  const productSelector = useSelector((state) => state.product.items);
  const cartSelector = useSelector((state) => state.cart.items);
  return (
    <div>
      <div className='grid'>
        {
          productSelector && productSelector?.map((item) => (
            <div className="card p-3" key={item.id}>
              <img src={item.thumbnail} alt="image" />
              <div className="content">
                <div className="title "><b>Product </b>: {item.title}</div>
                <div className="brand"><b>Brand</b> : {item.brand}</div>
                <div className="price"><b>Price</b> : {item.price}</div>
                <div className="rating"><b>Rating</b> : {item.rating}</div>
                {
                  cartSelector.find((cartItem) => cartItem.id === item.id)
                    ? (
                      <button
                        className="btn btn-danger mt-3"
                        onClick={() => dispatch(removeItem(item))}
                      >
                        Added in cart
                      </button>
                    )
                    : (
                      <button
                        className="btn btn-primary mt-3"
                        onClick={() => dispatch(addItem(item))}
                      >
                        Add
                      </button>
                    )
                }
              </div>
            </div>

          ))
        }

      </div>

      {/* <div classNameName="card" style={{width:"18rem"}}>
        <img src={'https://picsum.photos/200'} classNameName="card-img-top" alt="..." />
        <div classNameName="card-body">
          <h5 classNameName="card-title">Card title</h5>
          <p classNameName="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
          <button onClick={() => dispatch(addItem(1))} type='button' href="#" classNameName="btn btn-primary">Add Item</button>
          <button onClick={() => dispatch(removeItem(1))} type='button' href="#" classNameName="btn btn-danger">Remove Item</button>
        </div>
      </div> */}
    </div>
  )
}

export default Product