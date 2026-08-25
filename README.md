# Calculadora de IMC em React

Aplicação didática desenvolvida com React + Vite + React Router.

## Funcionalidades

- Campo para nome, peso e altura.
- Cálculo do IMC.
- Botão de relatório habilitado somente após o cálculo.
- Página separada de relatório.
- Classificação do IMC.
- Persistência temporária dos dados usando `sessionStorage`.
- Ao voltar do relatório, os dados anteriores são recuperados.

## Estrutura

```text
src/
├── components/
│   ├── CampoTexto.jsx
│   ├── CampoNumero.jsx
│   ├── BotaoPrimario.jsx
│   └── BotaoRelatorio.jsx
├── pages/
│   ├── Calculadora.jsx
│   └── Relatorio.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Como executar

É necessário ter Node.js instalado.

```bash
npm install
npm run dev
```

Depois abra no navegador o endereço mostrado pelo Vite, normalmente:

```text
http://localhost:5173/
```

## Teste rápido

Use, por exemplo:

- Nome: João
- Peso: 80
- Altura: 1.80

O IMC calculado será `24.69`.

## Rotas

- `/` — Calculadora de IMC
- `/relatorio` — Relatório do cálculo

## Tecnologias

- React
- Vite
- React Router
- JavaScript
- CSS
- sessionStorage
