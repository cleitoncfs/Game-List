import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useState } from "react";
import { retornarJogos, buscarJogo, filtrarJogo } from "./services/index.js";
import ItemJogos from "./components/ItemJogos";
import { FaSearch, FaStar, FaTrashAlt, FaSun, FaMoon } from "react-icons/fa";
import xboxLogo from "./assets/xbox-logo.png";
import playstationLogo from "./assets/playstation-logo.jpg";
import nintendoLogo from "./assets/nintendo-logo.jpg";
import { useTheme } from "./context/useTheme";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";

import "./App.css";

function App() {
    const { theme, toggleTheme, isDarkMode } = useTheme();

    const [todosJogos, setTodosJogos] = useState(retornarJogos());
    const [listaJogos, setListaJogos] = useState(todosJogos);
    const [textoBusca, setTextoBusca] = useState("");

    const handleBuscarJogo = (textoDigitado) => {
        setTextoBusca(textoDigitado);
        setListaJogos(buscarJogo(textoDigitado, todosJogos));
    };

    const handleFiltrarJogoPlataforma = (plataforma) => {
        setListaJogos(filtrarJogo(plataforma, todosJogos));
        setTextoBusca("");
    };

    const handleFiltrarFavoritos = () => {
        const favoritos = todosJogos.filter((jogo) => jogo.favorito);
        setListaJogos(favoritos);
        setTextoBusca("");
    };

    const handleLimparFiltro = () => {
        setListaJogos(todosJogos);
        setTextoBusca("");
    };

    const marcarFavorito = (idDoJogo) => {
        const novaLista = todosJogos.map((jogo) =>
            jogo.id === idDoJogo ? { ...jogo, favorito: !jogo.favorito } : jogo
        );
        setTodosJogos(novaLista);

        if (textoBusca.trim()) {
            setListaJogos(buscarJogo(textoBusca, novaLista));
        } else {
            setListaJogos(novaLista);
        }

        const jogo = novaLista.find((j) => j.id === idDoJogo);
        toast.info(
            jogo.favorito
                ? `"${jogo.nome}" adicionado aos favoritos ⭐`
                : `"${jogo.nome}" removido dos favoritos`
        );
    };

    return (
        <div
            className="app-wrapper"
            style={{ backgroundColor: theme.colors.darkBg }}
        >
            <div className="container_principal">
                <div className="header-container">
                    <h2 className="titulo-principal">🎮 Game List</h2>
                    <p className="subtitle">Seu catálogo de jogos exclusivos</p>

                    <button
                        onClick={toggleTheme}
                        className="theme-toggle"
                        style={{
                            backgroundColor: theme.colors.cardBg,
                            color: theme.colors.textPrimary,
                        }}
                    >
                        {isDarkMode ? <FaSun /> : <FaMoon />}
                        {isDarkMode ? " Light Mode" : " Dark Mode"}
                    </button>
                </div>

                <div className="container_btns">
                    <div className="linha-plataformas">
                        <button
                            className="btn xbox"
                            onClick={() => handleFiltrarJogoPlataforma("xbox")}
                            style={{ backgroundColor: theme.colors.xbox }}
                        >
                            <img
                                src={xboxLogo}
                                alt="Xbox"
                                style={{
                                    width: 20,
                                    height: 20,
                                    marginRight: 8,
                                }}
                            />
                            Xbox
                        </button>

                        <button
                            className="btn playstation"
                            onClick={() =>
                                handleFiltrarJogoPlataforma("playstation")
                            }
                            style={{
                                backgroundColor: theme.colors.playstation,
                            }}
                        >
                            <img
                                src={playstationLogo}
                                alt="PlayStation"
                                style={{
                                    width: 20,
                                    height: 20,
                                    marginRight: 8,
                                }}
                            />
                            PlayStation
                        </button>

                        <button
                            className="btn nintendo"
                            onClick={() =>
                                handleFiltrarJogoPlataforma("nintendo")
                            }
                            style={{ backgroundColor: theme.colors.nintendo }}
                        >
                            <img
                                src={nintendoLogo}
                                alt="Nintendo"
                                style={{
                                    width: 20,
                                    height: 20,
                                    marginRight: 8,
                                }}
                            />
                            Nintendo
                        </button>
                    </div>

                    <div className="linha-acoes">
                        <button
                            className="btn favoritos"
                            onClick={handleFiltrarFavoritos}
                            style={{
                                backgroundColor: theme.colors.favorite,
                                color: "#000",
                            }}
                        >
                            <FaStar /> Favoritos
                        </button>

                        <button
                            className="btn limpar"
                            onClick={handleLimparFiltro}
                            style={{ backgroundColor: theme.colors.error }}
                        >
                            <FaTrashAlt /> Limpar
                        </button>
                    </div>
                </div>

                <div className="container_input">
                    <div
                        className="campo_busca"
                        style={{
                            backgroundColor: theme.colors.cardBg,
                            border: `1px solid ${theme.colors.border}`,
                        }}
                    >
                        <FaSearch color={theme.colors.textSecondary} />
                        <input
                            type="text"
                            value={textoBusca}
                            onChange={(e) => handleBuscarJogo(e.target.value)}
                            placeholder="Pesquise um jogo ou plataforma"
                            style={{
                                color: theme.colors.textPrimary,
                                backgroundColor: "transparent",
                            }}
                        />
                    </div>
                </div>

                <div className="container_cards">
                    {listaJogos.length > 0 ? (
                        listaJogos.map((jogo) => (
                            <div key={jogo.id} className="card-animado">
                                <ItemJogos
                                    nome={jogo.nome}
                                    plataforma={jogo.plataforma}
                                    favorito={jogo.favorito}
                                    aoMarcarFavorito={() =>
                                        marcarFavorito(jogo.id)
                                    }
                                />
                            </div>
                        ))
                    ) : (
                        <div className="mensagem_vazia">
                            <span role="img" aria-label="triste">
                                😢
                            </span>
                            <p>Nenhum jogo encontrado</p>
                        </div>
                    )}
                </div>
                <ScrollToTop />
                <ToastContainer
                    position="bottom-right"
                    autoClose={2000}
                    hideProgressBar={false}
                    newestOnTop={false}
                    closeOnClick
                    pauseOnHover
                    theme={isDarkMode ? "dark" : "light"}
                />
                <Footer />
            </div>
        </div>
    );
}

export default App;
