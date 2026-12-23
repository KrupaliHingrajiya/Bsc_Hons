import { useContext } from "react";
import { ThemeContext } from "./ThemeContext.js";

function Header() {
    const theme = useContext(ThemeContext);

  return <div className={`box ${theme}`}> Header: theme is {theme}</div>;
  
}

export default Header
