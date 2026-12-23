import { useContext } from "react";
import { ThemeContext } from "./ThemeContext.js";

function Content() {
    const theme =  useContext(ThemeContext);
  return <div className={`box ${theme}`}>Content: theme is {theme}</div>
  
}

export default Content
