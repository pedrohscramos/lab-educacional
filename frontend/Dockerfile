# Dockerfile para o Frontend (React)

# --- ESTÁGIO 1: BUILD ---
# Usa a imagem oficial do Node.js para o estágio de build.
FROM node:18 AS builder

# Define o diretório de trabalho dentro do contêiner.
WORKDIR /app

# Copia o arquivo package.json e package-lock.json para o diretório de trabalho.
# Isso permite que o Docker use o cache e evite reinstalar as dependências a cada mudança de código.
COPY package.json package-lock.json ./


# Instala todas as dependências do projeto.
RUN npm install

# Copia o restante do código da sua aplicação para o contêiner.
COPY . .

# Altera a permissão dos arquivos para o usuário padrão
RUN chmod -R 755 .

# Executa o comando de build do React. Isso gera a pasta 'build' com os arquivos estáticos.
RUN npm run build

# --- ESTÁGIO 2: PRODUÇÃO ---
# Usa uma imagem oficial do Nginx, que é leve e ideal para servir conteúdo estático.
FROM nginx:alpine AS serve-production

# Remove a configuração padrão do Nginx.
RUN rm /etc/nginx/conf.d/default.conf

# Copia a configuração personalizada do Nginx.
# Esta configuração diz ao Nginx para servir os arquivos da sua aplicação.
# Crie um arquivo chamado 'nginx.conf' na mesma pasta do Dockerfile com o conteúdo abaixo.
COPY nginx.conf /etc/nginx/conf.d/

# Copia a pasta 'build' gerada no estágio anterior para o diretório de serviço do Nginx.
COPY --from=builder /app/dist /usr/share/nginx/html

# Expõe a porta 80 para que o mundo exterior possa acessar o seu servidor web.
EXPOSE 80

# Comando para iniciar o Nginx em modo de produção.
CMD ["nginx", "-g", "daemon off;"]