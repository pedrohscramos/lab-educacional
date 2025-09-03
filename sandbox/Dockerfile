# Estágio de build para instalar o Puppeteer e suas dependências
FROM node:18-bullseye AS build
WORKDIR /app
# Instala as dependências de sistema do Chromium
RUN apt-get update && apt-get install -yq --no-install-recommends \
    libnss3 \
    libnspr4 \
    libgconf-2-4 \
    libasound2 \
    libatk1.0-0 \
    libatk-bridge2.0-0 \
    libcups2 \
    libdrm2 \
    libexpat1 \
    libgbm1 \
    libgdk-pixbuf2.0-0 \
    libgstreamer-plugins-base1.0-0 \
    libgtk-3-0 \
    libxcomposite1 \
    libxdamage1 \
    libxext6 \
    libxfixes3 \
    libxi6 \
    libxrandr2 \
    libxrender1 \
    libxss1 \
    libxtst6 \
    ca-certificates \
    fonts-liberation \
    lsb-release \
    xdg-utils \
    wget && \
    rm -rf /var/lib/apt/lists/*
    
COPY package.json .
COPY package-lock.json .
# Instala o Puppeteer e outras dependências
RUN npm install

COPY . .

# Estágio de produção final
FROM node:18-bullseye-slim
WORKDIR /app
# Copia as dependências instaladas do estágio de build
COPY --from=build /app/ .

# Adiciona o Chromium
RUN apt-get update && apt-get install -y chromium && \
    rm -rf /var/lib/apt/lists/*

EXPOSE 3002
CMD ["node", "src/server.js"]