import { jogosExclusivos } from "@dados/jogos.js";

/**
 * Retorna a lista de jogos com o campo 'favorito' garantido.
 */
export const retornarJogos = () =>
    jogosExclusivos.map((jogo) => ({
        ...jogo,
        favorito: jogo.favorito ?? false, // Usa nullish coalescing para maior segurança
    }));

/**
 * Busca jogos pelo nome ou plataforma com base no texto digitado.
 * Ignora maiúsculas/minúsculas.
 * @param {string} textoDigitado
 * @param {Array} listaJogos
 */
export const buscarJogo = (textoDigitado, listaJogos) => {
    const texto = textoDigitado.toLowerCase();
    return listaJogos.filter(
        ({ nome, plataforma }) =>
            nome.toLowerCase().includes(texto) ||
            plataforma.toLowerCase().includes(texto)
    );
};

/**
 * Filtra jogos pela plataforma exata.
 * @param {string} plataforma
 * @param {Array} listaJogos
 */
export const filtrarJogo = (plataforma, listaJogos) =>
    listaJogos.filter((jogo) => jogo.plataforma === plataforma);
