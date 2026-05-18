Weather App 🌤️
Aplicação fullstack simples que consome a API do Open-Meteo para exibir a temperatura atual de uma cidade.

🚀 Instalação

```
git clone https://github.com/seu-usuario/weather-app.git
cd weather-app
```

Instale as dependências:
```
npm install
```



📦 Dependências
Principais pacotes usados:

Backend

express → servidor HTTP
axios → requisições HTTP
cors → habilitar CORS
dotenv → variáveis de ambiente

Frontend

react / react-dom
typescript
vite ou webpack (dependendo da sua escolha de bundler)

Dev

ts-node → rodar TypeScript direto
nodemon → hot reload no backend

Instale com:

```
npm install express axios cors dotenv react react-dom
npm install -D typescript ts-node nodemon vite @vitejs/plugin-react @types/node @types/express @types/react @types/react-dom
```

# ▶️ Como executar

Execute os comandos abaixo em dois terminais diferentes.

Frontend:
```bash
npm run dev:frontend
```

Backend:
```bash
npm run dev:server
```