import { useState, useEffect } from "react";
import { ThemeContext } from "./ThemeContext";
import { darkTheme, lightTheme } from "../styles/themes.js";

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(darkTheme);

    const toggleTheme = () => {
        setTheme((prevTheme) =>
            prevTheme.isDarkMode ? lightTheme : darkTheme
        );
    };

    useEffect(() => {
        document.documentElement.setAttribute(
            "data-theme",
            theme.isDarkMode ? "dark" : "light"
        );
    }, [theme]);

    return (
        <ThemeContext.Provider
            value={{
                theme,
                toggleTheme,
                isDarkMode: theme.isDarkMode,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}
