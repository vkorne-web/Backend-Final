# ---------- Etapa 1: instalacion de dependencias ----------
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev && npm cache clean --force

# ---------- Etapa 2: imagen final ----------
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

# Copiamos dependencias de produccion ya resueltas
COPY --from=deps /app/node_modules ./node_modules

# Copiamos el codigo del proyecto
COPY package*.json ./
COPY src ./src

# Usuario no root por seguridad
RUN addgroup -S appgroup && adduser -S appuser -G appgroup \
    && chown -R appuser:appgroup /app
USER appuser

EXPOSE 8080

CMD ["node", "src/server.js"]
