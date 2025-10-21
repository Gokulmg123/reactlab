import React from "react";
import "./home.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-content">
        <img className="logo" src="logo2.jpg" alt="Logo" />
        <h2 className="appname">MyTodo</h2>
        <input
          className="searchbar"
          type="text"
          placeholder="Search tasks..."
        />
      </div>
    </nav>
  );
}

export default Navbar;
