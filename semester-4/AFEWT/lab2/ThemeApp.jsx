import { useState } from "react";
import { ThemeContext } from "./ThemeContext.js";
import Layout from "./Layout.jsx";


function ThemeApp() {
    const [theme, setTheme] = useState("light");
    return (
        <ThemeContext.Provider value={theme}>
            <button onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}>
                Change theme
            </button>
            <Layout />
        </ThemeContext.Provider>
    )
}

export default ThemeApp
