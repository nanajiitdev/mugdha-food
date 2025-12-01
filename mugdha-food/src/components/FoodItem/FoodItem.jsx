import React, { useContext } from "react";
import "./FoodItem.css";
import { StoreContext } from "../../context/StoreContext";

const FoodItem = ({ id, name, price, description, image, addToCart }) => {
  const { cartItems } = useContext(StoreContext);
  console.log("IMAGE BASE64:", image);
  const base64Prefix = "data:image/jpeg;base64,";
  return (
    <div className="food-item">
      <div className="food-item-img">
        <img
        src={image.startsWith("data:") ? image : base64Prefix + image}
        alt={name}
        className="food-image"
      />
      </div>

      <div className="food-item-info">
        <h3>{name}</h3>
        <p className="food-desc">{description}</p>

        <div className="food-item-bottom">
          <span className="price">₹{price}</span>

          <button className="add-btn" onClick={addToCart}>
            {cartItems[id] ? `Added (${cartItems[id]})` : "Add +"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodItem;
