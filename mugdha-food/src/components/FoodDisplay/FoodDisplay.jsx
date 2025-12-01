import React, { useContext } from "react";
import "./FoodDisplay.css";
import { StoreContext } from "../../context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";

const FoodDisplay = ({ foodList, category }) => {

  const { addToCart } = useContext(StoreContext);

  // Filter foods by category
  const filteredFoods =
    category === "All"
      ? foodList
      : foodList.filter((food) => food.category === category);

  return (
    <div className="food-display" id="food-display">
      <h2>Top Dishes</h2>

      <div className="food-display-list">
        {filteredFoods.map((item) => (
          <FoodItem
            key={item.id}
            id={item.id}
            name={item.name}
            price={item.price}
            description={item.description}
            image={item.imageBase64}
            category={item.category}
            addToCart={() => addToCart(item.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default FoodDisplay;
