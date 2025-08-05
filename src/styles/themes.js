import { theme as baseTheme } from "./theme";

export const darkTheme = {
    ...baseTheme,
    colors: {
        ...baseTheme.colors,
        darkBg: "#121212",
        cardBg: "#1e1e1e",
        textPrimary: "#ffffff",
        textSecondary: "#b3b3b3",
        border: "rgba(255, 255, 255, 0.1)",
    },
    isDarkMode: true,
};

export const lightTheme = {
    ...baseTheme,
    colors: {
        ...baseTheme.colors,
        darkBg: "#f5f5f5", // usado como fundo claro
        cardBg: "#ffffff",
        textPrimary: "#121212",
        textSecondary: "#4a4a4a",
        border: "rgba(0, 0, 0, 0.1)",
    },
    isDarkMode: false,
};
