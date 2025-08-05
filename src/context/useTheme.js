import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

/**
 * Hook personalizado para acessar o contexto de tema.
 * Retorna o tema atual, função de alternância e estado de modo escuro.
 */
export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("useTheme deve ser usado dentro de um ThemeProvider");
    }

    return context;
}
