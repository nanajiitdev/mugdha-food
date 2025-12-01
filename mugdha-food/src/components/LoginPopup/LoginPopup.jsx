import React, { useState, useContext } from "react";
import "./LoginPopup.css";
import { API_BASE_URL } from "../../config";
import { StoreContext } from "../../context/StoreContext";

const LoginPopup = ({ setShowLogin }) => {
  const [state, setState] = useState("login"); // login / register
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Import token + setter from context
  const { setToken } = useContext(StoreContext);

  // ---------------- LOGIN ----------------
  const loginUser = async () => {
    if (!username || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (data?.token) {
        // Save token in context
        setToken(data.token);

        // Persist token in localStorage
        localStorage.setItem("token", data.token);

        alert("Login Successful!");
        setShowLogin(false);
      } else {
        alert("Invalid credentials");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Backend not reachable");
    }
  };

  // ---------------- REGISTER ----------------
  const registerUser = async () => {
    if (!username || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (data?.id) {
        alert("Registered successfully! Please login now.");
        setState("login");
      } else {
        alert("Registration failed");
      }
    } catch (error) {
      console.error("Register error:", error);
      alert("Backend not reachable");
    }
  };

  return (
    <div className="login-popup">
      <div className="login-container">

        <h2>{state === "login" ? "Login" : "Register"}</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {state === "login" ? (
          <button onClick={loginUser}>Login</button>
        ) : (
          <button onClick={registerUser}>Register</button>
        )}

        <p>
          {state === "login" ? (
            <>
              New user?{" "}
              <span onClick={() => setState("register")}>Register here</span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span onClick={() => setState("login")}>Login here</span>
            </>
          )}
        </p>

        <button className="close-btn" onClick={() => setShowLogin(false)}>
          Close
        </button>

      </div>
    </div>
  );
};

export default LoginPopup;
