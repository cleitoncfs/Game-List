import React from "react";
import { FaExternalLinkAlt } from "react-icons/fa";
import "./Footer.module.css";

const Footer = () => {
    return (
        <footer className="footer">
            <p className="copyright">
                © {new Date().getFullYear()} Game List – Todos os direitos
                reservados
            </p>

            <p className="credits">
                Desenvolvido por{" "}
                <a
                    href="https://portfolio-cleiton.netlify.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footerLink"
                    aria-label="Portfólio do desenvolvedor (abre em nova aba)"
                >
                    <span>Cleiton Santos</span>
                    <FaExternalLinkAlt className="linkIcon" />
                </a>
            </p>
        </footer>
    );
};

export default Footer;
