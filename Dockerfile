# Fase 1: Dependências
FROM node:20-alpine AS deps
WORKDIR /app
# Instala o OpenSSL, necessário para o Prisma no Alpine
RUN apk add --no-cache openssl libc6-compat
COPY package.json package-lock.json ./
# O npm ci é mais rigoroso e rápido que npm install
RUN npm ci

# Fase 2: Builder
FROM node:20-alpine AS builder
WORKDIR /app
RUN apk add --no-cache openssl
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Gera o Prisma Client
RUN npx prisma generate
# Faz o build do Next.js
RUN npm run build

# Fase 3: Runner (Produção)
FROM node:20-alpine AS runner
WORKDIR /app
RUN apk add --no-cache openssl
ENV NODE_ENV production

# Cria um utilizador não-root por segurança
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copia apenas os ficheiros necessários do builder
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
# Copia a pasta prisma caso pretendas correr migrations no start (opcional, mas recomendado)
COPY --from=builder /app/prisma ./prisma

USER nextjs

EXPOSE 3000
ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

# Inicia o servidor Next.js
CMD ["node", "server.js"]
