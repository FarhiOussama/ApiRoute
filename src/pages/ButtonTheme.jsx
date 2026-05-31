import React, { useContext } from "react";
import ThemeContext from "../Context/ThemeContext";

function ButtonTheme() {
  const { theme, setTheme } = useContext(ThemeContext);

  const changeTheme = () => {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  };

  return <button onClick={changeTheme}>Dark/light</button>;
}

export default ButtonTheme;
