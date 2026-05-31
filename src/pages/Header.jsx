import React, { memo } from "react";

const Header = memo(function Header({ search, setSearch, addProduct }) {
  console.log("Header product...");
  return (
    <div className="header">
      <h3>Product list</h3>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
});

export default Header;
