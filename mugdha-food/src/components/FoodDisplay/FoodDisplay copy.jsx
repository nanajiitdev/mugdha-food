import React, { useContext } from "react";
import "./FoodDisplay.css";
import { StoreContext } from "../../context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";

const FoodDisplay = ({ category = "All" }) => {
   
  const { food_list } = useContext(StoreContext);

  // Debug
  console.log("food_list:", food_list);
  console.log("category:", category);

  if (!food_list) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="food-display" id="food-display">
      <h2>Top dishes near you</h2>

      <div className="food-display-list">
        {food_list.map((item,index) => {
          if(category==="All" || category===item.category){
           return <FoodItem
            key={item._id}
            id={item._id}
            name={item.name}
            description={item.description}
            price={item.price}
            image={item.image}
           />
          }
          
        })}
      </div>
    </div>
  );
};

export default FoodDisplay;
