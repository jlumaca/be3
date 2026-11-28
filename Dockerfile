
# syntax=docker/dockerfile:1

FROM node:24-alpine

WORKDIR /app

# Copiar manifiestos de dependencias
COPY package.json package-lock.json ./

# Instalar solamente dependencias de producción
RUN npm ci --omit=dev

# Copiar código fuente
COPY --chown=node:node src ./src

# Configuración de ejecución
ENV NODE_ENV=production
ENV PORT=8080

# Ejecutar sin privilegios de root
USER node

EXPOSE 8080

CMD ["node", "src/server.js"]
