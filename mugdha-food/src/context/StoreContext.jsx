import { createContext, useEffect, useState } from "react";
import { API_BASE_URL } from "../config";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {

    // Food list from backend
    const [foodList, setFoodList] = useState([]);

    // Cart items
    const [cartItems, setCartItems] = useState({});

    // -------------------------------
    // 🔐 Login Token State
    // -------------------------------
    const [token, setToken] = useState("");
    const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
    // Load token on app start
    useEffect(() => {
        const savedToken = localStorage.getItem("token");
        if (savedToken) {
            setToken(savedToken);
        }
    }, []);

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    // -------------------------------
    // 1️⃣ Fetch Food List (GET /foods)
    // -------------------------------
    const fetchFoodList = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/foods`);
            const data = await response.json();
            setFoodList(data);
        } catch (error) {
            console.error("Error loading foods:", error);
        }
    };

    useEffect(() => {
        fetchFoodList();
    }, []);

    // -------------------------------
    // 2️⃣ Cart Functions
    // -------------------------------
    const addToCart = (itemId) => {
        setCartItems((prev) => ({
            ...prev,
            [itemId]: (prev[itemId] || 0) + 1,
        }));
    };

    const removeFromCart = (itemId) => {
        setCartItems((prev) => {
            const updated = { ...prev };
            if (updated[itemId] === 1) {
                delete updated[itemId];
            } else {
                updated[itemId]--;
            }
            return updated;
        });
    };

    const getTotalCartAmount = () => {
        let total = 0;
        for (const id in cartItems) {
            const item = foodList.find((f) => f.id === Number(id));
            if (item) {
                total += item.price * cartItems[id];
            }
        }
        return total;
    };

    const getTotalCartCount = () => {
        return Object.values(cartItems).reduce((a, b) => a + b, 0);
    };

    // -------------------------------
    // 3️⃣ Export Everything to Context
    // -------------------------------
    const contextValue = {
        foodList,
        cartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        getTotalCartCount,

        // Token values (important for Navbar)
        token,
        setToken,
        theme,
        setTheme,
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;
