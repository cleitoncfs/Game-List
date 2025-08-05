import estilos from "./ItemJogos.module.css";
import { FaStar, FaRegStar } from "react-icons/fa";
import { useTheme } from "../../context/useTheme";

import xboxLogo from "../../assets/xbox-logo.png";
import playstationLogo from "../../assets/playstation-logo.jpg";
import nintendoLogo from "../../assets/nintendo-logo.jpg";

export default function ItemJogos({
    nome,
    plataforma,
    favorito,
    aoMarcarFavorito,
}) {
    const { theme } = useTheme();

    const PlatformLogo = {
        xbox: xboxLogo,
        playstation: playstationLogo,
        nintendo: nintendoLogo,
    }[plataforma];

    return (
        <div
            className={`${estilos.card} ${favorito ? estilos.favorito : ""}`}
            style={{
                backgroundColor: theme.colors.cardBg,
            }}
        >
            <figure>
                <img
                    src={PlatformLogo}
                    alt={`${plataforma} logo`}
                    width={32}
                    height={32}
                />
            </figure>

            <div className={estilos.cardInfo}>
                <p style={{ color: theme.colors.textPrimary }}>{nome}</p>
                <small style={{ color: theme.colors.textSecondary }}>
                    {plataforma.charAt(0).toUpperCase() + plataforma.slice(1)}
                </small>
            </div>

            <button
                type="button"
                className={estilos.favButton}
                onClick={aoMarcarFavorito}
                aria-label={
                    favorito ? "Desmarcar favorito" : "Marcar como favorito"
                }
            >
                {favorito ? <FaStar size={16} /> : <FaRegStar size={16} />}
                {favorito ? " Favorito" : " Favoritar"}
            </button>
        </div>
    );
}
