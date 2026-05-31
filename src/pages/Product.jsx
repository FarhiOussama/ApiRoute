import React from "react";

function Product({ product }) {
  return (
    <div className="product">
      <img src={product.image} alt="" />
      <h3>{product.name}</h3>
      <span>{product.prix} £</span>
    </div>
  );
}

export default Product;
