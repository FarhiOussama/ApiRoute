import React from "react";
import { Link } from "react-router-dom";
import ButtonTheme from "../pages/ButtonTheme";

function Navbar() {
  return (
    <div className="navbar">
      <Link to="/">Home</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/products">Products</Link>
      <ButtonTheme />
    </div>
  );
}

export default Navbar;
