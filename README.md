# 🎮 Game List — React + Vite

Este é um catálogo interativo de jogos desenvolvido com **React** e **Vite**, permitindo que você filtre jogos por plataforma (Xbox, PlayStation, Nintendo), pesquise por nome e marque seus favoritos. A aplicação oferece **modo claro/escuro**, feedback visual e uma interface moderna e responsiva.

### 🔗 Acesse agora:

👉 [gamelist-lista-jogos.netlify.app](https://gamelist-lista-jogos.netlify.app/)

---

## ✨ Funcionalidades

-   🎮 Listagem de jogos com plataforma e logo correspondente
-   ⭐ Marcar e desmarcar jogos como favoritos
-   🔍 Busca em tempo real por nome ou plataforma
-   🟢 Filtros por plataforma: Xbox, PlayStation e Nintendo
-   🟡 Filtro exclusivo de favoritos
-   🧹 Botão para limpar os filtros
-   🌗 Alternância entre tema claro e escuro
-   ✅ Feedback visual com animação e toast ao marcar favorito
-   📱 Layout totalmente responsivo
-   🔄 Scroll to top automático ao navegar

## 🛠️ Tecnologias utilizadas

-   [React](https://reactjs.org/)
-   [Vite](https://vitejs.dev/)
-   [React Icons](https://react-icons.github.io/react-icons/)
-   [React Toastify](https://fkhadra.github.io/react-toastify/)
-   CSS Modules e variáveis com `:root`
-   Context API para tema global

## 📦 Instalação e uso

1. Clone este repositório:

```bash
git clone https://github.com/seu-usuario/seu-repositorio.git
cd seu-repositorio

npm install

npm run dev

Acesse em: http://localhost:5173


## 📁 Estrutura de pastas

src/
├── assets/               # Logos das plataformas
├── components/           # Componentes reutilizáveis (ItemJogos, Footer, etc.)
├── context/              # Contexto do tema (dark/light)
├── services/             # Funções de busca e filtro dos jogos
├── styles/               # Estilos globais
├── App.jsx               # Componente principal
└── main.jsx              # Ponto de entrada
```

📌 Roadmap (ideias futuras)
💾 Persistência de favoritos com localStorage

🌐 Internacionalização (i18n)

💻 Adição de painel administrativo para cadastrar jogos

📊 Dashboard com estatísticas de jogos favoritos por plataforma

🧪 Testes
Por enquanto, o projeto não possui testes automatizados, mas eles estão no radar para versões futuras (usando Jest + React Testing Library).

📝 Licença
Este projeto está licenciado sob a MIT License.

Feito com 💙 usando React + Vite.
