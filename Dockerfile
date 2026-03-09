# syntax=docker/dockerfile:1
ARG NODE_VERSION=22.16.0
FROM node:${NODE_VERSION}-alpine

# Forzamos desarrollo
ENV NODE_ENV development

WORKDIR /usr/src/app

# Copiamos los archivos de paquetes
COPY package*.json ./

# EL TRUCO: Instalamos todo y forzamos el paquete que falta
RUN npm install && npm install @angular/build --save-dev

# Copiamos el resto del código
COPY . .

# Permisos para el usuario node
RUN chown -R node:node /usr/src/app
USER node

EXPOSE 4200

# Comando con npx para asegurar que use los binarios locales
CMD ["npx", "ng", "serve", "--host", "0.0.0.0", "--poll", "2000"]