// App.js
import React, { useState } from "react";
import "./Login.css";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === "momna" && password === "123@mom.") {
      setIsLoggedIn(true);
      setMessage("Login Successful!");
    } else {
      setMessage("Invalid Credentials. Please try again.");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setPassword("");
    setMessage("");
  };

  return (
    <div className="main-container">
      {!isLoggedIn ? (
        <div className="login-wrapper">
          <div className="login-card">
            <div className="brand-header">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/a/ab/Logo_TV_2015.png"
                alt="Company Logo"
                className="brand-logo"
              />
              <h2 className="brand-title">GlobalTech Corporation</h2>
              <p className="brand-subtitle">Secure Employee Login Portal</p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="login-btn">
                Login
              </button>

              {message && (
                <p
                  className={
                    message.includes("Invalid") ? "error-msg" : "success-msg"
                  }
                >
                  {message}
                </p>
              )}
            </form>

            <div className="footer-links">
              <a href="#">Forgot Password?</a> | <a href="#">Help Desk</a>
            </div>
          </div>
        </div>
      ) : (
        <div className="welcome-screen">
          <div className="welcome-card">
            <h2>Welcome, momna 👋</h2>
            <p className="success-msg">
              You are now logged into GlobalTech Secure Portal.
            </p>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
