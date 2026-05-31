import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import { Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Products from "./pages/Products";
import Navbar from "./components/Navbar";

function App() {
  const [users, setUsers] = useState([]);

  // useEffect(() => {
  //   async function getProducts() {
  //     try {
  //       const response = await axios.get("https://dummyjson.com/products");
  //       console.log(response.data);
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   }

  //   getProducts();
  // }, []);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </>
  );
}

export default App;
