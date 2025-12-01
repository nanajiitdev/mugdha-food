import React, { useContext, useState } from "react";
import "./Home.css";
import { StoreContext } from "../../context/StoreContext";
import ExploreMenu from "../../components/ExploreMenu/ExploreMenu";
import FoodDisplay from "../../components/FoodDisplay/FoodDisplay";

const Home = () => {

  const { foodList } = useContext(StoreContext);

  const [category, setCategory] = useState("All");

  return (
    <div className="home">

      {/* Hero section or banner */}
      <div className="home-hero">
        <h1>Welcome to Mugdha Food</h1>
        <p>Your favorite food delivered instantly!</p>
      </div>

      {/* Category Menu */}
      <ExploreMenu category={category} setCategory={setCategory} />

      {/* Food Display Section */}
      <FoodDisplay foodList={foodList} category={category} />

    </div>
  );
};

export default Home;
