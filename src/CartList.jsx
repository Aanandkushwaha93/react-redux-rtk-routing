import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearAllItems, removeItem } from "./redux/slice";
import { useNavigate } from "react-router-dom";

function CartList() {
    const cartSelector = useSelector((state) => state.cart.items);
    const [cartItems, setcartItems] = useState(cartSelector);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    useEffect(() => {
        setcartItems(cartSelector);
    }, [cartSelector]);
    const totalPrice = cartItems.reduce(
        (sum, item) => item.quantity ? sum + item.price * item.quantity : sum + item.price,
        0
    );
    const handleOrederPlaced = () => {
        localStorage.clear();
        alert('Order placed ')
        dispatch(clearAllItems());
        navigate("/")

    }
    const manageQuantity = (id, q) => {
        console.log(id, q)
        let quantity = parseInt(q) > 1 ? parseInt(q) : 1;
        const cardTempItems = cartSelector.map((item) => {
            return item.id == id ? { ...item, quantity } : item
        })
        console.log(cardTempItems[0]);
        setcartItems(cardTempItems);
    }
    return (
        <div className="container py-5">
            <div className="cart-container shadow-lg rounded-4 p-4">
                <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
                    <div>
                        <h2 className="fw-bold mb-1">🛒 Shopping Cart</h2>
                        <p className="text-muted mb-0">
                            {cartItems.length} Items in Cart
                        </p>
                    </div>
                    <div className="price-box">
                        <h5 className="mb-0">
                            Total :
                            <span className="text-success ms-2">
                                ${totalPrice.toFixed(2)}
                            </span>
                        </h5>
                    </div>
                </div>
                {cartItems.length === 0 ? (
                    <div className="text-center py-5">
                        <img
                            src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
                            width="120"
                            alt=""
                        />
                        <h4 className="mt-3">Your Cart is Empty</h4>
                        <p className="text-muted">
                            Add some products to see them here.
                        </p>
                    </div>
                ) : (
                    <>
                        {cartItems.map((item) => (
                            <div
                                className="cart-item card border-0 shadow-sm mb-3"
                                key={item.id}
                            >
                                <div className="card-body d-flex justify-content-between align-items-center">
                                    <div className="d-flex align-items-center">
                                        <img
                                            src={item.thumbnail}
                                            alt={item.title}
                                            className="product-img"
                                        />
                                        <div className="ms-4">
                                            <h5 className="mb-1">{item.title}</h5>
                                            <p className="text-muted mb-2">
                                                {item.brand}
                                            </p>
                                            <div className="d-flex gap-2 align-items-center ">
                                                <span className="badge bg-success">
                                                    ${(item.quantity ? item.price * item.quantity : item.price).toFixed(2)}
                                                </span>
                                                <input placeholder="Quantity here." className="w-50" type="number" value={item.quantity?item.quantity:1} onChange={(e) => manageQuantity(item.id, e.target.value)} />
                                            </div>
                                        </div>
                                    </div>

                                    <button onClick={() => dispatch(removeItem(item))} className="btn btn-outline-danger px-4">
                                        Remove
                                    </button>

                                </div>
                            </div>
                        ))}

                        <div className="cart-footer mt-4 d-flex justify-content-between align-items-center">
                            <h4 className="fw-bold">
                                Grand Total
                                <button className="btn btn-success d-block mt-3" onClick={handleOrederPlaced}>Oreder Now</button>
                            </h4>

                            <h3 className="text-success fw-bold">
                                ${totalPrice.toFixed(2)}
                            </h3>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default CartList;