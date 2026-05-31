import React, { useCallback, useContext, useMemo, useState } from "react";
import products from "./../data/products";
import Product from "./Product";
import Header from "./Header";
import ThemeContext from "../Context/ThemeContext";

function Products() {
  const [listProducts, setListProducts] = useState(products);
  const [search, setSearch] = useState("");
  const [count, setCount] = useState(0);

  const { theme, setTheme } = useContext(ThemeContext);

  // console.log(theme);

  const filterProduct = useMemo(() => {
    console.log("filter Product");

    return listProducts.filter((item) => {
      return item.name.toLowerCase().includes(search.toLowerCase());
    });
  }, [search]);

  const addProduct = useCallback(() => {
    console.log("function...");
  }, []);

  return (
    <div className={`container ${theme}`}>
      <Header search={search} setSearch={setSearch} addProduct={addProduct} />

      <div className="productList">
        {listProducts.length > 0 &&
          filterProduct.map((item) => {
            return <Product key={item.id} product={item} />;
          })}
      </div>

      <button onClick={() => setCount((c) => c + 1)}>Count : {count}</button>
    </div>
  );
}

export default Products;
