FROM node:20-slim

WORKDIR /app

RUN apt-get update && apt-get install -y

# Instalar pnpm
RUN npm install -g pnpm

# Copiar arquivos de dependências
COPY package.json ./

# Instalar dependências
RUN pnpm install

# Copiar arquivos de configuração
COPY tsconfig.json ./

# Expor porta
EXPOSE 3001

# Comando para rodar em desenvolvimento
CMD ["pnpm", "dev"]
