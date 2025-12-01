import React from "react";
import "./ExploreMenu.css";
import { menu_list } from "../../assets/assets";

const ExploreMenu = ({ category, setCategory }) => {
  return (
    <div className="explore-menu" id="explore-menu">
      <h2>Explore Our Menu</h2>

      <div className="explore-menu-list">
        {menu_list.map((item, idx) => (
          <div
            key={idx}
            className={`menu-item ${
              category === item.menu_name ? "active" : ""
            }`}
            onClick={() =>
              setCategory(item.menu_name === category ? "All" : item.menu_name)
            }
          >
            <img src={item.menu_image} alt={item.menu_name} />
            <p>{item.menu_name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExploreMenu;
