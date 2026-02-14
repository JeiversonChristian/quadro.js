# Quadro.js 🎓

![Status](https://img.shields.io/badge/Status-Em_Desenvolvimento-yellow)
![License](https://img.shields.io/badge/License-MIT-blue)
![Tech](https://img.shields.io/badge/Stack-HTML5_Canvas_%7C_Firebase-orange)

Um quadro branco digital colaborativo em tempo real, focado em simplicidade e performance. Desenvolvido para aulas particulares remotas, permitindo que professor e aluno escrevam e desenhem simultaneamente no mesmo espaço virtual.

## 🚀 Funcionalidades

- **Sincronização em Tempo Real:** O que é desenhado em uma tela aparece instantaneamente na outra.
- **Salas Privadas via URL:** Criação automática de "salas" baseadas em parâmetros na URL (ex: `?sala=aula-fisica-01`), permitindo múltiplas aulas simultâneas sem interferência.
- **Serverless:** Sem necessidade de backend complexo, rodando 100% no navegador com suporte do Firebase.
- **Ferramentas de Desenho:** Lápis, cores variadas e borracha (Em breve).

## 🛠️ Tecnologias Utilizadas

* **HTML5 Canvas API:** Para renderização gráfica de alta performance.
* **JavaScript (ES6+):** Lógica de desenho e manipulação do DOM.
* **Firebase Realtime Database:** Para websocket e sincronização de dados JSON (coordenadas X/Y) com baixa latência.
* **GitHub Pages:** Hospedagem estática do frontend.

## 📦 Como usar

1. **Acesse a aplicação:** [https://jeiversonchristian.github.io/quadro.js/](https://jeiversonchristian.github.io/quadro.js/)
2. **Crie sua sala:** Clique em "criar uma sala", escolha o nome da sala, e a compartilhe com seu aluno.
3. **Convide:** Copie a URL completa do seu navegador e envie para o aluno.
4. **Interaja:** Tudo o que for desenhado será sincronizado instantaneamente para quem estiver naquele link.

## Estrutura do Projeto

```
/quadro.js
├── index.html           (Sua Home/Lobby)
├── pages/
│   ├── quadro.html      (Onde será o quadro branco - vamos criar o esqueleto hoje)
│   └── contato.html     (Página futura de contato)
├── css/
│   ├── global.css       (Variáveis, Reset, Background de papel)
│   ├── index.css        (Estilos exclusivos da Home)
│   └── quadro.css       (Estilos exclusivos do Quadro - criaremos depois)
├── js/
│   ├── index.js         (Lógica da Home: pegar nome da sala e redirecionar)
│   └── quadro.js        (Lógica do Quadro: Canvas + Firebase - criaremos depois)
└── img/
    └── qrcode.png
```

---------------------------

Desenvolvido com 💜 por Jeiverson Christian

