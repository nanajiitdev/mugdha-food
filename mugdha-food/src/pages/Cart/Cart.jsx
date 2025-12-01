import React, { useContext } from "react";
import "./Cart.css";
import { StoreContext } from "../../context/StoreContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cartItems, foodList, addToCart, removeFromCart, getTotalCartAmount } =
    useContext(StoreContext);

  const total = getTotalCartAmount();
  const base64Prefix = "data:image/png;base64,";

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      <div className="cart-items">
        {Object.keys(cartItems).length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          foodList
            .filter((item) => cartItems[item.id])
            .map((item) => {

              console.log("CART ITEM:", item);

              return (
                <div className="cart-item" key={item.id}>
                  
                  {/* FIX: Use imageBase64 (not image, not imageUrl) */}
                  <img
                    src={
                      item.imageBase64
                        ? (item.imageBase64.startsWith("data:")
                            ? item.imageBase64
                            : base64Prefix + item.imageBase64)
                        : null
                    }
                    alt={item.name}
                    className="cart-item-img"
                  />

                  <div className="cart-item-details">
                    <h3>{item.name}</h3>
                    <p>₹{item.price}</p>

                    <div className="cart-qty">
                      <button onClick={() => removeFromCart(item.id)}>-</button>
                      <span>{cartItems[item.id]}</span>
                      <button onClick={() => addToCart(item.id)}>+</button>
                    </div>
                  </div>

                  <p className="cart-item-total">
                    ₹{item.price * cartItems[item.id]}
                  </p>
                </div>
              );
            })
        )}
      </div>

      {total > 0 && (
        <div className="cart-summary">
          <h3>Total Amount: ₹{total}</h3>
          <Link to="/order">
            <button className="checkout-btn">Proceed to Checkout</button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;
