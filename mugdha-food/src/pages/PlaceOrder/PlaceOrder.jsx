import React, { useContext, useState } from "react";
import "./PlaceOrder.css";
import { StoreContext } from "../../context/StoreContext";
import { API_BASE_URL } from "../../config";
import Loader from "../../components/Loader/Loader";   // <-- ADD LOADER IMPORT

const PlaceOrder = () => {
  const { cartItems, foodList, getTotalCartAmount, setCartItems } =
    useContext(StoreContext);

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false); // <-- loading state

  // ----------------- PLACE ORDER FUNCTION -------------------
  const placeOrder = async () => {
    if (!customerName || !phone || !address) {
      alert("Please fill all details");
      return;
    }

    setLoading(true); // <-- SHOW LOADER

    // Create order items from cart
    const items = Object.keys(cartItems).map((id) => {
      const food = foodList.find((f) => f.id === Number(id));

      return {
        foodId: food.id,
        name: food.name,
        price: food.price,
        quantity: cartItems[id],
      };
    });

    const orderData = {
      userId: 1, // static user for now
      customerName,
      phone,
      address,
      totalAmount: getTotalCartAmount(),
      items,
    };

    try {
      const response = await fetch(`${API_BASE_URL}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      if (response.ok) {
        alert("Order placed successfully!");

        // Reset cart after successful order
        setCartItems({});
        setCustomerName("");
        setPhone("");
        setAddress("");
      } else {
        alert("Something went wrong while placing the order");
      }
    } catch (error) {
      console.error("Order error:", error);
      alert("Failed to connect to backend");
    }

    setLoading(false); // <-- HIDE LOADER
  };

  return (
    <div className="place-order">
      {/* SHOW LOADER WHILE LOADING */}
      {loading && <Loader />}

      <h2>Place Your Order</h2>

      <div className="order-form">

        <input
          type="text"
          placeholder="Full Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <textarea
          placeholder="Delivery Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        ></textarea>

        <button className="place-order-btn" onClick={placeOrder}>
          Pay ₹{getTotalCartAmount()} & Place Order
        </button>

      </div>
    </div>
  );
};

export default PlaceOrder;
